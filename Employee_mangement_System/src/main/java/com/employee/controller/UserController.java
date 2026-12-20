package com.employee.controller;
import java.util.List;
import java.util.Optional;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.employee.entity.LoginRequest;
import com.employee.entity.User;
import com.employee.service.UserService;

import jakarta.servlet.http.HttpSession;
@RestController
public class UserController {
        private UserService userService;

	    @Autowired
	    public UserController(UserService userService) {
	        this.userService = userService;
	    }

	    // To read all the users
	    @GetMapping("/users")
	    public List<User> getUsers() {
	        return userService.getUsers();
	    }

	    // To read single user
	    @GetMapping("/user/{id}")
	    public Optional<User> getUser(@PathVariable Integer id) {
	        return userService.getUser(id);
	    }

	    // To update user
	    @PutMapping("/update-user/{id}")
	    public User updateUser(
	            @RequestBody User user,
	            @PathVariable Integer id) {

	        return userService.updateUser(user);
	    }

	    // Delete user
	    @DeleteMapping("/delete/{id}")
	    public void deleteUser(@PathVariable Integer id) {
	        userService.deleteUser(id);
	    }

	    // To register user
	    @PostMapping("/register")
	    public ResponseEntity<User> newUser(@RequestBody User user) {

	        User newUser = userService.addUser(user);

	        return ResponseEntity
	                .status(HttpStatus.CREATED)
	                .body(newUser);
	    }

	    // To login user
	    @PostMapping("/login")
	    public ResponseEntity<?> login(
	            @RequestBody LoginRequest loginRequest,
	            HttpSession session) {

	        try {
	            boolean authenticated = userService.authenticate(
	                    loginRequest.getUsername(),
	                    loginRequest.getPassword()
	            );

	            if (authenticated) {
	            	User user = userService.getUserByUsername(loginRequest.getUsername());

	            	session.setAttribute("user", user.getUsername());
	            	session.setAttribute("role", user.getRole());

	            	return ResponseEntity.ok(
	            		    Map.of(
	            		        "message", "Login successful",
	            		        "username", user.getUsername(),
	            		        "role", user.getRole()
	            		    )
	            		);

	               
	            }

	            return ResponseEntity
	                    .status(HttpStatus.UNAUTHORIZED)
	                    .body("Invalid credentials");

	        } catch (Exception e) {

	            return ResponseEntity
	                    .status(HttpStatus.UNAUTHORIZED)
	                    .body(e.getMessage());
	        }
	    }
	}


