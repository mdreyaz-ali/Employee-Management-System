
import React, { useEffect, useState } from 'react';
import { Container, Table, Form, Button } from 'react-bootstrap';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';
import axiosInstance from '../services/axiosInstance';

const Attendance = () => {

  const [employees, setEmployees] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [attendanceDate, setAttendanceDate] = useState(
    new Date().toISOString().split('T')[0]
  );

  const [selectedStatus, setSelectedStatus] = useState({});

  const fetchEmployees = async () => {
    try {
      const response = await axiosInstance.get('/all-employees');
      setEmployees(response.data);
    } catch (error) {
      toast.error('Unable to load employees');
    }
  };

  const fetchAttendance = async () => {
    try {
      const response = await axiosInstance.get(
        `/attendance/date/${attendanceDate}`
      );
      setAttendance(response.data);
    } catch (error) {
      toast.error('Unable to load attendance');
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  useEffect(() => {
    fetchAttendance();
  }, [attendanceDate]);

  const markAttendance = async (employeeId) => {

    const status = selectedStatus[employeeId];

    if (!status) {
      toast.warning('Please select attendance status');
      return;
    }

    try {
      await axiosInstance.post('/add-attendance', {
        attendanceDate: attendanceDate,
        status: status,
        employee: {
          id: employeeId
        }
      });

      toast.success('Attendance marked successfully!');
      fetchAttendance();

    } catch (error) {
      toast.error(
        error.response?.data || 'Unable to mark attendance'
      );
    }
  };

  const presentCount = attendance.filter(
    item => item.status === 'PRESENT'
  ).length;

  const absentCount = attendance.filter(
    item => item.status === 'ABSENT'
  ).length;

  return (
    <Container className="attendance-container">

      <div className="attendance-heading">
        <div>
          <p className="dashboard-subtitle">EMPLOYEE MANAGEMENT</p>
          <h1>Attendance Management</h1>
          <p>Mark and monitor daily employee attendance.</p>
        </div>

        <Link to="/" className="back-btn">
          ← Dashboard
        </Link>
      </div>

      <div className="attendance-stats">

        <div className="attendance-stat-card">
          <span>Total Marked</span>
          <h2>{attendance.length}</h2>
        </div>

        <div className="attendance-stat-card present-stat">
          <span>Present</span>
          <h2>{presentCount}</h2>
        </div>

        <div className="attendance-stat-card absent-stat">
          <span>Absent</span>
          <h2>{absentCount}</h2>
        </div>

      </div>

      <div className="attendance-card">

        <div className="attendance-toolbar">
          <div>
            <h3>Daily Attendance</h3>
            <p>Select a date and mark employee attendance.</p>
          </div>

          <Form.Control
            type="date"
            value={attendanceDate}
            onChange={(e) => setAttendanceDate(e.target.value)}
            className="attendance-date"
          />
        </div>

        <div className="table-responsive">

          <Table hover className="attendance-table">

            <thead>
              <tr>
                <th>EMPLOYEE ID</th>
                <th>EMPLOYEE NAME</th>
                <th>DEPARTMENT</th>
                <th>STATUS</th>
                <th>ACTION</th>
              </tr>
            </thead>

            <tbody>

              {employees.map((emp) => {

                const existingRecord = attendance.find(
                  item => item.employee?.id === emp.id
                );

                return (
                  <tr key={emp.id}>

                    <td>#{emp.id}</td>

                    <td>{emp.name}</td>

                    <td>{emp.department}</td>

                    <td>
                      {existingRecord ? (
                        <span className={
                          existingRecord.status === 'PRESENT'
                            ? 'attendance-present'
                            : 'attendance-absent'
                        }>
                          {existingRecord.status}
                        </span>
                      ) : (
                        <Form.Select
                          size="sm"
                          value={selectedStatus[emp.id] || ''}
                          onChange={(e) =>
                            setSelectedStatus({
                              ...selectedStatus,
                              [emp.id]: e.target.value
                            })
                          }
                          className="attendance-select"
                        >
                          <option value="">Select Status</option>
                          <option value="PRESENT">Present</option>
                          <option value="ABSENT">Absent</option>
                        </Form.Select>
                      )}
                    </td>

                    <td>
                      {existingRecord ? (
                        <span className="marked-text">Marked ✓</span>
                      ) : (
                        <Button
                          size="sm"
                          className="mark-attendance-btn"
                          onClick={() => markAttendance(emp.id)}
                        >
                          Save
                        </Button>
                      )}
                    </td>

                  </tr>
                );
              })}

              {employees.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center">
                    No employees found.
                  </td>
                </tr>
              )}

            </tbody>

          </Table>

        </div>

      </div>

    </Container>
  );
};

export default Attendance;
