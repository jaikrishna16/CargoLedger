package com.cargoledger.CargoLedger.Controller;

import com.cargoledger.CargoLedger.Entity.DriverEntity;
import com.cargoledger.CargoLedger.Service.DriverService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/drivers")
public class DriverController {

    @Autowired
    private DriverService driverService;

    @GetMapping
    @CrossOrigin(origins = "http://localhost:5173")
    public List<DriverEntity> getAllDrivers() {
        return driverService.getAllDrivers();
    }

    @GetMapping("/{driverId}")
    @CrossOrigin(origins = "http://localhost:5173")
    public DriverEntity getDriverById(@PathVariable int driverId) {
        return driverService.getDriverByDriverId(driverId);
    }

    @GetMapping("/available")
    @CrossOrigin(origins = "http://localhost:5173")
    public List<DriverEntity> getAvailableDrivers() {
        return driverService.getDriversByAvailability();
    }

    @PutMapping("/{driverId}")
    @CrossOrigin(origins = "http://localhost:5173")
    public DriverEntity updateDriver(
            @PathVariable int driverId,
            @RequestBody DriverEntity driver) {

        return driverService.updateDriver(driver, driverId);
    }

    @DeleteMapping("/{driverId}")
    @CrossOrigin(origins = "http://localhost:5173")
    public void deleteDriver(@PathVariable int driverId) {
        driverService.deleteDriver(driverId);
    }

    @GetMapping("/wages/{driverId}")
    @CrossOrigin(origins = "http://localhost:5173")
    public double calculateWages(@PathVariable int driverId) {
        return driverService.calculateWages(driverId);
    }

    @PostMapping("/adddriver")
    @CrossOrigin(origins = "http://localhost:5173")
    public void addDriver(@RequestBody DriverEntity driver) {
        driverService.addDriver(driver);
    }
}