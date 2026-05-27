package com.cargoledger.CargoLedger.Repository;

import com.cargoledger.CargoLedger.Entity.LoadEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;


public interface LoadRepository extends JpaRepository<LoadEntity, Integer> {
    LoadEntity findByLoadId(int loadId);
    List<LoadEntity> findByDriverIsNullOrTruckIsNull();
}
