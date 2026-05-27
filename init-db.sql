-- WheelBro Database Initialization Script for MySQL
-- This script creates the initial schema for WheelBro

-- Create Users Table
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(255) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) DEFAULT 'USER',
    enabled BOOLEAN DEFAULT false,
    verification_token VARCHAR(500),
    reset_otp VARCHAR(10),
    otp_expiry DATETIME,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_username (username)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create Vehicles Table
CREATE TABLE IF NOT EXISTS vehicle (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255),
    brand VARCHAR(255),
    price DOUBLE,
    type VARCHAR(100),
    category VARCHAR(100),
    rating DOUBLE,
    image VARCHAR(500),
    fuel VARCHAR(50),
    transmission VARCHAR(50),
    seating VARCHAR(50),
    engine VARCHAR(100),
    mileage VARCHAR(50),
    cc VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_brand (brand),
    INDEX idx_type (type),
    INDEX idx_category (category)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create Vehicle Gallery Table
CREATE TABLE IF NOT EXISTS vehicle_gallery (
    vehicle_id BIGINT NOT NULL,
    image_url VARCHAR(500),
    FOREIGN KEY (vehicle_id) REFERENCES vehicle(id) ON DELETE CASCADE,
    INDEX idx_vehicle_id (vehicle_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create Vehicle Features Table
CREATE TABLE IF NOT EXISTS vehicle_features (
    vehicle_id BIGINT NOT NULL,
    feature VARCHAR(255),
    FOREIGN KEY (vehicle_id) REFERENCES vehicle(id) ON DELETE CASCADE,
    INDEX idx_vehicle_id (vehicle_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create Vehicle Specs Table
CREATE TABLE IF NOT EXISTS vehicle_specs (
    vehicle_id BIGINT NOT NULL,
    spec_key VARCHAR(100),
    spec_value VARCHAR(255),
    FOREIGN KEY (vehicle_id) REFERENCES vehicle(id) ON DELETE CASCADE,
    INDEX idx_vehicle_id (vehicle_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create Gear Table
CREATE TABLE IF NOT EXISTS gear (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255),
    brand VARCHAR(255),
    price INT,
    original_price INT,
    category VARCHAR(100),
    type VARCHAR(100),
    rating DOUBLE,
    stock_quantity INT,
    in_stock BOOLEAN DEFAULT true,
    description VARCHAR(1000),
    image VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_brand (brand),
    INDEX idx_category (category),
    INDEX idx_type (type),
    INDEX idx_in_stock (in_stock)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create Gear Gallery Table
CREATE TABLE IF NOT EXISTS gear_gallery (
    gear_id BIGINT NOT NULL,
    image_url VARCHAR(500),
    FOREIGN KEY (gear_id) REFERENCES gear(id) ON DELETE CASCADE,
    INDEX idx_gear_id (gear_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create Gear Features Table
CREATE TABLE IF NOT EXISTS gear_features (
    gear_id BIGINT NOT NULL,
    feature VARCHAR(255),
    FOREIGN KEY (gear_id) REFERENCES gear(id) ON DELETE CASCADE,
    INDEX idx_gear_id (gear_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create Gear Specs Table
CREATE TABLE IF NOT EXISTS gear_specs (
    gear_id BIGINT NOT NULL,
    spec_key VARCHAR(100),
    spec_value VARCHAR(255),
    FOREIGN KEY (gear_id) REFERENCES gear(id) ON DELETE CASCADE,
    INDEX idx_gear_id (gear_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create Gear Sizes Table
CREATE TABLE IF NOT EXISTS gear_sizes (
    gear_id BIGINT NOT NULL,
    size VARCHAR(50),
    FOREIGN KEY (gear_id) REFERENCES gear(id) ON DELETE CASCADE,
    INDEX idx_gear_id (gear_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
