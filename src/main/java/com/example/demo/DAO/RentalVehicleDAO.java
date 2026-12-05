
package com.example.demo.DAO;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Component;

import com.example.demo.Model.RentalVehicle;
import com.example.demo.Repository.RentalVehicleRepository;

@Component
public class RentalVehicleDAO {

    private final RentalVehicleRepository repository;

    public RentalVehicleDAO(RentalVehicleRepository repository) {
        this.repository = repository;
    }

    public RentalVehicle save(RentalVehicle vehicle) {
        return repository.save(vehicle);
    }

    public List<RentalVehicle> getAll() {
        return repository.findAll();
    }

    public Optional<RentalVehicle> getById(Long id) {
        return repository.findById(id);
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }

    public boolean exists(Long id) {
        return repository.existsById(id);
    }
}
