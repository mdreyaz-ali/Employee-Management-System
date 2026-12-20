
package com.employee.service;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.employee.entity.Payroll;
import com.employee.repo.PayrollRepository;

@Service
public class PayrollService {

    @Autowired
    private PayrollRepository payrollRepository;

    public Payroll generatePayroll(Payroll payroll) {

        if (payroll.getEmployee() == null ||
            payroll.getEmployee().getId() == null) {
            throw new RuntimeException("Employee ID is required");
        }

        if (payroll.getBasicSalary() < 0 ||
            payroll.getAllowances() < 0 ||
            payroll.getDeductions() < 0) {
            throw new RuntimeException("Salary amounts cannot be negative");
        }

        Integer employeeId = payroll.getEmployee().getId();

        boolean exists = payrollRepository
                .existsByEmployeeIdAndMonthAndYear(
                        employeeId,
                        payroll.getMonth(),
                        payroll.getYear()
                );

        if (exists) {
            throw new RuntimeException(
                    "Payroll already exists for this employee and month");
        }

        double netSalary = payroll.getBasicSalary()
                + payroll.getAllowances()
                - payroll.getDeductions();

        payroll.setNetSalary(netSalary);
        payroll.setPaymentStatus("PENDING");
        payroll.setGeneratedDate(LocalDate.now());

        return payrollRepository.save(payroll);
    }

    public List<Payroll> getAllPayrolls() {
        return payrollRepository.findAll();
    }

    public List<Payroll> getPayrollByEmployee(Integer employeeId) {
        return payrollRepository.findByEmployeeId(employeeId);
    }

    public void deletePayroll(Long id) {
        payrollRepository.deleteById(id);
    }
    public Payroll markPayrollAsPaid(Long id) {

        Payroll payroll = payrollRepository.findById(id)
                .orElseThrow(() ->
                    new RuntimeException("Payroll record not found"));

        payroll.setPaymentStatus("PAID");

        return payrollRepository.save(payroll);
    }
}
