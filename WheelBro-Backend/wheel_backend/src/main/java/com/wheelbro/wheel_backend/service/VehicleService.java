package com.wheelbro.wheel_backend.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.wheelbro.wheel_backend.model.Vehicle;
import com.wheelbro.wheel_backend.repository.VehicleRepository;

import java.util.List;

@Service
public class VehicleService {

    @Autowired
    private VehicleRepository repo;

    public List<Vehicle> getAllVehicles() {
        return repo.findAll();
    }

    public List<Vehicle> saveAll(List<Vehicle> vehicles) {
        return repo.saveAll(vehicles);
    }

    public List<Vehicle> getByBrand(String brand) {
        return repo.findByBrand(brand);
    }

    public List<Vehicle> getByPrice(int price) {
        return repo.findByPriceLessThanEqual(price);
    }

    public List<Vehicle> getByType(String type) {
        return repo.findByType(type);
    }

    public Vehicle save(Vehicle vehicle) {
        return repo.save(vehicle);
    }

    public void delete(Long id) {
        repo.deleteById(id);
    }

    public Vehicle getById(Long id) {
        return repo.findById(id).orElse(null);
    }
}