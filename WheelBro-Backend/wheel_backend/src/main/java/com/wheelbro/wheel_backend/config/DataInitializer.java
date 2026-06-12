package com.wheelbro.wheel_backend.config;

import com.wheelbro.wheel_backend.model.User;
import com.wheelbro.wheel_backend.repository.UserRepository;
import com.wheelbro.wheel_backend.model.Gear;
import com.wheelbro.wheel_backend.model.Vehicle;
import com.wheelbro.wheel_backend.repository.GearRepository;
import com.wheelbro.wheel_backend.repository.VehicleRepository;
import com.wheelbro.wheel_backend.model.AppStatus;
import com.wheelbro.wheel_backend.model.CloudApp;
import com.wheelbro.wheel_backend.repository.AppStatusRepository;
import com.wheelbro.wheel_backend.repository.CloudAppRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Configuration
public class DataInitializer implements CommandLineRunner {

    private final VehicleRepository vehicleRepository;
    private final GearRepository gearRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AppStatusRepository appStatusRepository;
    private final CloudAppRepository cloudAppRepository;

    public DataInitializer(VehicleRepository vehicleRepository, GearRepository gearRepository, UserRepository userRepository, PasswordEncoder passwordEncoder, AppStatusRepository appStatusRepository, CloudAppRepository cloudAppRepository) {
        this.vehicleRepository = vehicleRepository;
        this.gearRepository = gearRepository;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.appStatusRepository = appStatusRepository;
        this.cloudAppRepository = cloudAppRepository;
    }

    @Override
    public void run(String... args) throws Exception {
        if (vehicleRepository.count() == 0) {
            initVehicles();
        }
        if (gearRepository.count() == 0) {
            initGear();
        }
        if (userRepository.count() == 0) {
            initUsers();
        }
        if (appStatusRepository.count() == 0) {
            initStatuses();
        }
        if (cloudAppRepository.count() == 0) {
            initCloudApps();
        }
    }

    private void initStatuses() {
        appStatusRepository.save(new AppStatus("INIT", "The app is being initialized"));
        appStatusRepository.save(new AppStatus("WAITING_FOR_BOOT", "The app is booting"));
        appStatusRepository.save(new AppStatus("RUNNING", "The app is running"));
        appStatusRepository.save(new AppStatus("STOPPING", "The app is being stopped"));
        appStatusRepository.save(new AppStatus("STOPPED", "The app is not running"));
        appStatusRepository.save(new AppStatus("BOOT_FAILURE", "The app has failed during boot"));
        System.out.println("Initialized App Statuses");
    }

    private void initCloudApps() {
        AppStatus stopped = appStatusRepository.findByValue("STOPPED").get();
        AppStatus running = appStatusRepository.findByValue("RUNNING").get();

        CloudApp app1 = new CloudApp();
        app1.setName("Inventory Service");
        app1.setStatus(running);
        cloudAppRepository.save(app1);

        CloudApp app2 = new CloudApp();
        app2.setName("Payment Gateway");
        app2.setStatus(stopped);
        cloudAppRepository.save(app2);

        CloudApp app3 = new CloudApp();
        app3.setName("Auth Provider");
        app3.setStatus(running);
        cloudAppRepository.save(app3);

        System.out.println("Initialized Sample Cloud Apps");
    }

    private void initUsers() {
        // Admin Account
        if (userRepository.findByEmail("admin@wheelbro.com").isEmpty()) {
            User admin = new User();
            admin.setUsername("admin");
            admin.setEmail("admin@wheelbro.com");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setRole("ADMIN");
            userRepository.save(admin);
            System.out.println("Created Admin: admin@wheelbro.com");
        }

        // Test User Account
        if (userRepository.findByEmail("charan@gmail.com").isEmpty()) {
            User user = new User();
            user.setUsername("charan");
            user.setEmail("charan@gmail.com");
            user.setPassword(passwordEncoder.encode("charan123"));
            user.setRole("USER");
            userRepository.save(user);
            System.out.println("Created User: charan@gmail.com");
        }
    }

    private void initVehicles() {
        List<Vehicle> vehicles = new ArrayList<>();

        // --- BIKES (20) ---
        vehicles.add(createVehicle("Yamaha R15 V4", "Yamaha", 1.82, "bike", "Sport", 4.8, "https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?q=80&w=800", "Petrol", "Manual", "1", "155cc", "45 kmpl"));
        vehicles.add(createVehicle("Royal Enfield Classic 350", "Royal Enfield", 1.93, "bike", "Cruiser", 4.7, "https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?q=80&w=800", "Petrol", "Manual", "1", "349cc", "35 kmpl"));
        vehicles.add(createVehicle("KTM Duke 390", "KTM", 3.11, "bike", "Sport", 4.9, "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=800", "Petrol", "Manual", "1", "373cc", "28 kmpl"));
        vehicles.add(createVehicle("Honda CB350 H'ness", "Honda", 2.10, "bike", "Cruiser", 4.6, "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=800", "Petrol", "Manual", "1", "348cc", "35 kmpl"));
        vehicles.add(createVehicle("Bajaj Pulsar NS200", "Bajaj", 1.42, "bike", "Sport", 4.5, "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?q=80&w=800", "Petrol", "Manual", "1", "199cc", "35 kmpl"));
        vehicles.add(createVehicle("TVS Apache RTR 160 4V", "TVS", 1.24, "bike", "Sport", 4.6, "https://images.unsplash.com/photo-1449491026613-5605999e9065?q=80&w=800", "Petrol", "Manual", "1", "159cc", "45 kmpl"));
        vehicles.add(createVehicle("Kawasaki Ninja 300", "Kawasaki", 3.43, "bike", "Sport", 4.7, "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=800", "Petrol", "Manual", "1", "296cc", "25 kmpl"));
        vehicles.add(createVehicle("Suzuki Hayabusa", "Suzuki", 16.90, "bike", "Touring", 4.9, "https://images.unsplash.com/photo-1614165939023-fa53f938e2bc?q=80&w=800", "Petrol", "Manual", "1", "1340cc", "17 kmpl"));
        vehicles.add(createVehicle("Harley Davidson X440", "Harley Davidson", 2.39, "bike", "Cruiser", 4.8, "https://images.unsplash.com/photo-1534079805524-7729938b8ca7?q=80&w=800", "Petrol", "Manual", "1", "440cc", "35 kmpl"));
        vehicles.add(createVehicle("Triumph Speed 400", "Triumph", 2.33, "bike", "Sport", 4.8, "https://images.unsplash.com/photo-1449491026613-5605999e9065?q=80&w=800", "Petrol", "Manual", "1", "398cc", "30 kmpl"));
        vehicles.add(createVehicle("BMW G 310 R", "BMW", 2.90, "bike", "Sport", 4.6, "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=800", "Petrol", "Manual", "1", "313cc", "30 kmpl"));
        vehicles.add(createVehicle("Hero Splendor Plus", "Hero", 0.75, "bike", "Commuter", 4.4, "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=800", "Petrol", "Manual", "1", "97cc", "70 kmpl"));
        vehicles.add(createVehicle("Jawa 42", "Jawa", 1.98, "bike", "Cruiser", 4.5, "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=800", "Petrol", "Manual", "1", "293cc", "33 kmpl"));
        vehicles.add(createVehicle("Ducati Panigale V4", "Ducati", 27.41, "bike", "Sport", 5.0, "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?q=80&w=800", "Petrol", "Manual", "1", "1103cc", "13 kmpl"));
        vehicles.add(createVehicle("Aprilia RS 457", "Aprilia", 4.10, "bike", "Sport", 4.7, "https://images.unsplash.com/photo-1449491026613-5605999e9065?q=80&w=800", "Petrol", "Manual", "1", "457cc", "25 kmpl"));
        vehicles.add(createVehicle("Royal Enfield Himalayan 450", "Royal Enfield", 2.85, "bike", "Offroad", 4.9, "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=800", "Petrol", "Manual", "1", "452cc", "30 kmpl"));
        vehicles.add(createVehicle("KTM 250 Adventure", "KTM", 2.46, "bike", "Offroad", 4.6, "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=800", "Petrol", "Manual", "1", "248cc", "32 kmpl"));
        vehicles.add(createVehicle("Revolt RV400", "Revolt", 1.39, "bike", "Commuter", 4.3, "https://images.unsplash.com/photo-1623079084126-709614ad396a?q=80&w=800", "Electric", "Automatic", "1", "3kW", "150 km/charge"));
        vehicles.add(createVehicle("Ultraviolette F77", "Ultraviolette", 3.80, "bike", "Sport", 4.7, "https://images.unsplash.com/photo-1623079084126-709614ad396a?q=80&w=800", "Electric", "Automatic", "1", "30kW", "307 km/charge"));
        vehicles.add(createVehicle("Ather 450X", "Ather", 1.45, "bike", "Commuter", 4.6, "https://images.unsplash.com/photo-1623079084126-709614ad396a?q=80&w=800", "Electric", "Automatic", "1", "6.4kW", "150 km/charge"));

        // --- CARS (20) ---
        vehicles.add(createVehicle("Tata Nexon EV", "Tata", 14.49, "car", "SUV", 4.7, "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?q=80&w=800", "Electric", "Automatic", "5", "106kW", "465 km/charge"));
        vehicles.add(createVehicle("Mahindra XUV700", "Mahindra", 13.99, "car", "SUV", 4.8, "https://images.unsplash.com/photo-1606148651412-25de10640f04?q=80&w=800", "Diesel", "Automatic", "7", "2184cc", "15 kmpl"));
        vehicles.add(createVehicle("Hyundai Verna", "Hyundai", 11.00, "car", "Sedan", 4.6, "https://images.unsplash.com/photo-1553440569-bcc63803a83d?q=80&w=800", "Petrol", "Automatic", "5", "1497cc", "18 kmpl"));
        vehicles.add(createVehicle("Toyota Fortuner", "Toyota", 33.43, "car", "SUV", 4.9, "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=800", "Diesel", "Manual", "7", "2755cc", "10 kmpl"));
        vehicles.add(createVehicle("Maruti Suzuki Swift", "Maruti", 6.49, "car", "Hatchback", 4.4, "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=800", "Petrol", "Manual", "5", "1197cc", "22 kmpl"));
        vehicles.add(createVehicle("Kia Seltos", "Kia", 10.90, "car", "SUV", 4.7, "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=800", "Petrol", "CVT", "5", "1497cc", "17 kmpl"));
        vehicles.add(createVehicle("Volkswagen Taigun", "Volkswagen", 11.70, "car", "SUV", 4.6, "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=800", "Petrol", "Automatic", "5", "999cc", "18 kmpl"));
        vehicles.add(createVehicle("Mahindra Thar", "Mahindra", 11.25, "car", "Offroad", 4.8, "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=800", "Diesel", "Manual", "4", "2184cc", "12 kmpl"));
        vehicles.add(createVehicle("MG Hector", "MG", 15.00, "car", "SUV", 4.5, "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=800", "Petrol", "Manual", "5", "1451cc", "14 kmpl"));
        vehicles.add(createVehicle("Honda City", "Honda", 11.80, "car", "Sedan", 4.6, "https://images.unsplash.com/photo-1553440569-bcc63803a83d?q=80&w=800", "Petrol", "Manual", "5", "1498cc", "17 kmpl"));
        vehicles.add(createVehicle("Skoda Slavia", "Skoda", 11.50, "car", "Sedan", 4.7, "https://images.unsplash.com/photo-1553440569-bcc63803a83d?q=80&w=800", "Petrol", "Automatic", "5", "999cc", "19 kmpl"));
        vehicles.add(createVehicle("Jeep Compass", "Jeep", 20.69, "car", "SUV", 4.6, "https://images.unsplash.com/photo-1609521263047-f8f205293f24?q=80&w=800", "Diesel", "Automatic", "5", "1956cc", "14 kmpl"));
        vehicles.add(createVehicle("Tesla Model 3", "Tesla", 60.00, "car", "Luxury", 4.9, "https://images.unsplash.com/photo-1560958089-b8a1929cea89?q=80&w=800", "Electric", "Automatic", "5", "211kW", "500 km/charge"));
        vehicles.add(createVehicle("BMW M4", "BMW", 147.00, "car", "Sport", 5.0, "https://images.unsplash.com/photo-1555215695-3004980ad54e?q=80&w=800", "Petrol", "Automatic", "4", "2993cc", "9 kmpl"));
        vehicles.add(createVehicle("Mercedes G-Wagon", "Mercedes", 255.00, "car", "SUV", 5.0, "https://images.unsplash.com/photo-1520116468816-95b69f847357?q=80&w=800", "Diesel", "Automatic", "5", "2925cc", "8 kmpl"));
        vehicles.add(createVehicle("Range Rover Defender", "Land Rover", 93.00, "car", "SUV", 4.9, "https://images.unsplash.com/photo-1609521263047-f8f205293f24?q=80&w=800", "Petrol", "Automatic", "5", "1997cc", "11 kmpl"));
        vehicles.add(createVehicle("Audi Q7", "Audi", 86.92, "car", "Luxury", 4.8, "https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=800", "Petrol", "Automatic", "7", "2995cc", "11 kmpl"));
        vehicles.add(createVehicle("Ford Mustang", "Ford", 74.61, "car", "Sport", 4.8, "https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?q=80&w=800", "Petrol", "Manual", "4", "4951cc", "7 kmpl"));
        vehicles.add(createVehicle("Volvo XC90", "Volvo", 98.85, "car", "Luxury", 4.9, "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=800", "Petrol", "Automatic", "7", "1969cc", "17 kmpl"));
        vehicles.add(createVehicle("Porsche 911", "Porsche", 186.00, "car", "Sport", 5.0, "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=800", "Petrol", "Automatic", "2", "2981cc", "9 kmpl"));

        vehicleRepository.saveAll(vehicles);
        System.out.println("Initialized 40 Vehicles (20 Bikes, 20 Cars)");
    }

    private void initGear() {
        List<Gear> gearList = new ArrayList<>();

        // --- HELMETS (10) ---
        gearList.add(createGear("Steelbird SB-50 Adonis", "Steelbird", 1499, 1999, "Helmets", "Full Face", 4.2, "https://images.unsplash.com/photo-1544627836-822bfe450209?q=80&w=800"));
        gearList.add(createGear("Vega Crux", "Vega", 1290, 1500, "Helmets", "Open Face", 4.1, "https://images.unsplash.com/photo-1544627836-822bfe450209?q=80&w=800"));
        gearList.add(createGear("MT Helmets Thunder 3", "MT", 5250, 6000, "Helmets", "Full Face", 4.5, "https://images.unsplash.com/photo-1544627836-822bfe450209?q=80&w=800"));
        gearList.add(createGear("AGV K1 S", "AGV", 18999, 21000, "Helmets", "Racing", 4.9, "https://images.unsplash.com/photo-1544627836-822bfe450209?q=80&w=800"));
        gearList.add(createGear("Axor Apex Venom", "Axor", 4994, 5500, "Helmets", "Full Face", 4.4, "https://images.unsplash.com/photo-1544627836-822bfe450209?q=80&w=800"));
        gearList.add(createGear("Arai RX-7V", "Arai", 85000, 95000, "Helmets", "Racing", 5.0, "https://images.unsplash.com/photo-1544627836-822bfe450209?q=80&w=800"));
        gearList.add(createGear("Shoei X-Spirit III", "Shoei", 78000, 85000, "Helmets", "Racing", 4.9, "https://images.unsplash.com/photo-1544627836-822bfe450209?q=80&w=800"));
        gearList.add(createGear("LS2 FF353 Rapid", "LS2", 4500, 5200, "Helmets", "Touring", 4.3, "https://images.unsplash.com/photo-1544627836-822bfe450209?q=80&w=800"));
        gearList.add(createGear("Bell Qualifier", "Bell", 9999, 12000, "Helmets", "Full Face", 4.4, "https://images.unsplash.com/photo-1544627836-822bfe450209?q=80&w=800"));
        gearList.add(createGear("SMK Twister", "SMK", 4300, 4800, "Helmets", "Full Face", 4.2, "https://images.unsplash.com/photo-1544627836-822bfe450209?q=80&w=800"));

        // --- JACKETS (10) ---
        gearList.add(createGear("Rynox Stealth Evo 3", "Rynox", 11450, 12500, "Jackets", "All-Season", 4.7, "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800"));
        gearList.add(createGear("Alpinestars T-GP Plus R", "Alpinestars", 22500, 25000, "Jackets", "Sport", 4.8, "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800"));
        gearList.add(createGear("Dainese Super Speed 3", "Dainese", 45000, 50000, "Jackets", "Leather Sport", 4.9, "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800"));
        gearList.add(createGear("Royal Enfield Explorer V3", "Royal Enfield", 8950, 9950, "Jackets", "Touring", 4.4, "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800"));
        gearList.add(createGear("KTM PowerWear Street", "KTM", 15000, 18000, "Jackets", "Racing", 4.6, "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800"));
        gearList.add(createGear("Scala Viper Jacket", "Scala", 6500, 7500, "Jackets", "Mesh", 4.3, "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800"));
        gearList.add(createGear("TVS Racing Jacket", "TVS", 5999, 6999, "Jackets", "Sport", 4.2, "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800"));
        gearList.add(createGear("Furygan Genesis", "Furygan", 12000, 14000, "Jackets", "Textile", 4.5, "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800"));
        gearList.add(createGear("Clover Rainjet 3", "Clover", 11000, 13000, "Jackets", "Summer", 4.4, "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800"));
        gearList.add(createGear("Rev'it Eclipse", "Rev'it", 13500, 15000, "Jackets", "Summer Mesh", 4.7, "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800"));

        // --- GLOVES & BOOTS (10) ---
        gearList.add(createGear("Rynox Carbon X Gloves", "Rynox", 2950, 3500, "Gloves", "Street", 4.6, "https://images.unsplash.com/photo-1590673314451-d1445c227d53?q=80&w=800"));
        gearList.add(createGear("Alpinestars SMX-1 Air V2", "Alpinestars", 6500, 7500, "Gloves", "Sport Summer", 4.7, "https://images.unsplash.com/photo-1590673314451-d1445c227d53?q=80&w=800"));
        gearList.add(createGear("Dainese Carbon 3", "Dainese", 15000, 17000, "Gloves", "Racing", 4.8, "https://images.unsplash.com/photo-1590673314451-d1445c227d53?q=80&w=800"));
        gearList.add(createGear("TCX Rush 2 Boots", "TCX", 14500, 16000, "Boots", "Touring", 4.7, "https://images.unsplash.com/photo-1623079084126-709614ad396a?q=80&w=800"));
        gearList.add(createGear("Orazo Picus Boots", "Orazo", 4500, 5000, "Boots", "Steel Toe", 4.4, "https://images.unsplash.com/photo-1623079084126-709614ad396a?q=80&w=800"));
        gearList.add(createGear("Falco Lennox Boots", "Falco", 12000, 14000, "Boots", "Casual Urban", 4.6, "https://images.unsplash.com/photo-1623079084126-709614ad396a?q=80&w=800"));
        gearList.add(createGear("Royal Enfield Urban Gloves", "Royal Enfield", 1850, 2250, "Gloves", "City", 4.2, "https://images.unsplash.com/photo-1590673314451-d1445c227d53?q=80&w=800"));
        gearList.add(createGear("KTM Factory Replica Boots", "KTM", 25000, 30000, "Boots", "Racing", 4.9, "https://images.unsplash.com/photo-1623079084126-709614ad396a?q=80&w=800"));
        gearList.add(createGear("BBG Summer Gloves", "Biker's Billet", 2200, 2500, "Gloves", "Mesh", 4.3, "https://images.unsplash.com/photo-1590673314451-d1445c227d53?q=80&w=800"));
        gearList.add(createGear("Sidi Rex Boots", "Sidi", 45000, 50000, "Boots", "Top Racing", 5.0, "https://images.unsplash.com/photo-1623079084126-709614ad396a?q=80&w=800"));

        gearRepository.saveAll(gearList);
        System.out.println("Initialized 30 Gear items");
    }

    private Vehicle createVehicle(String name, String brand, double price, String type, String category, double rating, String image, String fuel, String transmission, String seating, String engine, String mileage) {
        Vehicle v = new Vehicle();
        v.setName(name);
        v.setBrand(brand);
        v.setPrice(price);
        v.setType(type);
        v.setCategory(category);
        v.setRating(rating);
        v.setImage(image);
        v.setFuel(fuel);
        v.setTransmission(transmission);
        v.setSeating(seating);
        v.setEngine(engine);
        v.setMileage(mileage);
        v.setCc(engine); // Syncing with old field just in case
        
        List<String> gallery = new ArrayList<>();
        gallery.add(image);
        gallery.add(image);
        v.setGallery(gallery);
        
        Map<String, String> specs = new HashMap<>();
        specs.put("Engine", engine);
        specs.put("Mileage", mileage);
        specs.put("Fuel", fuel);
        specs.put("Transmission", transmission);
        v.setSpecs(specs);
        
        List<String> features = new ArrayList<>();
        features.add("ABS");
        features.add("Digital Console");
        features.add("LED Lighting");
        v.setFeatures(features);
        
        return v;
    }

    private Gear createGear(String name, String brand, int price, int originalPrice, String category, String type, double rating, String image) {
        Gear g = new Gear();
        g.setName(name);
        g.setBrand(brand);
        g.setPrice(price);
        g.setOriginalPrice(originalPrice);
        g.setCategory(category);
        g.setType(type);
        g.setRating(rating);
        g.setImage(image);
        g.setInStock(true);
        g.setStockQuantity(50);
        g.setDescription("High quality " + category + " for premium protection and comfort. Designed for performance enthusiasts.");
        
        List<String> gallery = new ArrayList<>();
        gallery.add(image);
        g.setGallery(gallery);
        
        List<String> features = new ArrayList<>();
        features.add("Superior Comfort");
        features.add("High Durability");
        features.add("Aerodynamic Design");
        g.setFeatures(features);
        
        Map<String, String> specs = new HashMap<>();
        specs.put("Material", "High Grade Compound");
        specs.put("Weight", "Variable");
        g.setSpecifications(specs);
        
        List<String> sizes = new ArrayList<>();
        sizes.add("S");
        sizes.add("M");
        sizes.add("L");
        sizes.add("XL");
        g.setSizes(sizes);
        
        return g;
    }
}
