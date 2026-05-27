package com.cargoledger.CargoLedger.Controller;

import com.cargoledger.CargoLedger.Entity.LoadEntity;
import com.cargoledger.CargoLedger.Service.LoadService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/loads")
public class LoadController {

    @Autowired
    private LoadService loadService;

    @PostMapping
    public LoadEntity addLoad(@RequestBody LoadEntity load) {
        return loadService.addLoad(load);
    }

    @GetMapping
    public List<LoadEntity> getAllLoads() {
        return loadService.findAll();
    }

    @GetMapping("/{loadId}")
    public ResponseEntity<LoadEntity> getLoadById(@PathVariable int loadId) {
        LoadEntity load = loadService.findByLoadId(loadId);
        if (load == null) return ResponseEntity.notFound().build();
        return ResponseEntity.ok(load);
    }

    @PutMapping("/{loadId}")
    public LoadEntity updateLoad(@PathVariable int loadId, @RequestBody LoadEntity load) {
        return loadService.updateLoad(loadId, load);
    }

    @DeleteMapping("/{loadId}")
    public void deleteLoad(@PathVariable int loadId) {
        loadService.deleteLoad(loadId);
    }

    @PutMapping("/{loadId}/assign-driver/{driverId}")
    public void assignDriver(@PathVariable int loadId, @PathVariable int driverId) {
        loadService.assignDriver(loadId, driverId);
    }

    @PutMapping("/{loadId}/assign-truck/{truckId}")
    public void assignTruck(@PathVariable int loadId, @PathVariable int truckId) {
        loadService.assignTruck(loadId, truckId);
    }

    @PutMapping("/{loadId}/complete")
    public void completeLoad(@PathVariable int loadId) {
        loadService.completeLoad(loadId);
    }


    @GetMapping("/assignable")
    public List<LoadEntity> getAssignableLoads() {
        return loadService.getAssignableLoads();
    }
}