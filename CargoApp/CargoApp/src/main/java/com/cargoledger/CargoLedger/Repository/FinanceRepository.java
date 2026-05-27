package com.cargoledger.CargoLedger.Repository;

import com.cargoledger.CargoLedger.Entity.FinanceEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface FinanceRepository extends JpaRepository<FinanceEntity, Long> {
}
