package com.cargoledger.CargoLedger.Entity;

import jakarta.persistence.*;
import lombok.Data;

import java.util.Date;
import java.util.List;

@Data
@Entity
@Table(name = "loads")
public class LoadEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int loadId;
    private Date load_date;
    private String load_type;
    private String starting_point;
    private String destination;
    private String approx_weight;
    private double income;
    @ManyToOne
    @JoinColumn(name = "driver_id")
    private DriverEntity driver;

    @ManyToOne
    @JoinColumn(name = "truck_id")
    private TruckEntity truck;

}
