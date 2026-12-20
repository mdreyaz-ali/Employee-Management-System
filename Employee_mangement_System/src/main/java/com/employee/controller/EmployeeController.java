package com.employee.controller;

import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import jakarta.servlet.http.HttpSession;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.employee.entity.Employee;
import com.employee.service.EmployeeService;

@RestController
public class EmployeeController {
@Autowired
private EmployeeService empService;

	    // to create a employee
	    @PostMapping("/add-employee")
	    public Employee addEmployee(@RequestBody Employee employee) {
	        return empService.addEmployee(employee);
	    }

	    // to read all employees
	    @GetMapping("/all-employees")
	    public List<Employee> getAllEmployees() {
	        return empService.getAllEmployees();
	    }

	    // to read single employee
	    @GetMapping("/single-emp/{id}")
	    public Optional<Employee> readSingleEmp(@PathVariable Integer id) {
	        return empService.getEmpById(id);
	    }

	    // to update an employee
	    @PutMapping("/update-employee")
	    public Employee updateEmployee(@RequestBody Employee employee) {
	        return empService.updateEmployee(employee);
	    }

	    // to delete an employee
	    @DeleteMapping("/delete-employee/{id}")
	    public Boolean deleteEmployee(@PathVariable Integer id) {
	        return empService.deleteEmpById(id);
	    }
	    @GetMapping("/my-employee")
	    public ResponseEntity<?> getMyEmployee(HttpSession session) {
	    	String role = (String) session.getAttribute("role");

	    	if (!"EMPLOYEE".equals(role)) {
	    	    return ResponseEntity.status(HttpStatus.FORBIDDEN)
	    	            .body("Access denied");
	    	}

	        String username = (String) session.getAttribute("user");

	        if (username == null) {
	            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
	                    .body("Please login first");
	        }

	        Employee employee = empService.getEmpByUsername(username);

	        if (employee == null) {
	            return ResponseEntity.status(HttpStatus.NOT_FOUND)
	                    .body("Employee record not found");
	        }

	        return ResponseEntity.ok(employee);
	    }
	}

