
package com.employee.service;

import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.employee.entity.Leave;
import com.employee.repo.LeaveRepository;

@Service
public class LeaveService {

    @Autowired
    private LeaveRepository leaveRepository;

    private final Map<String, Integer> allowances = Map.of(
            "CASUAL", 12,
            "SICK", 12,
            "EARNED", 15
    );

    public Leave applyLeave(Leave leave) {
        leave.setStatus("PENDING");
        return leaveRepository.save(leave);
    }

    public List<Leave> getAllLeaves() {
        return leaveRepository.findAll();
    }

    public List<Leave> getPendingLeaves() {
        return leaveRepository.findByStatus("PENDING");
    }

    public List<Leave> getEmployeeLeaves(Integer employeeId) {
        return leaveRepository.findByEmployeeId(employeeId);
    }

    // Calculate approved leave days within a particular year
    private int getUsedDays(Integer employeeId, String leaveType, int year) {

        int usedDays = 0;

        List<Leave> employeeLeaves =
                leaveRepository.findByEmployeeId(employeeId);

        LocalDate yearStart = LocalDate.of(year, 1, 1);
        LocalDate yearEnd = LocalDate.of(year, 12, 31);

        for (Leave leave : employeeLeaves) {

            if (!"APPROVED".equals(leave.getStatus())
                    || !leaveType.equals(leave.getLeaveType())) {
                continue;
            }

            LocalDate start = leave.getStartDate().isBefore(yearStart)
                    ? yearStart : leave.getStartDate();

            LocalDate end = leave.getEndDate().isAfter(yearEnd)
                    ? yearEnd : leave.getEndDate();

            if (!end.isBefore(start)) {
                usedDays += (int) (end.toEpochDay()
                        - start.toEpochDay() + 1);
            }
        }

        return usedDays;
    }

    // Get yearly leave balance
    public Map<String, Object> getLeaveBalance(Integer employeeId, int year) {

        Map<String, Object> balance = new HashMap<>();

        for (String type : allowances.keySet()) {

            int allowed = allowances.get(type);
            int used = getUsedDays(employeeId, type, year);
            int remaining = Math.max(0, allowed - used);

            balance.put(type + "_allowed", allowed);
            balance.put(type + "_used", used);
            balance.put(type + "_remaining", remaining);
        }

        return balance;
    }

    // Approve or reject leave
    public Leave updateLeaveStatus(Integer id, String status) {

        Leave leave = leaveRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Leave not found"));

        if (!"PENDING".equals(leave.getStatus())) {
            throw new IllegalArgumentException(
                    "This leave request has already been processed");
        }

        if (!"APPROVED".equals(status)
                && !"REJECTED".equals(status)) {
            throw new IllegalArgumentException("Invalid leave status");
        }

        if ("APPROVED".equals(status)) {

            Integer employeeId = leave.getEmployee().getId();

            int startYear = leave.getStartDate().getYear();
            int endYear = leave.getEndDate().getYear();

            for (int year = startYear; year <= endYear; year++) {

                int allowed = allowances.get(leave.getLeaveType());
                int used = getUsedDays(employeeId,
                        leave.getLeaveType(), year);

                LocalDate yearStart = LocalDate.of(year, 1, 1);
                LocalDate yearEnd = LocalDate.of(year, 12, 31);

                LocalDate start = leave.getStartDate().isBefore(yearStart)
                        ? yearStart : leave.getStartDate();

                LocalDate end = leave.getEndDate().isAfter(yearEnd)
                        ? yearEnd : leave.getEndDate();

                int requested = (int) (end.toEpochDay()
                        - start.toEpochDay() + 1);

                if (used + requested > allowed) {
                    throw new IllegalArgumentException(
                            "Insufficient " + leave.getLeaveType()
                            + " leave balance for year " + year);
                }
            }
        }

        leave.setStatus(status);
        return leaveRepository.save(leave);
    }
}
