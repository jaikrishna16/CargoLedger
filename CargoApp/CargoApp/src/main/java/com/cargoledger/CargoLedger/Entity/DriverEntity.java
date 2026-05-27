package com.cargoledger.CargoLedger.Entity;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "driver")
public class DriverEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int driver_id;
    private String driver_name;
    private String driver_details;
    private boolean isAvailable;
    private String driver_phone;
    private int no_loads;
}