package com.wheelbro.wheel_backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.event.EventListener;

import com.wheelbro.wheel_backend.model.Gear;
import com.wheelbro.wheel_backend.model.Vehicle;
import com.wheelbro.wheel_backend.model.User;
import com.wheelbro.wheel_backend.repository.GearRepository;
import com.wheelbro.wheel_backend.repository.VehicleRepository;
import com.wheelbro.wheel_backend.repository.UserRepository;

import java.util.Optional;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Arrays;

@RestController
@RequestMapping("/api/init")
@CrossOrigin(origins = "http://localhost:4200")
@ConditionalOnProperty(name = "app.init.enabled", havingValue = "true")
public class InitializationController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private VehicleRepository vehicleRepository;

    @Autowired
    private GearRepository gearRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @EventListener(ApplicationReadyEvent.class)
    public void onApplicationReady() {
        System.out.println("🚀 [BOOT] WheelBro Core Service is spinning up...");
        try {
            bootstrapData(false);
            System.out.println("✨ [BOOT] Auto-bootstrap complete. Checking counts...");
            System.out.println("📊 Vehicles: " + vehicleRepository.count() + " | Gear: " + gearRepository.count());
        } catch (Exception e) {
            System.err.println("❌ [BOOT] Initialization failed: " + e.getMessage());
        }
    }

    @GetMapping("/force-seed")
    public ResponseEntity<Map<String, Object>> forceSeed() {
        System.out.println("🔥 [FORCE] Manual re-seeding triggered. Wiping tables...");
        return bootstrapData(true);
    }

    @PostMapping("/bootstrap")
    public ResponseEntity<Map<String, Object>> bootstrapData(@RequestParam(required = false) boolean truncate) {
        Map<String, Object> result = new HashMap<>();
        result.put("timestamp", System.currentTimeMillis());
        result.put("users_created", 0);

        if (truncate) {
            System.out.println("🗑️ Truncating data before bootstrap...");
            vehicleRepository.deleteAll();
            gearRepository.deleteAll();
            result.put("data_truncated", true);
        }

        // Create or Update admin user
        Optional<User> adminOpt = userRepository.findByEmail("admin@wheelbro.com");
        User admin = adminOpt.orElse(new User());
        
        admin.setUsername("admin");
        admin.setEmail("admin@wheelbro.com");
        admin.setPassword(passwordEncoder.encode("admin123"));
        admin.setRole("ADMIN");
        admin.setEnabled(true);
        
        userRepository.save(admin);
        System.out.println("✨ [SYSTEM] Admin Account is READY: admin@wheelbro.com / admin123");
        
        result.put("admin_status", adminOpt.isPresent() ? "updated" : "created");
        result.put("users_created", (Integer) result.get("users_created") + (adminOpt.isPresent() ? 0 : 1));

        seedVehicles();
        seedGear();

        result.put("total_users", userRepository.count());
        result.put("total_vehicles", vehicleRepository.count());
        result.put("total_gear", gearRepository.count());
        result.put("message", "Bootstrap data initialized. Admin: admin@wheelbro.com");
        
        return ResponseEntity.ok(result);
    }

    private void seedVehicles() {
        if (vehicleRepository.count() > 0) return;

        List<Vehicle> vehicles = new ArrayList<>();

        // 1. Yamaha R15
        vehicles.add(createVehicle("R15", "Yamaha", 1.85, "bike", "Sport", 4.6, "155cc",
            "https://imgd.aeplcdn.com/664x374/n/cw/ec/103795/r15-right-front-three-quarter.jpeg",
            Arrays.asList("LED headlamp", "Digital instrument cluster", "Slipper clutch"),
            Map.of("Engine", "155cc Single Cylinder", "Power", "18.6 bhp", "Weight", "142 kg")));

        // 2. KTM Duke 390
        vehicles.add(createVehicle("Duke 390", "KTM", 3.10, "bike", "Naked", 4.8, "373cc",
            "https://imgd.aeplcdn.com/664x374/n/cw/ec/129699/duke-390-right-front-three-quarter.jpeg",
            Arrays.asList("TFT display", "Ride by wire", "Quickshifter+"),
            Map.of("Engine", "373cc Single Cylinder", "Power", "43.5 bhp", "Weight", "167 kg")));

        // 3. Pulsar NS200
        vehicles.add(createVehicle("Pulsar NS200", "Bajaj", 1.55, "bike", "Sport", 4.4, "199.5cc",
            "https://imgd.aeplcdn.com/664x374/n/cw/ec/102843/pulsar-ns200-right-front-three-quarter.jpeg",
            Arrays.asList("Digital console", "Twin exhaust", "Projector headlamp"),
            Map.of("Engine", "199.5cc Single Cylinder", "Power", "24.5 bhp", "Weight", "152 kg")));

        // 4. Classic 350
        vehicles.add(createVehicle("Classic 350", "Royal Enfield", 2.25, "bike", "Cruiser", 4.7, "346cc",
            "https://imgd.aeplcdn.com/664x374/n/cw/ec/4944/royal-enfield-classic-350-right-front-three-quarter-2.jpeg",
            Arrays.asList("Chrome finish", "Analog cluster", "Spoke wheels"),
            Map.of("Engine", "346cc Single Cylinder", "Power", "20.21 bhp", "Weight", "192 kg")));

        // 5. Hyundai Creta
        vehicles.add(createVehicle("Creta", "Hyundai", 12.50, "car", "SUV", 4.7, "1497cc",
            "https://imgd.aeplcdn.com/664x374/n/cw/ec/115777/creta-right-front-three-quarter.jpeg",
            Arrays.asList("Panoramic sunroof", "10.25-inch touchscreen", "Wireless charger"),
            Map.of("Engine", "1.5L Petrol", "Power", "113 bhp", "Wheelbase", "2610 mm")));

        // 6. Tata Nexon
        vehicles.add(createVehicle("Nexon", "Tata", 10.50, "car", "SUV", 4.5, "1199cc",
            "https://imgd.aeplcdn.com/664x374/n/cw/ec/140591/nexon-right-front-three-quarter.jpeg",
            Arrays.asList("360-degree camera", "Multi-drive modes", "Cruise control"),
            Map.of("Engine", "1.2L Turbo Diesel", "Power", "108 bhp", "Safety", "5-Star GNCAP")));

        // 7. Maruti Swift
        vehicles.add(createVehicle("Swift", "Maruti Suzuki", 6.80, "car", "Hatchback", 4.3, "1197cc",
            "https://imgd.aeplcdn.com/664x374/n/cw/ec/128413/swift-right-front-three-quarter.jpeg",
            Arrays.asList("Keyless entry", "Steering controls", "LED headlamps"),
            Map.of("Engine", "1.2L DualJet", "Power", "88 bhp", "Mileage", "23 kmpl")));

        // 8. Honda City
        vehicles.add(createVehicle("City", "Honda", 14.50, "car", "Sedan", 4.6, "1498cc",
            "https://imgd.aeplcdn.com/664x374/n/cw/ec/134287/city-right-front-three-quarter.jpeg",
            Arrays.asList("Honda Connect", "Leather upholstery", "Sunroof"),
            Map.of("Engine", "1.5L i-VTEC", "Power", "119 bhp", "Transmission", "6-Speed/CVT")));

        vehicleRepository.saveAll(vehicles);
    }

    private Vehicle createVehicle(String name, String brand, double price, String type, String category, double rating, String cc, String imageUrl, List<String> features, Map<String, String> specs) {
        Vehicle v = new Vehicle();
        v.setName(name);
        v.setBrand(brand);
        v.setPrice(price);
        v.setType(type);
        v.setCategory(category);
        v.setRating(rating);
        v.setCc(cc);
        v.setImage(imageUrl);
        v.setGallery(Arrays.asList(imageUrl));
        v.setFeatures(features);
        v.setSpecs(specs);
        return v;
    }

    private void seedGear() {
        if (gearRepository.count() > 0) return;

        List<Gear> gearList = new ArrayList<>();

        // 1. AGV K6 Helmet
        gearList.add(createGear("AGV K6 Helmet", "AGV", 25000, 27500, "Helmet", "Full Face", 4.8, 15, "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?q=80&w=600&auto=format&fit=crop",
            Arrays.asList("Carbon fiber shell", "Emergency release system", "Advanced ventilation"),
            Map.of("Shell Material", "Carbon Fiber", "Weight", "1.4 kg", "Certification", "ECE 22.06")));

        // 2. Shoei GT-Air II
        gearList.add(createGear("Shoei GT-Air II", "Shoei", 35000, 35000, "Helmet", "Full Face", 4.9, 8, "https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=600&auto=format&fit=crop",
            Arrays.asList("Multi-density EPS", "Noise reduction", "Fog-resistant visor"),
            Map.of("Shell Material", "FIM Carbon", "Ventilation", "6 air intakes", "Warranty", "5 Years")));

        // 3. Alpinestars Boots
        gearList.add(createGear("GP Plus R Boots", "Alpinestars", 28000, 32000, "Boots", "Racing", 4.7, 12, "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=600&auto=format&fit=crop",
            Arrays.asList("Microfiber upper", "Reinforced heel", "Anti-slip sole"),
            Map.of("Certification", "CE EN 13634", "Closure", "Speed lacing", "Weight", "1.8 kg")));

        gearRepository.saveAll(gearList);
    }

    private Gear createGear(String name, String brand, int price, int originalPrice, String category, String type, double rating, int stock, String imageUrl, List<String> features, Map<String, String> specs) {
        Gear g = new Gear();
        g.setName(name);
        g.setBrand(brand);
        g.setPrice(price);
        g.setOriginalPrice(originalPrice);
        g.setCategory(category);
        g.setType(type);
        g.setRating(rating);
        g.setStockQuantity(stock);
        g.setInStock(stock > 0);
        g.setImage(imageUrl);
        g.setGallery(Arrays.asList(imageUrl));
        g.setFeatures(features);
        g.setSpecifications(specs);
        g.setDescription("Premium quality " + name + " from " + brand + " designed for safety and style.");
        return g;
    }

    @GetMapping("/status")
    public ResponseEntity<Map<String, Object>> getInitStatus() {
        Map<String, Object> status = new HashMap<>();
        status.put("total_users", userRepository.count());
        status.put("admin_exists", userRepository.findByUsername("admin").isPresent());
        return ResponseEntity.ok(status);
    }
}
