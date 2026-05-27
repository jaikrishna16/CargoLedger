package com.cargoledger.CargoLedger.Entity;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "truck")
public class TruckEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String regNo;

    private String details;

    @Column(name = "is_available")
    private boolean available;

    private String truckType;

    private int maxWeight;
}