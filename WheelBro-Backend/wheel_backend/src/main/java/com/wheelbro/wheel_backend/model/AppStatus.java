package com.wheelbro.wheel_backend.model;

import jakarta.persistence.*;

@Entity
@Table(name = "app_statuses")
public class AppStatus {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String value;

    @Column(nullable = false)
    private String description;

    public AppStatus() {}

    public AppStatus(String value, String description) {
        this.value = value;
        this.description = description;
    }

    public AppStatus(Long id, String value, String description) {
        this.id = id;
        this.value = value;
        this.description = description;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getValue() {
        return value;
    }

    public void setValue(String value) {
        this.value = value;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}
