package com.wheelbro.wheel_backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableAsync;

@SpringBootApplication
@EnableAsync
public class WheelBackendApplication {

    public static void main(String[] args) {
        SpringApplication.run(WheelBackendApplication.class, args);
    }
}