
package com.employee.controller;

import java.util.List;
import jakarta.servlet.http.HttpSession;
import com.employee.entity.Employee;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.employee.entity.Leave;
import com.employee.repo.EmployeeRepository;
import com.employee.service.LeaveService;
import java.time.Year;
import java.util.Map;

@RestController
@CrossOrigin(
	    origins = "http://localhost:5173",
	    allowCredentials = "true"
	)
public class LeaveController {

    @Autowired
    private LeaveService leaveService;

    @Autowired
    private EmployeeRepository employeeRepository;

    @PostMapping("/apply-leave")
    public ResponseEntity<?> applyLeave(
            @RequestBody Leave leave,
            HttpSession session) {

        String username = (String) session.getAttribute("user");
        String role = (String) session.getAttribute("role");
        System.out.println("SESSION ROLE: " + role);
        System.out.println("SESSION USER: " + session.getAttribute("user"));

        if ("EMPLOYEE".equals(role)) {

            Employee employee = employeeRepository.findByUsername(username);

            if (employee == null) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body("Employee record not found");
            }

            leave.setEmployee(employee);

        } else if (!"ADMIN".equals(role)) {

            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("Please login first");
        }

        // Keep your existing validation and remaining code below.

        if (leave.getEmployee() == null ||
            leave.getEmployee().getId() == null) {
            return ResponseEntity.badRequest()
                    .body("Employee ID is required");
        }

        if (leave.getStartDate() == null ||
            leave.getEndDate() == null ||
            leave.getEndDate().isBefore(leave.getStartDate())) {
            return ResponseEntity.badRequest()
                    .body("Please provide valid leave dates");
        }

        if (leave.getReason() == null ||
            leave.getReason().isBlank()) {
            return ResponseEntity.badRequest()
                    .body("Leave reason is required");
        }

        if (!List.of("CASUAL", "SICK", "EARNED")
                .contains(leave.getLeaveType())) {
            return ResponseEntity.badRequest()
                    .body("Invalid leave type");
        }

        if ("ADMIN".equals(role)) {

            Integer employeeId = leave.getEmployee().getId();

            var employeeOptional = employeeRepository.findById(employeeId);

            if (employeeOptional.isEmpty()) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body("Employee not found");
            }

            leave.setEmployee(employeeOptional.get());
        }

        return ResponseEntity.ok(leaveService.applyLeave(leave));
    }

    @GetMapping("/all-leaves")
    public ResponseEntity<?> getAllLeaves(HttpSession session) {

        String role = (String) session.getAttribute("role");

        if (!"ADMIN".equals(role)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body("Only Admin can view all leave requests");
        }

        return ResponseEntity.ok(leaveService.getAllLeaves());
    }

    @GetMapping("/pending-leaves")
    public ResponseEntity<?> getPendingLeaves(HttpSession session) {

        String role = (String) session.getAttribute("role");

        if (!"ADMIN".equals(role)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body("Only Admin can view pending leave requests");
        }

        return ResponseEntity.ok(leaveService.getPendingLeaves());
    }
    @GetMapping("/employee-leaves/{employeeId}")
    public ResponseEntity<?> getEmployeeLeaves(
            @PathVariable Integer employeeId,
            HttpSession session) {

        String username = (String) session.getAttribute("user");
        String role = (String) session.getAttribute("role");

        if ("ADMIN".equals(role)) {
            return ResponseEntity.ok(
                    leaveService.getEmployeeLeaves(employeeId));
        }

        if ("EMPLOYEE".equals(role) && username != null) {

            Employee employee =
                    employeeRepository.findByUsername(username);

            if (employee == null ||
                    !employee.getId().equals(employeeId)) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN)
                        .body("You can only view your own leave history");
            }

            return ResponseEntity.ok(
                    leaveService.getEmployeeLeaves(employeeId));
        }

        return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                .body("Please login first");
    }
    @GetMapping("/leave-balance/{employeeId}")
    public ResponseEntity<?> getLeaveBalance(
            @PathVariable Integer employeeId,
            @RequestParam(required = false) Integer year,
            HttpSession session) {

        String username = (String) session.getAttribute("user");
        String role = (String) session.getAttribute("role");

        if ("ADMIN".equals(role)) {
            int selectedYear = (year != null) ? year : Year.now().getValue();
            return ResponseEntity.ok(
                    leaveService.getLeaveBalance(employeeId, selectedYear));
        }

        if ("EMPLOYEE".equals(role) && username != null) {
            Employee employee = employeeRepository.findByUsername(username);

            if (employee == null || !employee.getId().equals(employeeId)) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN)
                        .body("You can only view your own leave balance");
            }

            int selectedYear = (year != null) ? year : Year.now().getValue();
            return ResponseEntity.ok(
                    leaveService.getLeaveBalance(employeeId, selectedYear));
        }

        return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                .body("Please login first");
    }

    // Approve or reject leave
    @PutMapping("/update-leave-status/{id}")
    public ResponseEntity<?> updateLeaveStatus(
            @PathVariable Integer id,
            @RequestParam String status,
            HttpSession session) {

        String role = (String) session.getAttribute("role");

        if (!"ADMIN".equals(role)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body("Only Admin can approve or reject leaves");
        }

        if (!List.of("APPROVED", "REJECTED").contains(status)) {
            return ResponseEntity.badRequest()
                    .body("Status must be APPROVED or REJECTED");
        }

        try {
            return ResponseEntity.ok(
                    leaveService.updateLeaveStatus(id, status));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(e.getMessage());
        }
    }
}

