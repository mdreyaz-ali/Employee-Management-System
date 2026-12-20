
package com.employee.controller;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.employee.entity.Employee;
import com.employee.entity.Salary;
import com.employee.repo.EmployeeRepository;
import com.employee.service.SalaryService;

import jakarta.servlet.http.HttpSession;

@RestController
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
public class SalaryController {

    @Autowired
    private SalaryService salaryService;

    @Autowired
    private EmployeeRepository employeeRepository;

    // Generate Salary - ADMIN ONLY
    @PostMapping("/generate-salary")
    public ResponseEntity<?> generateSalary(
            @RequestBody Salary salary,
            HttpSession session) {

        if (!isAdmin(session)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body("Only Admin can generate salary");
        }

        try {
            if (salary.getEmployee() == null ||
                    salary.getEmployee().getId() == null) {
                return ResponseEntity.badRequest()
                        .body("Employee ID is required");
            }

            Employee employee = employeeRepository
                    .findById(salary.getEmployee().getId())
                    .orElse(null);

            if (employee == null) {
                return ResponseEntity.badRequest()
                        .body("Employee not found");
            }

            if (salary.getBasicSalary() == null ||
                    salary.getBasicSalary().compareTo(BigDecimal.ZERO) <= 0) {
                return ResponseEntity.badRequest()
                        .body("Enter a valid basic salary");
            }

            if (salary.getMonth() == null ||
                    salary.getMonth().trim().isEmpty() ||
                    salary.getYear() <= 0) {
                return ResponseEntity.badRequest()
                        .body("Month and year are required");
            }

            BigDecimal allowances = salary.getAllowances() == null
                    ? BigDecimal.ZERO : salary.getAllowances();

            BigDecimal deductions = salary.getDeductions() == null
                    ? BigDecimal.ZERO : salary.getDeductions();

            if (allowances.compareTo(BigDecimal.ZERO) < 0 ||
                    deductions.compareTo(BigDecimal.ZERO) < 0) {
                return ResponseEntity.badRequest()
                        .body("Allowances and deductions cannot be negative");
            }

            BigDecimal netSalary = salary.getBasicSalary()
                    .add(allowances)
                    .subtract(deductions);

            if (netSalary.compareTo(BigDecimal.ZERO) < 0) {
                return ResponseEntity.badRequest()
                        .body("Net salary cannot be negative");
            }

            salary.setEmployee(employee);
            salary.setAllowances(allowances);
            salary.setDeductions(deductions);
            salary.setNetSalary(netSalary);
            salary.setStatus("PENDING");
            salary.setPaidDate(null);

            Salary savedSalary = salaryService.saveSalary(salary);

            return ResponseEntity.ok(savedSalary);

        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    // View All Salaries - ADMIN ONLY
    @GetMapping("/all-salaries")
    public ResponseEntity<?> getAllSalaries(HttpSession session) {

        if (!isAdmin(session)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body("Only Admin can view all salaries");
        }

        return ResponseEntity.ok(salaryService.getAllSalaries());
    }

    // Employee can view only their own salary
    @GetMapping("/employee-salary/{employeeId}")
    public ResponseEntity<?> getEmployeeSalary(
            @PathVariable Integer employeeId,
            HttpSession session) {

        String username = (String) session.getAttribute("user");
        String role = (String) session.getAttribute("role");

        if (username == null || role == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("Please login first");
        }

        if ("ADMIN".equalsIgnoreCase(role)) {
            return ResponseEntity.ok(
                    salaryService.getEmployeeSalaries(employeeId));
        }

        if ("EMPLOYEE".equalsIgnoreCase(role)) {

            Employee employee =
                    employeeRepository.findByUsername(username);

            if (employee == null ||
                    !employee.getId().equals(employeeId)) {

                return ResponseEntity.status(HttpStatus.FORBIDDEN)
                        .body("You can only view your own salary");
            }

            return ResponseEntity.ok(
                    salaryService.getEmployeeSalaries(employeeId));
        }

        return ResponseEntity.status(HttpStatus.FORBIDDEN)
                .body("Access denied");
    }

 // Employee - View Own Salary
 @GetMapping("/my-salary/me")
 public ResponseEntity<?> getMySalary(HttpSession session) {

     String username = (String) session.getAttribute("user");
     String role = (String) session.getAttribute("role");

     if (username == null || role == null) {
         return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                 .body("Please login first");
     }

     if (!"ADMIN".equalsIgnoreCase(role)
             && !"EMPLOYEE".equalsIgnoreCase(role)) {
         return ResponseEntity.status(HttpStatus.FORBIDDEN)
                 .body("Access denied");
     }

     Employee employee = employeeRepository.findByUsername(username);

     if (employee == null) {
         return ResponseEntity.status(HttpStatus.NOT_FOUND)
                 .body("Employee record not found");
     }

     return ResponseEntity.ok(
             salaryService.getEmployeeSalaries(employee.getId()));
 }


    // Admin check
    private boolean isAdmin(HttpSession session) {

        String role = (String) session.getAttribute("role");

        return "ADMIN".equalsIgnoreCase(role);
    }
}
