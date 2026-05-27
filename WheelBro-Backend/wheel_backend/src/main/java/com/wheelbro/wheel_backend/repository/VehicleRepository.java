package com.wheelbro.wheel_backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.wheelbro.wheel_backend.model.Vehicle;

import java.util.List;

public interface VehicleRepository extends JpaRepository<Vehicle, Long> {

    List<Vehicle> findByBrand(String brand);

    List<Vehicle> findByPriceLessThanEqual(int price);

    List<Vehicle> findByType(String type);
}