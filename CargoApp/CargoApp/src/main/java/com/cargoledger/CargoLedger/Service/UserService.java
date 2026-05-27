package com.cargoledger.CargoLedger.Service;

import com.cargoledger.CargoLedger.Entity.UserEntity;
import com.cargoledger.CargoLedger.Repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class UserService {
    @Autowired
    private UserRepository userRepository;

    public void addUser(UserEntity user) {
        userRepository.save(user);
    }

    public String login(UserEntity curr) {
        UserEntity user = userRepository.findByEmail(curr.getEmail()).orElse(null);
        if(user == null){
            return "User not found";
        }

        if(!user.getPassword().equals(curr.getPassword())){
            return "Wrong password";
        }

        if(!user.getUserType().equalsIgnoreCase(curr.getUserType())){
            return "Invalid user type";
        }

        return "Login Success";
    }
}
