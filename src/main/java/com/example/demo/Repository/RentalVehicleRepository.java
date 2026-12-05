
package com.example.demo.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.demo.Model.RentalVehicle;

public interface RentalVehicleRepository
        extends JpaRepository<RentalVehicle, Long> {

}
