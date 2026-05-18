package com.blz.bookstore.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.blz.bookstore.model.User;
import com.blz.bookstore.service.UserService;

@RestController
@RequestMapping("/users")
@CrossOrigin("*")
public class UserController {
	
	 @Autowired
	 UserService service;
	 
	 
	// REGISTER
	    @PostMapping("/register")
	    public User register(
	            @RequestBody User user){

	        return service.register(user);
	    }

	    // LOGIN
	    @PostMapping("/login")
	    public String login(
	            @RequestBody User loginData){

	        User user =
	            service.login(loginData.getEmail());

	        if(user != null &&
	           user.getPassword()
	           .equals(loginData.getPassword())){

	            return "Login Success";
	        }

	        return "Invalid Credentials";
	    }


}
