
import React, { useEffect, useState } from 'react';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { Container, Row, Col, Card } from 'react-bootstrap';
import {
  PieChart, Pie, Cell, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer
} from 'recharts';
import axiosInstance from '../services/axiosInstance';

const Analytics = () => {

  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMonth, setSelectedMonth] = useState(
  new Date().toISOString().slice(0, 7)
);

  useEffect(() => {
    axiosInstance.get('/all-attendance')
      .then(response => {
        setAttendance(response.data);
      })
      .catch(error => {
        console.error('Error fetching attendance:', error);
      })
      .finally(() => setLoading(false));
  }, []);

  const presentCount = attendance.filter(
    item => item.status === 'PRESENT'
  ).length;

  const absentCount = attendance.filter(
    item => item.status === 'ABSENT'
  ).length;

  const pieData = [
    { name: 'Present', value: presentCount },
    { name: 'Absent', value: absentCount }
  ];

  const dailyData = Object.values(
    attendance.reduce((result, item) => {
      const date = item.attendanceDate;

      if (!result[date]) {
        result[date] = { date, present: 0, absent: 0 };
      }

      if (item.status === 'PRESENT') {
        result[date].present++;
      } else if (item.status === 'ABSENT') {
        result[date].absent++;
      }

      return result;
    }, {})
  ).sort((a, b) => a.date.localeCompare(b.date));

  const COLORS = ['#16a34a', '#dc2626'];
  const monthlyAttendance = attendance.filter(item =>
  item.attendanceDate?.startsWith(selectedMonth)
);

const monthlyPresent = monthlyAttendance.filter(
  item => item.status === 'PRESENT'
).length;

const monthlyAbsent = monthlyAttendance.filter(
  item => item.status === 'ABSENT'
).length;
const monthlyTotal = monthlyPresent + monthlyAbsent;

const attendancePercentage = monthlyTotal > 0
  ? ((monthlyPresent / monthlyTotal) * 100).toFixed(1)
  : 0;

const monthlyData = [
  { name: 'Present', value: monthlyPresent },
  { name: 'Absent', value: monthlyAbsent }
];

const employeePerformance = Object.values(
  monthlyAttendance.reduce((result, item) => {
    const id = item.employee?.id;

    if (!id) return result;

    if (!result[id]) {
      result[id] = {
        id,
        name: item.employee?.name || `Employee ${id}`,
        present: 0,
        absent: 0
      };
    }

    if (item.status === 'PRESENT') {
      result[id].present++;
    } else if (item.status === 'ABSENT') {
      result[id].absent++;
    }

    return result;
  }, {})
).map(employee => ({
  ...employee,
  total: employee.present + employee.absent,
  percentage: (
    employee.present /
    (employee.present + employee.absent) * 100
  ).toFixed(1)
}));
   
const downloadExcel = () => {
  if (employeePerformance.length === 0) {
    alert('No attendance records available for this month!');
    return;
  }

  const reportData = employeePerformance.map(employee => ({
    'Employee ID': employee.id,
    'Employee Name': employee.name,
    'Present Days': employee.present,
    'Absent Days': employee.absent,
    'Total Records': employee.total,
    'Attendance Percentage': employee.percentage + '%'
  }));

  const worksheet = XLSX.utils.json_to_sheet(reportData);

  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(
    workbook,
    worksheet,
    'Attendance Report'
  );

  XLSX.writeFile(
    workbook,
    `Attendance_Report_${selectedMonth}.xlsx`
  );
};


const downloadPDF = () => {
  if (employeePerformance.length === 0) {
    alert('No attendance records available for this month!');
    return;
  }

  const doc = new jsPDF();

  doc.setFontSize(20);
  doc.setTextColor(30, 58, 138);
  doc.text('EmployeeHub', 14, 20);

  doc.setFontSize(14);
  doc.setTextColor(0, 0, 0);
  doc.text('Monthly Attendance Report', 14, 32);

  doc.setFontSize(11);
  doc.text(`Report Month: ${selectedMonth}`, 14, 42);
  doc.text(`Total Present: ${monthlyPresent}`, 14, 50);
  doc.text(`Total Absent: ${monthlyAbsent}`, 14, 58);
  doc.text(`Attendance Percentage: ${attendancePercentage}%`, 14, 66);

  autoTable(doc, {
    startY: 76,
    head: [[
      'ID',
      'Employee Name',
      'Present',
      'Absent',
      'Total',
      'Attendance %'
    ]],
    body: employeePerformance.map(employee => [
      employee.id,
      employee.name,
      employee.present,
      employee.absent,
      employee.total,
      employee.percentage + '%'
    ]),
    theme: 'grid',
    headStyles: {
      fillColor: [30, 58, 138]
    },
    styles: {
      fontSize: 9,
      cellPadding: 3
    }
  });

  doc.save(`EmployeeHub_Attendance_${selectedMonth}.pdf`);
};




  if (loading) {
    return <h4 className="text-center mt-5">Loading Analytics...</h4>;
  }

  return (
    <Container className="dashboard-container">

      <div className="dashboard-heading">
       <div>
  <h2>Attendance Analytics</h2>
  <p>Employee attendance overview and reports</p>

  <div className="mt-3">
    <label className="fw-bold me-2">Select Month:</label>
    <input
      type="month"
      value={selectedMonth}
      onChange={(e) => setSelectedMonth(e.target.value)}
      className="form-control"
      style={{ maxWidth: '220px' }}
    />
  </div>
</div>
      </div>

      <Row className="g-4 mb-4">

        <Col md={4}>
          <Card className="stats-card">
            <Card.Body>
              <h6>Total Attendance Records</h6>
              <h2>{attendance.length}</h2>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="stats-card">
            <Card.Body>
              <h6>Total Present</h6>
              <h2>{presentCount}</h2>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="stats-card">
            <Card.Body>
              <h6>Total Absent</h6>
              <h2>{absentCount}</h2>
            </Card.Body>
          </Card>
        </Col>

      </Row>
      <Row className="g-4 mb-4">
  <Col md={4}>
    <Card className="stats-card">
      <Card.Body>
        <h6>Monthly Attendance Percentage</h6>
        <h2>{attendancePercentage}%</h2>
        <p className="text-muted mb-0">
          Based on marked attendance records
        </p>
      </Card.Body>
    </Card>
  </Col>
</Row>

<Row className="mb-4">
  <Col lg={12}>
    <Card className="employee-section">
      <Card.Body>
        <h5>Monthly Attendance Report</h5>
        <p className="text-muted">
          Attendance summary for {selectedMonth}
        </p>

        {monthlyAttendance.length === 0 ? (
          <p>No attendance records for this month.</p>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Legend />
              <Bar dataKey="value" name="Attendance Records">
                <Cell fill="#16a34a" />
                <Cell fill="#dc2626" />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
      </Card.Body>
    </Card>
  </Col>
</Row>

      
<Row className="mb-4">
  <Col lg={12}>
    <Card className="employee-section">
      <Card.Body>
        <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
  <h5 className="mb-0">Employee-wise Attendance Performance</h5>

  <button
    className="btn btn-success"
    onClick={downloadExcel}
  >
    Download Excel
  </button>
  <button
  className="btn btn-danger"
  onClick={downloadPDF}
>
  Download PDF
</button>
</div>
        <p className="text-muted">
          Monthly performance of each employee
        </p>

        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead>
              <tr>
                <th>Employee ID</th>
                <th>Employee Name</th>
                <th>Present</th>
                <th>Absent</th>
                <th>Total</th>
                <th>Attendance %</th>
              </tr>
            </thead>

            <tbody>
              {employeePerformance.map(employee => (
                <tr key={employee.id}>
                  <td>{employee.id}</td>
                  <td>{employee.name}</td>
                  <td className="text-success fw-bold">
                    {employee.present}
                  </td>
                  <td className="text-danger fw-bold">
                    {employee.absent}
                  </td>
                  <td>{employee.total}</td>
                  <td>
                    <strong>{employee.percentage}%</strong>
                  </td>
                </tr>
              ))}

              {employeePerformance.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center">
                    No employee attendance records for this month.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </Card.Body>
    </Card>
  </Col>
</Row>

      <Row className="g-4">

        <Col lg={5}>
          <Card className="employee-section h-100">
            <Card.Body>
              <h5>Present vs Absent</h5>

              {attendance.length === 0 ? (
                <p>No attendance records available.</p>
              ) : (
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      label
                    >
                      {pieData.map((entry, index) => (
                        <Cell
                          key={entry.name}
                          fill={COLORS[index]}
                        />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              )}

            </Card.Body>
          </Card>
        </Col>

        <Col lg={7}>
          <Card className="employee-section h-100">
            <Card.Body>
              <h5>Daily Attendance Report</h5>

              {dailyData.length === 0 ? (
                <p>No attendance records available.</p>
              ) : (
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={dailyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis allowDecimals={false} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="present" name="Present" fill="#16a34a" />
                    <Bar dataKey="absent" name="Absent" fill="#dc2626" />
                  </BarChart>
                </ResponsiveContainer>
              )}

            </Card.Body>
          </Card>
        </Col>

      </Row>

    </Container>
  );
};

export default Analytics;
