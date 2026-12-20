
package com.employee.repo;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.employee.entity.Payroll;

public interface PayrollRepository extends JpaRepository<Payroll, Long> {

    List<Payroll> findByEmployeeId(Integer employeeId);

    List<Payroll> findByMonthAndYear(String month, int year);

    boolean existsByEmployeeIdAndMonthAndYear(
            Integer employeeId, String month, int year);
}
