package com.cargoledger.CargoLedger.Controller;

import com.cargoledger.CargoLedger.Entity.FinanceEntity;
import com.cargoledger.CargoLedger.Service.FinanceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/finance")
@CrossOrigin(origins = "http://localhost:5173")
public class FinanceController {

    @Autowired
    private FinanceService financeService;

    @GetMapping
    public FinanceEntity getFinance() {
        return financeService.getFinance();
    }

    @PostMapping("/income")
    public void addIncome(@RequestBody double income) {
        financeService.addIncome(income);
    }

    @PostMapping("/expense")
    public void addExpense(@RequestBody double expense) {
        financeService.addExpense(expense);
    }
}