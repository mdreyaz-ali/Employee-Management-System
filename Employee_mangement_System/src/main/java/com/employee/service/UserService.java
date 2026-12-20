package com.employee.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import com.employee.entity.User;
import com.employee.repo.UserRepository;

@Service
public class UserService {


	    private final BCryptPasswordEncoder bCryptPasswordEncoder;
	    private final UserRepository userRepo;

	    @Autowired
	    public UserService(BCryptPasswordEncoder bCryptPasswordEncoder, UserRepository userRepo) {
	        this.userRepo = userRepo;
	        this.bCryptPasswordEncoder = bCryptPasswordEncoder;
	    }

	    // to read all the users
	    public List<User> getUsers() {
	        return userRepo.findAll();
	    }

	    // to read single user
	    public Optional<User> getUser(Integer id) {
	        return userRepo.findById(id);
	    }

	    public User addUser(User user) {

	        user.setRole("EMPLOYEE");

	        System.out.println("Password received during registration: "
	                + user.getPassword());

	        user.setPassword(bCryptPasswordEncoder.encode(user.getPassword()));

	        System.out.println("Encoded password: " + user.getPassword());

	        return userRepo.save(user);
	    }

	    // to update the user
	    public User updateUser(User user) {
	        return userRepo.save(user);
	    }

	    // to delete user
	    public void deleteUser(Integer id) {
	        userRepo.deleteById(id);
	    }
	 // for login to say user is present of not
	    public boolean authenticate(String username, String password) {
	        User user = userRepo.findByUsername(username);
	        System.out.println("Username : " + username);
	        System.out.println(user);

	        if (user == null) {
	            throw new UsernameNotFoundException("User not found");
	        }

	        boolean matched = bCryptPasswordEncoder.matches(password, user.getPassword());
	        System.out.println("Password matched : " + matched);

	        if (!matched) {
	            throw new BadCredentialsException("Wrongpassword");
	        }

	        return matched;
	    }
	    public User getUserByUsername(String username) {
	        return userRepo.findByUsername(username);
	    }
	}


