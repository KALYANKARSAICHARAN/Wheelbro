package com.wheelbro.wheel_backend.repository;

import com.wheelbro.wheel_backend.model.CloudApp;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CloudAppRepository extends JpaRepository<CloudApp, Long> {
}
