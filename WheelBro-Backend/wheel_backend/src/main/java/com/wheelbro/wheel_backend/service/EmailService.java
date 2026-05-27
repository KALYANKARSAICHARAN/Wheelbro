package com.wheelbro.wheel_backend.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    public void sendEmail(String to, String subject, String body) {
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");
            
            helper.setTo(to);
            helper.setSubject(subject);
            helper.setText(body, true);
            helper.setFrom("WheelBro <noreply@wheelbro.com>");
            
            mailSender.send(message);
        } catch (MessagingException e) {
            System.err.println("Failed to send email to " + to + ": " + e.getMessage());
        }
    }

    private String getBaseTemplate(String title, String content, String ctaText, String ctaUrl) {
        String ctaHtml = (ctaUrl != null && !ctaUrl.isEmpty()) ? 
            "<div style='margin-top: 30px;'><a href='" + ctaUrl + "' style='background: linear-gradient(135deg, #00d2ff 0%, #3a7bd5 100%); color: white; padding: 12px 25px; text-decoration: none; border-radius: 8px; font-weight: bold; display: inline-block;'>" + ctaText + "</a></div>" : "";

        return "<div style='font-family: -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, Helvetica, Arial, sans-serif; background-color: #f4f7f9; padding: 40px 20px; color: #1a1a1a;'>" +
               "  <div style='max-width: 600px; margin: 0 auto; background: white; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 25px rgba(0,0,0,0.05);'>" +
               "    <div style='background: #1e293b; padding: 30px; text-align: center;'>" +
               "      <span style='font-size: 28px; color: white; font-weight: 800; letter-spacing: -1px;'>🎡 WheelBro</span>" +
               "    </div>" +
               "    <div style='padding: 40px;'>" +
               "      <h1 style='font-size: 24px; font-weight: 700; margin-bottom: 20px; color: #111827;'>" + title + "</h1>" +
               "      <div style='font-size: 16px; line-height: 1.6; color: #4b5563;'>" + content + "</div>" +
               "      " + ctaHtml + 
               "    </div>" +
               "    <div style='padding: 20px 40px; background: #f9fafb; border-top: 1px solid #f3f4f6; font-size: 13px; color: #9ca3af; text-align: center;'>" +
               "      © 2024 WheelBro. All rights reserved. <br> " +
               "      This is an automated system email. Please do not reply." +
               "    </div>" +
               "  </div>" +
               "</div>";
    }

    @Async
    public void sendVerificationEmail(String to, String token) {
        String link = "http://localhost:4200/verify-email?token=" + token;
        String content = "Welcome to the club! We're excited to have you join our premium vehicle platform. " +
                        "Before we get started, please confirm your email address to unlock all features.";
        
        String html = getBaseTemplate("Verify Your Account", content, "Confirm Email Identity", link);
        sendEmail(to, "WheelBro - Verify Your Email", html);
    }

    @Async
    public void sendOtpEmail(String to, String otp) {
        String content = "We received a request to reset your password. Use the code below to complete the process. " +
                        "This code is valid for 15 minutes.<br><br>" +
                        "<div style='background: #f1f5f9; padding: 20px; border-radius: 8px; text-align: center; font-size: 32px; font-weight: 800; letter-spacing: 5px; color: #3b82f6;'>" + otp + "</div>";
        
        String html = getBaseTemplate("Password Reset Request", content, null, null);
        sendEmail(to, "WheelBro - Reset Password OTP", html);
    }

    @Async
    public void sendOrderConfirmation(String to, String orderId, String details) {
        String content = "Thank you for shopping with WheelBro. Your order <strong>#" + orderId + "</strong> has been placed successfully.<br><br>" +
                        "<h3>Order Summary:</h3>" +
                        "<div style='background: #f9fafb; padding: 15px; border-radius: 8px; font-family: monospace;'>" + details + "</div>";
        
        String html = getBaseTemplate("Order Confirmed!", content, "View Account", "http://localhost:4200/profile");
        sendEmail(to, "WheelBro - Order Confirmation #" + orderId, html);
    }
}
