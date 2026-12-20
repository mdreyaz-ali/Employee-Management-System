
package com.employee.repo;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.employee.entity.Salary;

@Repository
public interface SalaryRepository extends JpaRepository<Salary, Long> {

    List<Salary> findByEmployeeId(Integer employeeId);

    List<Salary> findByEmployeeIdAndYear(Integer employeeId, int year);

    List<Salary> findByEmployeeIdAndMonthAndYear(
            Integer employeeId, String month, int year);
}
