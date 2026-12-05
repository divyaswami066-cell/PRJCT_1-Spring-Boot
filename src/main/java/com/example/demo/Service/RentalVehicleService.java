
package com.example.demo.Service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.example.demo.DAO.RentalVehicleDAO;
import com.example.demo.Model.RentalVehicle;

@Service
public class RentalVehicleService {

    private final RentalVehicleDAO dao;

    public RentalVehicleService(RentalVehicleDAO dao) {
        this.dao = dao;
    }

    // POST
    public RentalVehicle addVehicle(RentalVehicle vehicle) {
        return dao.save(vehicle);
    }

    // GET ALL
    public List<RentalVehicle> getAllVehicles() {
        return dao.getAll();
    }

    // GET BY ID
    public Optional<RentalVehicle> getVehicleById(Long id) {
        return dao.getById(id);
    }

    // PUT
    public Optional<RentalVehicle> updateVehicle(
            Long id, RentalVehicle vehicle) {

        if (!dao.exists(id)) {
            return Optional.empty();
        }

        vehicle.setVehicleId(id);

        return Optional.of(dao.save(vehicle));
    }

    // DELETE
    public boolean deleteVehicle(Long id) {

        if (!dao.exists(id)) {
            return false;
        }

        dao.delete(id);
        return true;
    }
}
