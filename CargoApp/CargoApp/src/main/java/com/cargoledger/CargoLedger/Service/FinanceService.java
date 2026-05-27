package com.cargoledger.CargoLedger.Service;

import com.cargoledger.CargoLedger.Entity.FinanceEntity;
import com.cargoledger.CargoLedger.Repository.FinanceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class FinanceService {

    @Autowired
    private FinanceRepository financeRepository;

    private FinanceEntity getOrCreate() {
        return financeRepository.findById(1L).orElseGet(() -> {
            FinanceEntity f = new FinanceEntity();
            f.setTotalIncome(0);
            f.setTotalExpense(0);
            f.setProfit(0);
            return financeRepository.save(f);
        });
    }

    public FinanceEntity getFinance() {
        return getOrCreate();
    }

    public void addIncome(double income) {
        FinanceEntity finance = getOrCreate();

        finance.setTotalIncome(finance.getTotalIncome() + income);
        finance.setProfit(finance.getTotalIncome() - finance.getTotalExpense());

        financeRepository.save(finance);
    }

    public void addExpense(double expense) {
        FinanceEntity finance = getOrCreate();

        finance.setTotalExpense(finance.getTotalExpense() + expense);
        finance.setProfit(finance.getTotalIncome() - finance.getTotalExpense());

        financeRepository.save(finance);
    }
}