
package com.employee.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.employee.entity.Employee;
import com.employee.entity.Payroll;
import com.employee.repo.EmployeeRepository;
import com.employee.service.PayrollService;

import jakarta.servlet.http.HttpSession;

@RestController
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
public class PayrollController {

    @Autowired
    private PayrollService payrollService;

    @Autowired
    private EmployeeRepository employeeRepository;

    // Generate payroll - ADMIN ONLY
    @PostMapping("/generate-payroll")
    public ResponseEntity<?> generatePayroll(
            @RequestBody Payroll payroll,
            HttpSession session) {

        if (!isAdmin(session)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body("Only Admin can generate payroll");
        }

        try {
            Payroll savedPayroll = payrollService.generatePayroll(payroll);
            return ResponseEntity.ok(savedPayroll);

        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    // View all payroll - ADMIN ONLY
    @GetMapping("/all-payrolls")
    public ResponseEntity<?> getAllPayrolls(HttpSession session) {

        if (!isAdmin(session)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body("Only Admin can view all payroll records");
        }

        return ResponseEntity.ok(payrollService.getAllPayrolls());
    }

    // Employee can view only their own payroll
    @GetMapping("/employee-payroll/{employeeId}")
    public ResponseEntity<?> getEmployeePayroll(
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
                    payrollService.getPayrollByEmployee(employeeId));
        }

        if ("EMPLOYEE".equalsIgnoreCase(role)) {

            Employee employee = employeeRepository.findByUsername(username);

            if (employee == null || !employee.getId().equals(employeeId)) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN)
                        .body("You can only view your own payroll");
            }

            return ResponseEntity.ok(
                    payrollService.getPayrollByEmployee(employeeId));
        }

        return ResponseEntity.status(HttpStatus.FORBIDDEN)
                .body("Access denied");
    }
    @PutMapping("/mark-paid/{id}")
    public ResponseEntity<?> markPayrollAsPaid(
            @PathVariable Long id,
            HttpSession session) {

        if (!isAdmin(session)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body("Admin access required");
        }

        try {
            Payroll payroll = payrollService.markPayrollAsPaid(id);
            return ResponseEntity.ok(payroll);

        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    // Delete payroll - ADMIN ONLY
    @DeleteMapping("/delete-payroll/{id}")
    public ResponseEntity<?> deletePayroll(
            @PathVariable Long id,
            HttpSession session) {

        if (!isAdmin(session)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body("Only Admin can delete payroll");
        }

        payrollService.deletePayroll(id);

        return ResponseEntity.ok("Payroll deleted successfully");
    }

    private boolean isAdmin(HttpSession session) {

        String role = (String) session.getAttribute("role");

        return "ADMIN".equalsIgnoreCase(role);
    }
}
