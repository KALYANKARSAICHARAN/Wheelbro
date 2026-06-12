package com.wheelbro.wheel_backend.service;

import com.wheelbro.wheel_backend.model.AppStatus;
import com.wheelbro.wheel_backend.model.CloudApp;
import com.wheelbro.wheel_backend.repository.AppStatusRepository;
import com.wheelbro.wheel_backend.repository.CloudAppRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
public class CloudAppService {

    private final CloudAppRepository cloudAppRepository;
    private final AppStatusRepository appStatusRepository;

    public CloudAppService(CloudAppRepository cloudAppRepository, AppStatusRepository appStatusRepository) {
        this.cloudAppRepository = cloudAppRepository;
        this.appStatusRepository = appStatusRepository;
    }

    public List<CloudApp> getAllApps() {
        return cloudAppRepository.findAll();
    }

    public Optional<CloudApp> getAppById(Long id) {
        return cloudAppRepository.findById(id);
    }

    public List<AppStatus> getAllStatuses() {
        return appStatusRepository.findAll();
    }

    @Transactional
    public CloudApp startApp(Long id) {
        CloudApp app = cloudAppRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("App not found with id: " + id));
        
        updateStatus(app, "WAITING_FOR_BOOT");
        // Simulate background boot process... in a real system this would be async
        updateStatus(app, "RUNNING");
        
        return cloudAppRepository.save(app);
    }

    @Transactional
    public CloudApp stopApp(Long id) {
        CloudApp app = cloudAppRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("App not found with id: " + id));
        
        updateStatus(app, "STOPPING");
        // Simulate background stop process...
        updateStatus(app, "STOPPED");
        
        return cloudAppRepository.save(app);
    }

    @Transactional
    public CloudApp recreateApp(Long id) {
        CloudApp app = cloudAppRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("App not found with id: " + id));
        
        updateStatus(app, "STOPPING");
        updateStatus(app, "STOPPED");
        updateStatus(app, "WAITING_FOR_BOOT");
        updateStatus(app, "RUNNING");
        
        return cloudAppRepository.save(app);
    }

    private void updateStatus(CloudApp app, String statusValue) {
        AppStatus status = appStatusRepository.findByValue(statusValue)
                .orElseThrow(() -> new RuntimeException("Status not found: " + statusValue));
        app.setStatus(status);
        cloudAppRepository.save(app);
    }
}
