package com.wheelbro.wheel_backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.wheelbro.wheel_backend.model.Gear;

@Repository
public interface GearRepository extends JpaRepository<Gear, Long> {
}
