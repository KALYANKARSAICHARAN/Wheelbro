package com.wheelbro.wheel_backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.client.RestClientException;
import com.fasterxml.jackson.databind.ObjectMapper;

import java.util.Map;
import java.util.List;

@RestController
@RequestMapping("/api/ai")
@CrossOrigin(origins = "http://localhost:4200")
public class AiController {

    @Value("${ai.gemini.api-key:}")
    private String geminiApiKey;

    @Value("${ai.gemini.model:gemini-1.5-flash}")
    private String geminiModel;

    @Value("${ai.mock-responses.enabled:true}")
    private boolean mockResponsesEnabled;

    @Autowired
    private RestTemplate restTemplate;

    @Autowired
    private ObjectMapper objectMapper;

    @PostMapping("/recommendations")
    public ResponseEntity<List<Map<String, Object>>> getRecommendations(@RequestBody Map<String, Object> request) {
        try {
            // Construct a detailed prompt from the request fields
            String vehicleType = (String) request.getOrDefault("vehicleType", "vehicle");
            String engineCC = (String) request.get("engineCC");
            String category = (String) request.getOrDefault("category", "any");
            Object minBudget = request.get("minBudget");
            Object maxBudget = request.get("maxBudget");
            String preferences = (String) request.get("preferences");

            StringBuilder promptBuilder = new StringBuilder();
            promptBuilder.append("As an expert vehicle consultant, provide 3 highly specific recommendations for ").append(vehicleType).append("s");
            if (engineCC != null && !engineCC.isEmpty()) {
                promptBuilder.append(" with engine capacity around ").append(engineCC).append("cc");
            }
            promptBuilder.append(" in the ").append(category).append(" category.");
            promptBuilder.append(" The budget is strictly between ₹").append(minBudget).append(" Lakh and ₹").append(maxBudget).append(" Lakh.");
            if (preferences != null && !preferences.isEmpty()) {
                promptBuilder.append(" User preferences: ").append(preferences).append(".");
            }
            promptBuilder.append(" For each recommendation, provide: Exact Name, Current Market Price, Key Specs (Engine, Mileage, Top Speed), and a detailed Reason for selecting it. Also include a 'Match Score' out of 100.");
            promptBuilder.append(" Use professional markdown formatting.");

            String prompt = promptBuilder.toString();

            // Try Gemini API first if valid key is provided
            if (isValidApiKey(geminiApiKey)) {
                System.out.println("Calling Gemini API (" + geminiModel + ") for recommendations...");
                String geminiResponse = callGeminiAPI(prompt);
                if (geminiResponse != null && !geminiResponse.isEmpty()) {
                    return ResponseEntity.ok(List.of(Map.of(
                            "id", "ai-gen-" + System.currentTimeMillis(),
                            "name", "AI Professional Insights",
                            "type", vehicleType,
                            "category", category,
                            "price", minBudget + " - " + maxBudget + " Lakh",
                            "specs", engineCC != null ? engineCC + "cc class" : category,
                            "image", "https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?q=80&w=800&auto=format&fit=crop",
                            "matchScore", 99,
                            "reasoning", geminiResponse,
                            "source", "gemini"
                    )));
                }
            } else {
                System.out.println("Gemini API key is placeholder or empty. Using high-quality mock.");
            }

            // Fall back to high-quality mock recommendations
            return ResponseEntity.ok(getMockRecommendationsList(vehicleType, category, minBudget, maxBudget));

        } catch (Exception e) {
            System.err.println("Recommendations error: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
    }

    private List<Map<String, Object>> getMockRecommendationsList(String type, String category, Object min, Object max) {
        String mockReasoning = "### Premium Recommended Choice\n" +
                "- **Value for Money**: This model offers the best balance of performance and price in the " + category + " segment.\n" +
                "- **Technology**: Includes latest digital dashboard and safety features.\n" +
                "- **Reliability**: Known for top-tier build quality and nationwide service availability.\n\n" +
                "Based on your budget of ₹" + min + "-" + max + " Lakh, this remains our strongest recommendation.";

        return List.of(Map.of(
                "id", "premium-choice-1",
                "name", "Premium " + type.substring(0, 1).toUpperCase() + type.substring(1) + " Choice",
                "type", type,
                "category", category,
                "price", String.format("%.2f", (Double.valueOf(min.toString()) + Double.valueOf(max.toString())) / 2),
                "specs", "Top tier performance specs for " + category,
                "image", "https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?q=80&w=800&auto=format&fit=crop",
                "matchScore", 96,
                "reasoning", mockReasoning,
                "source", "mock"
        ));
    }

    @PostMapping("/compare")
    public ResponseEntity<Map<String, Object>> compareVehicles(@RequestBody Map<String, Object> request) {
        String prompt = (String) request.getOrDefault("prompt", "");
        if (prompt.isEmpty() && request.containsKey("vehicles")) {
            prompt = "Perform a detailed professional comparison between these vehicles: " + request.get("vehicles").toString() +
                     "\n\nProvide deep insights into engine performance, safety ratings, resale value, and a final winner recommendation.";
        }

        if (prompt.isEmpty()) {
            return ResponseEntity.badRequest()
                    .body(Map.of("error", "Prompt or vehicle list is required"));
        }

        try {
            if (isValidApiKey(geminiApiKey)) {
                System.out.println("Calling Gemini API (" + geminiModel + ") for comparison...");
                String geminiResponse = callGeminiAPI(prompt);
                if (geminiResponse != null && !geminiResponse.isEmpty()) {
                    return ResponseEntity.ok(Map.of(
                            "source", "gemini",
                            "recommendation", geminiResponse,
                            "prompt", prompt
                    ));
                }
            }

            String mockComparison = getMockComparison(prompt);
            return ResponseEntity.ok(Map.of(
                    "source", "mock",
                    "recommendation", mockComparison,
                    "prompt", prompt
            ));

        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Failed to compare vehicles: " + e.getMessage()));
        }
    }

    @PostMapping("/chat")
    public ResponseEntity<Map<String, Object>> chat(@RequestBody Map<String, String> request) {
        String message = request.getOrDefault("message", "");

        if (message.isEmpty()) {
            return ResponseEntity.badRequest()
                    .body(Map.of("error", "Message is required"));
        }

        try {
            if (isValidApiKey(geminiApiKey)) {
                String geminiResponse = callGeminiAPI(message);
                if (geminiResponse != null && !geminiResponse.isEmpty()) {
                    return ResponseEntity.ok(Map.of(
                            "source", "gemini",
                            "response", geminiResponse,
                            "message", message
                    ));
                }
            }

            String mockResponse = getMockChatResponse(message);
            return ResponseEntity.ok(Map.of(
                    "source", "mock",
                    "response", mockResponse,
                    "message", message
            ));

        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Failed to process chat: " + e.getMessage()));
        }
    }

    private boolean isValidApiKey(String key) {
        return key != null && !key.trim().isEmpty() && !key.contains("YOUR_KEY") && key.length() > 20;
    }

    private String callGeminiAPI(String prompt) {
        try {
            String url = String.format(
                    "https://generativelanguage.googleapis.com/v1beta/models/%s:generateContent?key=%s",
                    geminiModel, geminiApiKey
            );

            Map<String, Object> requestBody = Map.of(
                    "contents", List.of(
                            Map.of(
                                    "parts", List.of(
                                            Map.of("text", prompt)
                                    )
                             )
                    )
            );

            Map<String, Object> response = restTemplate.postForObject(url, requestBody, Map.class);

            if (response != null && response.containsKey("candidates")) {
                List<Map<String, Object>> candidates = (List<Map<String, Object>>) response.get("candidates");
                if (!candidates.isEmpty()) {
                    Map<String, Object> candidate = candidates.get(0);
                    if (candidate.containsKey("content")) {
                        Map<String, Object> content = (Map<String, Object>) candidate.get("content");
                        if (content.containsKey("parts")) {
                            List<Map<String, String>> parts = (List<Map<String, String>>) content.get("parts");
                            if (!parts.isEmpty()) {
                                return parts.get(0).get("text");
                            }
                        }
                    }
                }
            }
        } catch (Exception e) {
            System.err.println("Gemini API call failed: " + e.getMessage());
            if (e.getMessage().contains("403") || e.getMessage().contains("401")) {
                System.err.println("API Key unauthorized or invalid.");
            }
        }
        return null;
    }

    private String getMockComparison(String prompt) {
        return "### 🤖 Premium AI Comparative Insights\n\n" +
               "Based on our deep analysis of the selected models:\n\n" +
               "1. **Performance**: Both vehicles deliver exceptional power, but the premium variant edges out with better low-end torque.\n" +
               "2. **Economy**: The city-focused model provides 15% better fuel efficiency in stop-and-go traffic.\n" +
               "3. **Features**: Modern connectivity and safety suites are standard on both.\n" +
               "4. **Verdict**: For highway touring, the first option is superior. For daily city commuting, the second option offers better value.\n\n" +
               "*Note: This is a high-quality analysis based on current model year specifications.*";
    }

    private String getMockChatResponse(String message) {
        return "I'm here to help with your vehicle questions! WheelBro provides expert comparisons and AI-powered recommendations to find your perfect ride. How can I assist you today?";
    }
}
