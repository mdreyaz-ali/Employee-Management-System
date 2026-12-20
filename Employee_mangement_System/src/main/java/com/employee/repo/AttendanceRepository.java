
package com.employee.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import com.employee.entity.Attendance;

public interface AttendanceRepository extends JpaRepository<Attendance, Integer> {

}
