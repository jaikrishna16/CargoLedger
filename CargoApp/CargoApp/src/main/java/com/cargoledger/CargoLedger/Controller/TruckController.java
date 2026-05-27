package com.cargoledger.CargoLedger.Controller;

import com.cargoledger.CargoLedger.Entity.TruckEntity;
import com.cargoledger.CargoLedger.Service.TruckService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("/api/trucks")
public class TruckController {

    @Autowired
    private TruckService truckService;

    @GetMapping
    @CrossOrigin(origins = "http://localhost:5173")
    public List<TruckEntity> getAllTrucks() {
        return truckService.getTrucks();
    }

    @CrossOrigin(origins = "http://localhost:5173")
    @PutMapping("/{truckId}")
    public TruckEntity updateTruck(
            @PathVariable int truckId,
            @RequestBody TruckEntity truck) {

        return truckService.updateTruck(truck, truckId);
    }

    @CrossOrigin(origins = "http://localhost:5173")
    @DeleteMapping("/{truckId}")
    public void deleteTruck(@PathVariable int truckId) {
        truckService.deleteTruck(truckId);
    }

    @CrossOrigin(origins = "http://localhost:5173")
    @PostMapping
    public void createTruck(@RequestBody TruckEntity truck) {
        truckService.addTruck(truck);
    }
}
