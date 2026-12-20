
import React, { useEffect, useState } from "react";
import "./AdminDashboard.css";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from "recharts";

const API = "http://localhost:8080";

const StatIcon = ({ children, type }) => (
  <div className={`admin-stat-icon ${type}`}>
    <span>{children}</span>
  </div>
);

function AdminDashboard() {
  const [totalEmployees, setTotalEmployees] = useState(0);
  const [totalSalary, setTotalSalary] = useState(0);
  const [totalDepartments, setTotalDepartments] = useState(0);
  const [presentCount, setPresentCount] = useState(0);
  const [absentCount, setAbsentCount] = useState(0);
  const [attendanceDate, setAttendanceDate] = useState("");
  const [attendanceChartData, setAttendanceChartData] = useState([]);
  const [pendingLeaves, setPendingLeaves] = useState(0);
  const [approvedLeaves, setApprovedLeaves] = useState(0);
  const [rejectedLeaves, setRejectedLeaves] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const options = { credentials: "include" };

        const [employeeResponse, attendanceResponse, leaveResponse] =
          await Promise.all([
            fetch(`${API}/all-employees`, options),
            fetch(`${API}/all-attendance`, options),
            fetch(`${API}/all-leaves`, options)
          ]);

        if (employeeResponse.ok) {
          const data = await employeeResponse.json();
          setTotalEmployees(data.length);

          setTotalSalary(
            data.reduce(
              (total, employee) =>
                total + Number(employee.salary || 0),
              0
            )
          );

          setTotalDepartments(
            new Set(
              data.map(employee => employee.department).filter(Boolean)
            ).size
          );
        }

        if (attendanceResponse.ok) {
          const data = await attendanceResponse.json();

          const groupedAttendance = {};

          data.forEach(record => {
            const date = record.attendanceDate;

            if (!groupedAttendance[date]) {
              groupedAttendance[date] = {
                date,
                present: 0,
                absent: 0
              };
            }

            if (record.status === "PRESENT") {
              groupedAttendance[date].present++;
            } else if (record.status === "ABSENT") {
              groupedAttendance[date].absent++;
            }
          });

          const sortedData = Object.values(groupedAttendance).sort(
            (a, b) => a.date.localeCompare(b.date)
          );

          setAttendanceChartData(sortedData);

          if (sortedData.length > 0) {
            const latest = sortedData[sortedData.length - 1];

            setAttendanceDate(latest.date);
            setPresentCount(latest.present);
            setAbsentCount(latest.absent);
          }
        }

        if (leaveResponse.ok) {
          const data = await leaveResponse.json();

          setPendingLeaves(
            data.filter(leave => leave.status === "PENDING").length
          );

          setApprovedLeaves(
            data.filter(leave => leave.status === "APPROVED").length
          );

          setRejectedLeaves(
            data.filter(leave => leave.status === "REJECTED").length
          );
        }
      } catch (error) {
        console.error("Dashboard API Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const formattedSalary = totalSalary.toLocaleString("en-IN");

  const stats = [
    {
      title: "Total Employees",
      value: totalEmployees,
      description: "Organization workforce",
      icon: "👥",
      type: "employees"
    },
    {
      title: "Total Salary",
      value: `₹${formattedSalary}`,
      description: "Combined monthly salary",
      icon: "₹",
      type: "salary"
    },
    {
      title: "Total Departments",
      value: totalDepartments,
      description: "Active departments",
      icon: "🏢",
      type: "departments"
    },
    {
      title: "Present Today",
      value: presentCount,
      description: "Employees present",
      icon: "✓",
      type: "present"
    },
    {
      title: "Absent Today",
      value: absentCount,
      description: "Employees absent",
      icon: "✕",
      type: "absent"
    },
    {
      title: "Pending Leaves",
      value: pendingLeaves,
      description: "Awaiting approval",
      icon: "📋",
      type: "pending"
    },
    {
      title: "Approved Leaves",
      value: approvedLeaves,
      description: "Approved requests",
      icon: "✓",
      type: "approved"
    },
    {
      title: "Rejected Leaves",
      value: rejectedLeaves,
      description: "Rejected requests",
      icon: "✕",
      type: "rejected"
    }
  ];

  return (
    <div className="admin-dashboard">

      <div className="dashboard-header">
        <div>
          <span className="dashboard-eyebrow">OVERVIEW</span>
          <h1>Admin Dashboard</h1>
          <p>Welcome back! Here's your organization overview.</p>
        </div>

        <div className="admin-date">
          <span>Today's Date</span>
          <h3>{new Date().toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
          })}</h3>
        </div>
      </div>

      <div className="dashboard-section-heading">
        <div>
          <h2>Workforce Overview</h2>
          <p>Key statistics about your organization</p>
        </div>
        {loading && <span className="dashboard-loading">Updating...</span>}
      </div>

      <div className="dashboard-stats">
        {stats.map((item) => (
          <div className="stat-card" key={item.title}>
            <div className="stat-card-top">
              <p>{item.title}</p>
              <StatIcon type={item.type}>{item.icon}</StatIcon>
            </div>

            <h2>{loading ? "—" : item.value}</h2>
            <span>{item.description}</span>
          </div>
        ))}
      </div>

      <div className="dashboard-content">

        <div className="dashboard-panel attendance-panel">
          <div className="panel-heading">
            <div>
              <h2>Attendance Overview</h2>
              <p>Present and absent employee records</p>
            </div>
            <span className="panel-icon">📊</span>
          </div>

          <div className="chart-container">
            {attendanceChartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={attendanceChartData}
                  margin={{ top: 15, right: 10, left: -15, bottom: 5 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#edf1f7"
                  />
                  <XAxis
                    dataKey="date"
                    tick={{ fill: "#8490a5", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    allowDecimals={false}
                    tick={{ fill: "#8490a5", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip />
                  <Legend />
                  <Bar
                    dataKey="present"
                    name="Present"
                    fill="#16a36a"
                    radius={[5, 5, 0, 0]}
                  />
                  <Bar
                    dataKey="absent"
                    name="Absent"
                    fill="#ef5361"
                    radius={[5, 5, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="chart-empty">
                <span>📊</span>
                <h3>No attendance records</h3>
                <p>Attendance data will appear here.</p>
              </div>
            )}
          </div>

          <div className="attendance-summary">
            <span>
              Latest attendance date: <strong>{attendanceDate || "No records"}</strong>
            </span>
          </div>
        </div>

        <div className="dashboard-panel activity-panel">
          <div className="panel-heading">
            <div>
              <h2>Management Summary</h2>
              <p>Current module overview</p>
            </div>
            <span className="panel-icon">⚡</span>
          </div>

          <div className="activity-item">
            <span className="activity-symbol green">✓</span>
            <div>
              <h4>Employee Management</h4>
              <p>{totalEmployees} registered employees</p>
            </div>
          </div>

          <div className="activity-item">
            <span className="activity-symbol blue">📅</span>
            <div>
              <h4>Attendance Management</h4>
              <p>{presentCount} present · {absentCount} absent</p>
            </div>
          </div>

          <div className="activity-item">
            <span className="activity-symbol orange">⌛</span>
            <div>
              <h4>Pending Leave Requests</h4>
              <p>{pendingLeaves} requests waiting for review</p>
            </div>
          </div>

          <div className="activity-item">
            <span className="activity-symbol purple">✓</span>
            <div>
              <h4>Leave Decisions</h4>
              <p>{approvedLeaves} approved · {rejectedLeaves} rejected</p>
            </div>
          </div>

          <div className="summary-footer">
            <span>Organization departments</span>
            <strong>{totalDepartments}</strong>
          </div>
        </div>

      </div>
    </div>
  );
}

export default AdminDashboard;
