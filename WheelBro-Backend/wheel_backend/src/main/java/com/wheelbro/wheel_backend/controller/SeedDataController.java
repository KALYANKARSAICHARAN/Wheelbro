package com.wheelbro.wheel_backend.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/seed")
@CrossOrigin(origins = "http://localhost:4200")
public class SeedDataController {

    @GetMapping("/info")
    public ResponseEntity<Map<String, String>> getSeedInfo() {
        return ResponseEntity.ok(Map.of(
                "message", "Use the registration endpoint to create users",
                "endpoint", "POST /api/auth/register",
                "default_credentials", "Username: admin, Password: [your password]"
        ));
    }
}
