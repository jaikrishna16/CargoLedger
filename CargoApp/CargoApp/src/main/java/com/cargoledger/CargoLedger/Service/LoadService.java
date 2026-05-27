package com.cargoledger.CargoLedger.Service;

import com.cargoledger.CargoLedger.Entity.DriverEntity;
import com.cargoledger.CargoLedger.Entity.LoadEntity;
import com.cargoledger.CargoLedger.Entity.TruckEntity;
import com.cargoledger.CargoLedger.Repository.DriverRepository;
import com.cargoledger.CargoLedger.Repository.LoadRepository;
import com.cargoledger.CargoLedger.Repository.TruckRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class LoadService {

    @Autowired
    private LoadRepository loadRepo;

    @Autowired
    private DriverRepository driverRepo;

    @Autowired
    private TruckRepository truckRepo;

    @Autowired
    private FinanceService financeService;

    public void assignDriver(int loadId, int driverId) {

        LoadEntity load = loadRepo.findById(loadId)
                .orElseThrow(() -> new RuntimeException("Load not found"));

        if (load.getDriver() != null) {
            throw new RuntimeException("Driver already assigned");
        }

        DriverEntity driver = driverRepo.findById(driverId)
                .orElseThrow(() -> new RuntimeException("Driver not found"));

        if (!driver.isAvailable()) {
            throw new RuntimeException("Driver not available");
        }

        load.setDriver(driver);
        driver.setAvailable(false);

        loadRepo.save(load);
        driverRepo.save(driver);
    }

    public void assignTruck(int loadId, int truckId) {

        LoadEntity load = loadRepo.findById(loadId)
                .orElseThrow(() -> new RuntimeException("Load not found"));

        if (load.getTruck() != null) {
            throw new RuntimeException("Truck already assigned");
        }

        TruckEntity truck = truckRepo.findById(truckId)
                .orElseThrow(() -> new RuntimeException("Truck not found"));

        if (!truck.isAvailable()) {
            throw new RuntimeException("Truck not available");
        }

        load.setTruck(truck);
        truck.setAvailable(false);

        loadRepo.save(load);
        truckRepo.save(truck);
    }

    public void completeLoad(int loadId) {

        LoadEntity load = loadRepo.findById(loadId)
                .orElseThrow(() -> new RuntimeException("Load not found"));

        DriverEntity driver = load.getDriver();

        if (driver != null) {
            driver.setAvailable(true);
            driver.setNo_loads(driver.getNo_loads() + 1);
            driverRepo.save(driver);
        }

        TruckEntity truck = load.getTruck();
        if (truck != null) {
            truck.setAvailable(true);
            truckRepo.save(truck);
        }

        financeService.addIncome(load.getIncome());
    }

    public LoadEntity findByLoadId(int loadId) {
        return loadRepo.findByLoadId(loadId);
    }

    public LoadEntity addLoad(LoadEntity load) {
        return loadRepo.save(load);
    }

    public List<LoadEntity> findAll() {
        return loadRepo.findAll();
    }

    public void deleteLoad(int loadId) {
        loadRepo.deleteById(loadId);
    }

    public LoadEntity updateLoad(int loadId, LoadEntity load) {
        LoadEntity existingLoad = loadRepo.findById(loadId)
                .orElseThrow(() -> new RuntimeException("Load Not Found"));

        existingLoad.setLoad_date(load.getLoad_date());
        existingLoad.setLoad_type(load.getLoad_type());
        existingLoad.setStarting_point(load.getStarting_point());
        existingLoad.setDestination(load.getDestination());
        existingLoad.setApprox_weight(load.getApprox_weight());
        existingLoad.setIncome(load.getIncome());

        return loadRepo.save(existingLoad);
    }

    public List<LoadEntity> getAssignableLoads() {
        return loadRepo.findByDriverIsNullOrTruckIsNull();
    }
}