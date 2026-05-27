package com.wheelbro.wheel_backend.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.wheelbro.wheel_backend.model.Gear;
import com.wheelbro.wheel_backend.repository.GearRepository;

import java.util.List;
import java.util.Optional;

@Service
public class GearService {

    @Autowired
    private GearRepository repo;

    public List<Gear> getAllGear() {
        return repo.findAll();
    }

    public Optional<Gear> getById(Long id) {
        return repo.findById(id);
    }

    public Gear save(Gear gear) {
        return repo.save(gear);
    }

    public List<Gear> saveAll(List<Gear> gears) {
        return repo.saveAll(gears);
    }

    public void delete(Long id) {
        repo.deleteById(id);
    }

    public boolean exists(Long id) {
        return repo.existsById(id);
    }
}
