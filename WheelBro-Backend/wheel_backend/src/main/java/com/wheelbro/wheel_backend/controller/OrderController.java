package com.wheelbro.wheel_backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.wheelbro.wheel_backend.service.EmailService;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "http://localhost:4200")
public class OrderController {

    @Autowired
    private EmailService emailService;

    @PostMapping("/confirm")
    public ResponseEntity<Map<String, Object>> confirmOrder(@RequestBody Map<String, Object> orderData) {
        String email = (String) orderData.get("email");
        String orderId = UUID.randomUUID().toString().substring(0, 8).toUpperCase();
        
        // Format order details for email
        StringBuilder details = new StringBuilder();
        if (orderData.containsKey("items")) {
            java.util.List<Map<String, Object>> items = (java.util.List<Map<String, Object>>) orderData.get("items");
            for (Map<String, Object> item : items) {
                details.append("- ")
                       .append(item.get("name"))
                       .append(" (Quantity: ").append(item.get("quantity")).append(")")
                       .append(" - ₹").append(item.get("price"))
                       .append("\n");
            }
        }
        details.append("\nTotal Amount: ₹").append(orderData.get("total"));

        try {
            emailService.sendOrderConfirmation(email, orderId, details.toString());
        } catch (Exception e) {
            System.err.println("Failed to send order email: " + e.getMessage());
        }

        return ResponseEntity.ok(Map.of(
            "message", "Order confirmed successfully! A confirmation email has been sent to " + email,
            "orderId", orderId
        ));
    }
}
