package com.cargoledger.CargoLedger.Repository;

import com.cargoledger.CargoLedger.Entity.TruckEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TruckRepository extends JpaRepository<TruckEntity, Integer>
{
}
