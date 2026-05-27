package com.cargoledger.CargoLedger.Repository;

import com.cargoledger.CargoLedger.Entity.DriverEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface DriverRepository extends JpaRepository<DriverEntity, Integer> {
    List<DriverEntity> findByIsAvailable(boolean isAvailable);
}
