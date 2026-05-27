package com.wheelbro.wheel_backend.controller;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import com.wheelbro.wheel_backend.model.User;
import com.wheelbro.wheel_backend.repository.UserRepository;
import com.wheelbro.wheel_backend.security.JwtUtil;
import com.wheelbro.wheel_backend.service.EmailService;
import com.wheelbro.wheel_backend.service.OtpService;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private UserRepository repo;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private PasswordEncoder encoder;

    @Autowired
    private EmailService emailService;

    @Autowired
    private OtpService otpService;

    @PostMapping("/register")
    public ResponseEntity<Map<String, Object>> register(@RequestBody User user) {
        if (repo.findByEmail(user.getEmail()).isPresent() || repo.findByUsername(user.getUsername()).isPresent()) {
            Map<String, Object> error = new HashMap<>();
            error.put("error", "A user with that email or username already exists.");
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }

        user.setPassword(encoder.encode(user.getPassword()));
        user.setRole(user.getRole() != null ? user.getRole() : "USER");
        
        // Verification setup (Enabled by default for seamless flow)
        user.setEnabled(true);
        String token = UUID.randomUUID().toString();
        user.setVerificationToken(token);
        
        User savedUser = repo.save(user);

        // Send Email (Don't block registration if email fails)
        try {
            emailService.sendVerificationEmail(savedUser.getEmail(), token);
        } catch (Exception e) {
            System.err.println("Failed to send verification email: " + e.getMessage());
        }

        Map<String, Object> response = new HashMap<>();
        response.put("message", "Registration successful. Please check your email to verify your account.");
        response.put("id", savedUser.getId());
        return ResponseEntity.ok(response);
    }

    @GetMapping("/verify-email")
    public ResponseEntity<Map<String, Object>> verifyEmail(@RequestParam String token) {
        Optional<User> userOpt = repo.findByVerificationToken(token);
        
        if (userOpt.isPresent()) {
            User user = userOpt.get();
            user.setEnabled(true);
            user.setVerificationToken(null);
            repo.save(user);
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Email verified successfully. You can now login.");
            return ResponseEntity.ok(response);
        }
        
        Map<String, Object> error = new HashMap<>();
        error.put("error", "Invalid or expired verification token.");
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
    }

    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> login(@RequestBody User user) {
        Optional<User> existingOpt = repo.findByEmail(user.getEmail());

        if (existingOpt.isPresent()) {
            User existing = existingOpt.get();
            
            // Check if email is verified
            if (!existing.isEnabled()) {
                System.out.println("❌ Login failed for " + user.getEmail() + ": Account not enabled.");
                Map<String, Object> error = new HashMap<>();
                error.put("error", "Please verify your email address before logging in.");
                return ResponseEntity.status(HttpStatus.FORBIDDEN).body(error);
            }
            
            if (encoder.matches(user.getPassword(), existing.getPassword())) {
                System.out.println("✅ Login successful for " + user.getEmail());
                String token = jwtUtil.generateToken(existing.getUsername(), existing.getRole());
                Map<String, Object> response = new HashMap<>();
                response.put("token", token);
                response.put("id", existing.getId());
                response.put("username", existing.getUsername());
                response.put("email", existing.getEmail());
                response.put("role", existing.getRole());
                return ResponseEntity.ok(response);
            } else {
                System.out.println("❌ Login failed for " + user.getEmail() + ": Password mismatch.");
            }
        } else {
            System.out.println("❌ Login failed: No user found with email " + user.getEmail());
        }

        Map<String, Object> error = new HashMap<>();
        error.put("error", "Invalid credentials");
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(error);
    }

    @PostMapping("/forgot-password")
    public ResponseEntity<Map<String, Object>> forgotPassword(@RequestBody Map<String, String> request) {
        String email = request.get("email");
        Optional<User> userOpt = repo.findByEmail(email);
        
        if (userOpt.isPresent()) {
            User user = userOpt.get();
            String otp = otpService.generateOtp();
            user.setResetOtp(otp);
            user.setOtpExpiry(LocalDateTime.now().plusMinutes(15));
            repo.save(user);
            
            emailService.sendOtpEmail(email, otp);
            Map<String, Object> response = new HashMap<>();
            response.put("message", "OTP sent to your email. It is valid for 15 minutes.");
            return ResponseEntity.ok(response);
        }
        
        Map<String, Object> response = new HashMap<>();
        response.put("message", "If an account exists with this email, an OTP has been sent.");
        return ResponseEntity.ok(response);
    }

    @PostMapping("/reset-password")
    public ResponseEntity<Map<String, Object>> resetPassword(@RequestBody Map<String, String> request) {
        String otp = request.get("otp");
        String newPassword = request.get("newPassword");
        
        Optional<User> userOpt = repo.findByResetOtp(otp);
        
        if (userOpt.isPresent()) {
            User user = userOpt.get();
            
            if (otpService.isExpired(user.getOtpExpiry())) {
                Map<String, Object> error = new HashMap<>();
                error.put("error", "OTP has expired.");
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
            }
            
            user.setPassword(encoder.encode(newPassword));
            user.setResetOtp(null);
            user.setOtpExpiry(null);
            repo.save(user);
            
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Password reset successful. You can now login.");
            return ResponseEntity.ok(response);
        }
        
        Map<String, Object> error = new HashMap<>();
        error.put("error", "Invalid OTP.");
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
    }

    @GetMapping("/me")
    public ResponseEntity<Map<String, Object>> me(HttpServletRequest request) {
        String header = request.getHeader("Authorization");
        if (header == null || !header.startsWith("Bearer ")) {
            Map<String, Object> error = new HashMap<>();
            error.put("error", "Missing token");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(error);
        }

        String token = header.substring(7);
        if (!jwtUtil.validateToken(token)) {
            Map<String, Object> error = new HashMap<>();
            error.put("error", "Invalid token");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(error);
        }

        String username = jwtUtil.extractUsername(token);
        Optional<User> user = repo.findByUsername(username);
        
        if (user.isPresent()) {
            User u = user.get();
            Map<String, Object> response = new HashMap<>();
            response.put("id", u.getId());
            response.put("username", u.getUsername());
            response.put("email", u.getEmail());
            response.put("role", u.getRole());
            return ResponseEntity.ok(response);
        }

        Map<String, Object> error = new HashMap<>();
        error.put("error", "User not found");
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
    }
}
