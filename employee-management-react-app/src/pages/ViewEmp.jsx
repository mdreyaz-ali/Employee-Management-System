
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Row, Col } from "react-bootstrap";
import { toast } from "react-toastify";
import axiosInstance from "../services/axiosInstance";
import "./ViewEmp.css";

const ViewEmp = () => {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  const fetchEmp = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get("/all-employees");
      setEmployees(response.data || []);
    } catch (error) {
      toast.error("Unable to load employees");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmp();
  }, []);

  const editPage = (id) => navigate(`/updateEmp/${id}`);

  const deleteEmployee = async (id) => {
  if (!window.confirm("Are you sure you want to delete this employee?")) {
    return;
  }

  try {
    const response = await axiosInstance.delete(`/delete-employee/${id}`);

    if (response.data === true) {
      toast.success("Employee deleted successfully!");
      await fetchEmp();
    } else {
      toast.error("Employee could not be deleted.");
    }

  } catch (error) {
    toast.error(
      error.response?.data?.message || "Unable to delete employee"
    );
    console.error("Delete Error:", error);
  }
};


  const filteredEmployees = employees.filter((emp) =>
    `${emp.name || ""} ${emp.department || ""} ${emp.id || ""}`
      .toLowerCase()
      .includes(search.toLowerCase().trim())
  );

  const totalEmployees = employees.length;

  const totalDepartments = new Set(
    employees.map(emp => emp.department).filter(Boolean)
  ).size;

  const totalSalary = employees.reduce(
    (total, emp) => total + Number(emp.salary || 0),
    0
  );

  const formatCurrency = (amount) =>
    Number(amount || 0).toLocaleString("en-IN");

  return (
    <Container fluid className="employee-dashboard">

      <div className="dashboard-heading">
        <div>
          <span className="dashboard-subtitle">WORKFORCE OVERVIEW</span>
          <h1>Employee Directory</h1>
          <p className="dashboard-description">
            Manage your employees and monitor your workforce.
          </p>
        </div>

        <button
          className="add-employee-btn"
          onClick={() => navigate("/addEmp")}
        >
          <span>+</span> Add Employee
        </button>
      </div>

      <div className="employee-overview-title">
        <h2>Workforce Statistics</h2>
        <p>A quick overview of your organization</p>
      </div>

      <Row className="stats-row">
        <Col lg={4} md={6} className="mb-3">
          <div className="stats-card employees-card">
            <div>
              <p>Total Employees</p>
              <h2>{totalEmployees}</h2>
              <span>Registered employees</span>
            </div>
            <div className="stats-icon">👥</div>
          </div>
        </Col>

        <Col lg={4} md={6} className="mb-3">
          <div className="stats-card departments-card">
            <div>
              <p>Total Departments</p>
              <h2>{totalDepartments}</h2>
              <span>Active departments</span>
            </div>
            <div className="stats-icon">🏢</div>
          </div>
        </Col>

        <Col lg={4} md={6} className="mb-3">
          <div className="stats-card salary-card">
            <div>
              <p>Total Salary</p>
              <h2>₹{formatCurrency(totalSalary)}</h2>
              <span>Combined employee salary</span>
            </div>
            <div className="stats-icon">₹</div>
          </div>
        </Col>
      </Row>

      <div className="employee-section">

        <div className="employee-section-header">
          <div>
            <span className="directory-eyebrow">TEAM MANAGEMENT</span>
            <h3>Employee Directory</h3>
            <p>View, search and manage all registered employees.</p>
          </div>

          <div className="employee-search">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search by name, ID or department..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {search && (
              <button
                type="button"
                className="clear-search"
                onClick={() => setSearch("")}
                title="Clear search"
              >
                ×
              </button>
            )}
          </div>
        </div>

        <div className="table-responsive">
          <table className="table employee-table">
            <thead>
              <tr>
                <th>EMPLOYEE ID</th>
                <th>EMPLOYEE NAME</th>
                <th>DEPARTMENT</th>
                <th>SALARY</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="5" className="empty-table">
                    Loading employees...
                  </td>
                </tr>
              ) : filteredEmployees.length > 0 ? (
                filteredEmployees.map((emp) => (
                  <tr key={emp.id}>
                    <td>
                      <span className="employee-id">#{emp.id}</span>
                    </td>

                    <td>
                      <div className="employee-name">
                        <div className="employee-avatar">
                          {emp.name?.charAt(0).toUpperCase() || "E"}
                        </div>
                        <span>{emp.name || "Unknown"}</span>
                      </div>
                    </td>

                    <td>
                      <span className="department-badge">
                        {emp.department || "Not assigned"}
                      </span>
                    </td>

                    <td className="salary-value">
                      ₹{formatCurrency(emp.salary)}
                    </td>

                    <td>
                      <div className="employee-actions">
                        <button
                          className="edit-btn"
                          onClick={() => editPage(emp.id)}
                        >
                          ✎ Edit
                        </button>

                        <button
                          className="delete-btn"
                          onClick={() => deleteEmployee(emp.id)}
                        >
                          ✕ Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="empty-table">
                    {search
                      ? "No matching employees found."
                      : "No employees registered yet."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="employee-table-footer">
          <span>
            Showing <strong>{filteredEmployees.length}</strong> of{" "}
            <strong>{totalEmployees}</strong> employees
          </span>

          <button
            className="refresh-btn"
            onClick={fetchEmp}
            disabled={loading}
          >
            ↻ Refresh
          </button>
        </div>
      </div>

    </Container>
  );
};

export default ViewEmp;
