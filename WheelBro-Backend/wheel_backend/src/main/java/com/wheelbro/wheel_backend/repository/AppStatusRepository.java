package com.wheelbro.wheel_backend.repository;

import com.wheelbro.wheel_backend.model.AppStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface AppStatusRepository extends JpaRepository<AppStatus, Long> {
    Optional<AppStatus> findByValue(String value);
}
