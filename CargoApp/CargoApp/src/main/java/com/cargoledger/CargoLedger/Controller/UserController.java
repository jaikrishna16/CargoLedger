package com.cargoledger.CargoLedger.Controller;


import com.cargoledger.CargoLedger.Entity.UserEntity;
import com.cargoledger.CargoLedger.Repository.UserRepository;
import com.cargoledger.CargoLedger.Service.TruckService;
import com.cargoledger.CargoLedger.Service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {
    @Autowired
    private UserService userService;

    @PostMapping("/createUser")
    public void createUser(@RequestBody UserEntity user) {
        userService.addUser(user);
    }

    @PostMapping("/login")
    public String login(@RequestBody UserEntity user) {
        return userService.login(user);
    }
}
