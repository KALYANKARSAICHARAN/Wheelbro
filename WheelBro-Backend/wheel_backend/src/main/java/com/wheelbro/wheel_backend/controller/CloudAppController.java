package com.wheelbro.wheel_backend.controller;

import com.wheelbro.wheel_backend.model.AppStatus;
import com.wheelbro.wheel_backend.model.CloudApp;
import com.wheelbro.wheel_backend.service.CloudAppService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/cc-apps")
@CrossOrigin(origins = "*") // For development purposes
public class CloudAppController {

    private final CloudAppService cloudAppService;

    public CloudAppController(CloudAppService cloudAppService) {
        this.cloudAppService = cloudAppService;
    }

    @GetMapping
    public ResponseEntity<List<CloudApp>> getAllApps() {
        return ResponseEntity.ok(cloudAppService.getAllApps());
    }

    @GetMapping("/{id}/status")
    public ResponseEntity<AppStatus> getAppStatus(@PathVariable Long id) {
        return cloudAppService.getAppById(id)
                .map(app -> ResponseEntity.ok(app.getStatus()))
                .orElse(ResponseEntity.notFound().<AppStatus>build());
    }

    @GetMapping("/statuses")
    public ResponseEntity<List<AppStatus>> getAllStatuses() {
        return ResponseEntity.ok(cloudAppService.getAllStatuses());
    }

    @PostMapping("/{id}/start")
    public ResponseEntity<CloudApp> startApp(@PathVariable Long id) {
        try {
            return ResponseEntity.ok(cloudAppService.startApp(id));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @PostMapping("/{id}/stop")
    public ResponseEntity<CloudApp> stopApp(@PathVariable Long id) {
        try {
            return ResponseEntity.ok(cloudAppService.stopApp(id));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @PostMapping("/{id}/recreate")
    public ResponseEntity<CloudApp> recreateApp(@PathVariable Long id) {
        try {
            return ResponseEntity.ok(cloudAppService.recreateApp(id));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }
}
