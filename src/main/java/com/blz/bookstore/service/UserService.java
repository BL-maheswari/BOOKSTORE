package com.blz.bookstore.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.blz.bookstore.model.User;
import com.blz.bookstore.repository.UserRepository;

@Service
public class UserService {

	@Autowired
	UserRepository repository;

	public User register(User user) {

		return repository.save(user);
	}

	public User login(String email) {

		return repository.findByEmail(email).orElse(null);
	}

}
