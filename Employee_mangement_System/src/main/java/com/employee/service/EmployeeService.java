package com.employee.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.employee.entity.Employee;
import com.employee.repo.EmployeeRepository;

@Service
public class EmployeeService {
 @Autowired
 private EmployeeRepository empRepo;
	    // to create an employee
	    public Employee addEmployee(Employee employee) {
	        return empRepo.save(employee);
	    }

	    // to read all the employees
	    public Optional<Employee> getEmpById(Integer id) {
	        return empRepo.findById(id);
	    }

	    public List<Employee> getAllEmployees() {
	        return empRepo.findByActiveTrue();
	    }

	    // to update employee
	    public Employee updateEmployee(Employee employee) {
	        Optional<Employee> empId = empRepo.findById(employee.getId());
	        Employee emp = empId.get();
	        emp.setName(employee.getName());
	        emp.setUsername(employee.getUsername());
	        emp.setDepartment(employee.getDepartment());
	        emp.setSalary(employee.getSalary());
	        return empRepo.save(emp);
	    }

	    public Boolean deleteEmpById(Integer id) {

	        Employee employee = empRepo.findById(id).orElse(null);

	        if (employee == null) {
	            return false;
	        }

	        employee.setActive(false);

	        empRepo.save(employee);

	        return true;
	    }
	    public Employee getEmpByUsername(String username) {
	        return empRepo.findByUsername(username);
	    }
	}

	

