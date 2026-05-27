package com.wheelbro.wheel_backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import com.wheelbro.wheel_backend.model.Gear;
import com.wheelbro.wheel_backend.service.GearService;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/gear")
@CrossOrigin(origins = "http://localhost:4200")
public class GearController {

    @Autowired
    private GearService gearService;

    @GetMapping
    public List<Gear> getAllGear() {
        return gearService.getAllGear();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Gear> getGearById(@PathVariable Long id) {
        return gearService.getById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Gear> createGear(@RequestBody Gear gear) {
        return ResponseEntity.ok(gearService.save(gear));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Gear> updateGear(@PathVariable Long id, @RequestBody Gear gearDetails) {
        return gearService.getById(id).map(gear -> {
            gear.setName(gearDetails.getName());
            gear.setBrand(gearDetails.getBrand());
            gear.setPrice(gearDetails.getPrice());
            gear.setOriginalPrice(gearDetails.getOriginalPrice());
            gear.setCategory(gearDetails.getCategory());
            gear.setType(gearDetails.getType());
            gear.setRating(gearDetails.getRating());
            gear.setStockQuantity(gearDetails.getStockQuantity());
            gear.setInStock(gearDetails.isInStock());
            gear.setDescription(gearDetails.getDescription());
            gear.setImage(gearDetails.getImage());
            gear.setGallery(gearDetails.getGallery());
            gear.setFeatures(gearDetails.getFeatures());
            gear.setSpecifications(gearDetails.getSpecifications());
            gear.setSizes(gearDetails.getSizes());
            return ResponseEntity.ok(gearService.save(gear));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Map<String, String>> deleteGear(@PathVariable Long id) {
        return gearService.getById(id).map(gear -> {
            gearService.delete(id);
            return ResponseEntity.ok(Map.of("message", "Gear deleted successfully"));
        }).orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/bulk")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<Gear>> addBulkGear(@RequestBody List<Gear> gears) {
        return ResponseEntity.ok(gearService.saveAll(gears));
    }
}
