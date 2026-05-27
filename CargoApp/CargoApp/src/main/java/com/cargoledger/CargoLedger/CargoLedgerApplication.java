package com.cargoledger.CargoLedger;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class CargoLedgerApplication {
    public static void main(String[] args){
        SpringApplication.run(CargoLedgerApplication.class, args);
        System.out.print("Success");
    }
}
