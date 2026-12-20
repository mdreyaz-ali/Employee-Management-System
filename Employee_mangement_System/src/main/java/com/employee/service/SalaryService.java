
package com.employee.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.employee.entity.Salary;
import com.employee.repo.SalaryRepository;

@Service
public class SalaryService {

    @Autowired
    private SalaryRepository salaryRepository;

    public List<Salary> getAllSalaries() {
        return salaryRepository.findAll();
    }

    public List<Salary> getEmployeeSalaries(Integer employeeId) {
        return salaryRepository.findByEmployeeId(employeeId);
    }

    public List<Salary> getEmployeeSalariesByYear(
            Integer employeeId, int year) {

        return salaryRepository.findByEmployeeIdAndYear(employeeId, year);
    }

    public Salary saveSalary(Salary salary) {
        return salaryRepository.save(salary);
    }
}
