package com.wheelbro.wheel_backend.model;

import jakarta.persistence.*;

@Entity
public class Vehicle {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String brand;
    private double price;
    private String type;
    private String category;
    private double rating;
    private String image;
    private String fuel;
    private String transmission;
    private String seating;
    private String engine;
    private String mileage;

    @ElementCollection
    @CollectionTable(name = "vehicle_gallery", joinColumns = @JoinColumn(name = "vehicle_id"))
    @Column(name = "image_url")
    private java.util.List<String> gallery;

    @ElementCollection
    @CollectionTable(name = "vehicle_specs", joinColumns = @JoinColumn(name = "vehicle_id"))
    @MapKeyColumn(name = "spec_key")
    @Column(name = "spec_value")
    private java.util.Map<String, String> specs;

    @ElementCollection
    @CollectionTable(name = "vehicle_features", joinColumns = @JoinColumn(name = "vehicle_id"))
    @Column(name = "feature")
    private java.util.List<String> features;

    private String cc; // Engine displacement

    // getters & setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getBrand() { return brand; }
    public void setBrand(String brand) { this.brand = brand; }

    public double getPrice() { return price; }
    public void setPrice(double price) { this.price = price; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public double getRating() { return rating; }
    public void setRating(double rating) { this.rating = rating; }

    public String getImage() { return image; }
    public void setImage(String image) { this.image = image; }

    public java.util.List<String> getGallery() { return gallery; }
    public void setGallery(java.util.List<String> gallery) { this.gallery = gallery; }

    public java.util.Map<String, String> getSpecs() { return specs; }
    public void setSpecs(java.util.Map<String, String> specs) { this.specs = specs; }

    public java.util.List<String> getFeatures() { return features; }
    public void setFeatures(java.util.List<String> features) { this.features = features; }

    public String getCc() { return cc; }
    public void setCc(String cc) { this.cc = cc; }

    public String getFuel() { return fuel; }
    public void setFuel(String fuel) { this.fuel = fuel; }

    public String getTransmission() { return transmission; }
    public void setTransmission(String transmission) { this.transmission = transmission; }

    public String getSeating() { return seating; }
    public void setSeating(String seating) { this.seating = seating; }

    public String getEngine() { return engine; }
    public void setEngine(String engine) { this.engine = engine; }

    public String getMileage() { return mileage; }
    public void setMileage(String mileage) { this.mileage = mileage; }
}