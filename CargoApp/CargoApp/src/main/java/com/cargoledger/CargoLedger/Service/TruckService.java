package com.cargoledger.CargoLedger.Service;

import com.cargoledger.CargoLedger.Entity.TruckEntity;
import com.cargoledger.CargoLedger.Repository.TruckRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TruckService {
    @Autowired
    TruckRepository truckRepo;
    public List<TruckEntity> getTrucks(){
        return truckRepo.findAll();
    }
    public void deleteTruck(int truckId){
        truckRepo.deleteById(truckId);
    }
    public TruckEntity updateTruck(TruckEntity truck, int truckId) {

        TruckEntity existingTruck = truckRepo.findById(truckId)
                .orElseThrow(() -> new RuntimeException("Truck Not Found"));

        if (truck.getRegNo() != null) {
            existingTruck.setRegNo(truck.getRegNo());
        }

        if (truck.getDetails() != null) {
            existingTruck.setDetails(truck.getDetails());
        }

        if (truck.getTruckType() != null) {
            existingTruck.setTruckType(truck.getTruckType());
        }
        existingTruck.setMaxWeight(truck.getMaxWeight());

        existingTruck.setAvailable(truck.isAvailable());

        return truckRepo.save(existingTruck);
    }
    public void addTruck(TruckEntity truck){
        truckRepo.save(truck);
    }
}
