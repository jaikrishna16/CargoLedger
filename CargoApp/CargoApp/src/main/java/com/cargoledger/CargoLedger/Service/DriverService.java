package com.cargoledger.CargoLedger.Service;

import com.cargoledger.CargoLedger.Entity.DriverEntity;
import com.cargoledger.CargoLedger.Repository.DriverRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DriverService {
    @Autowired
    private DriverRepository driverRepo;
    public List<DriverEntity> getAllDrivers(){
        return driverRepo.findAll();
    }
    public DriverEntity getDriverByDriverId(int loadId){
        return driverRepo.findById(loadId).get();
    }
    public List<DriverEntity> getDriversByAvailability(){
        return driverRepo.findByIsAvailable(true);
    }
    public DriverEntity updateDriver(DriverEntity driver,int driverId){
        DriverEntity existingDriver = driverRepo.findById(driverId).orElseThrow(() -> new RuntimeException("Driver not found with id: " + driverId));
        existingDriver.setDriver_name(driver.getDriver_name());
        existingDriver.setDriver_details(driver.getDriver_details());
        existingDriver.setAvailable(driver.isAvailable());
        existingDriver.setDriver_phone(driver.getDriver_phone());
        existingDriver.setNo_loads(driver.getNo_loads());

        return driverRepo.save(existingDriver);
    }
    public void deleteDriver(int driverId){
        driverRepo.deleteById(driverId);
    }
    public double calculateWages(int driverId) {
        DriverEntity driver = driverRepo.findById(driverId)
                .orElseThrow(() -> new RuntimeException("Driver not found"));

        return driver.getNo_loads() * 500;
    }
    public void addDriver(DriverEntity driver){
        driverRepo.save(driver);
    }
}
