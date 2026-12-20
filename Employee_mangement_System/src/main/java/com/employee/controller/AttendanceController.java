
package com.employee.controller;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.employee.entity.Attendance;
import com.employee.entity.Employee;
import com.employee.repo.EmployeeRepository;
import com.employee.service.AttendanceService;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class AttendanceController {

    @Autowired
    private AttendanceService attendanceService;

    @Autowired
    private EmployeeRepository employeeRepository;

    // Mark employee attendance
    @PostMapping("/add-attendance")
    public ResponseEntity<?> addAttendance(@RequestBody Attendance attendance) {

        if (attendance.getEmployee() == null ||
            attendance.getEmployee().getId() == null) {
            return ResponseEntity.badRequest().body("Employee ID is required");
        }

        if (attendance.getAttendanceDate() == null ||
            attendance.getStatus() == null ||
            !(attendance.getStatus().equalsIgnoreCase("PRESENT") ||
              attendance.getStatus().equalsIgnoreCase("ABSENT"))) {
            return ResponseEntity.badRequest().body("Valid date and status are required");
        }

        Employee employee = employeeRepository
                .findById(attendance.getEmployee().getId())
                .orElse(null);

        if (employee == null) {
            return ResponseEntity.badRequest().body("Employee not found");
        }

        attendance.setEmployee(employee);

        return ResponseEntity.ok(attendanceService.saveAttendance(attendance));
    }

    // Get all attendance records
    @GetMapping("/all-attendance")
    public List<Attendance> getAllAttendance() {
        return attendanceService.getAllAttendance();
    }

    // Get attendance by date
    @GetMapping("/attendance/date/{date}")
    public List<Attendance> getAttendanceByDate(@PathVariable String date) {
        return attendanceService.getAttendanceByDate(LocalDate.parse(date));
    }
}
