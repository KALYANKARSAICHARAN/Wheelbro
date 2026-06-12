package com.wheelbro.wheel_backend.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "cloud_apps")
public class CloudApp {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "status_id")
    private AppStatus status;

    private LocalDateTime lastStatusUpdate;

    @PrePersist
    @PreUpdate
    protected void onUpdate() {
        lastStatusUpdate = LocalDateTime.now();
    }

    public CloudApp() {}

    public CloudApp(Long id, String name, AppStatus status, LocalDateTime lastStatusUpdate) {
        this.id = id;
        this.name = name;
        this.status = status;
        this.lastStatusUpdate = lastStatusUpdate;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public AppStatus getStatus() {
        return status;
    }

    public void setStatus(AppStatus status) {
        this.status = status;
    }

    public LocalDateTime getLastStatusUpdate() {
        return lastStatusUpdate;
    }

    public void setLastStatusUpdate(LocalDateTime lastStatusUpdate) {
        this.lastStatusUpdate = lastStatusUpdate;
    }
}
