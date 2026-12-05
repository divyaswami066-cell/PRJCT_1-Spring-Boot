
package com.example.demo.Controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.demo.Model.RentalVehicle;
import com.example.demo.Service.RentalVehicleService;

@RestController
@RequestMapping("/api/rental-vehicles")
@CrossOrigin(origins = "*")
public class RentalVehicleController {

    private final RentalVehicleService service;

    public RentalVehicleController(RentalVehicleService service) {
        this.service = service;
    }

    // ADD VEHICLE
    @PostMapping
    public RentalVehicle addVehicle(
            @RequestBody RentalVehicle vehicle) {

        return service.addVehicle(vehicle);
    }

    // GET ALL VEHICLES
    @GetMapping
    public List<RentalVehicle> getAllVehicles() {

        return service.getAllVehicles();
    }

    // GET VEHICLE BY ID
    @GetMapping("/{id}")
    public ResponseEntity<RentalVehicle> getVehicleById(
            @PathVariable Long id) {

        return service.getVehicleById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // UPDATE VEHICLE
    @PutMapping("/{id}")
    public ResponseEntity<RentalVehicle> updateVehicle(
            @PathVariable Long id,
            @RequestBody RentalVehicle vehicle) {

        return service.updateVehicle(id, vehicle)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // DELETE VEHICLE
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteVehicle(
            @PathVariable Long id) {

        if (service.deleteVehicle(id)) {
            return ResponseEntity.ok("Vehicle deleted successfully");
        }

        return ResponseEntity.notFound().build();
    }
}
