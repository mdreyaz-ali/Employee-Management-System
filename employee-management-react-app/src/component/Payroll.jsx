
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import axiosInstance from "../services/axiosInstance";
import "./Payroll.css";

const Payroll = () => {

  const [employees, setEmployees] = useState([]);
  const [payrolls, setPayrolls] = useState([]);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    employeeId: "",
    month: "",
    year: new Date().getFullYear(),
    basicSalary: "",
    allowances: 0,
    deductions: 0
  });

  const netSalary =
    Number(formData.basicSalary || 0) +
    Number(formData.allowances || 0) -
    Number(formData.deductions || 0);

  useEffect(() => {
    fetchEmployees();
    fetchPayrolls();
  }, []);

  const fetchEmployees = async () => {
    try {
      const response = await axiosInstance.get("/all-employees", {
        withCredentials: true
      });
      setEmployees(response.data);
    } catch (error) {
      toast.error("Unable to load employees");
    }
  };

  const fetchPayrolls = async () => {
    try {
      const response = await axiosInstance.get("/all-payrolls", {
        withCredentials: true
      });
      setPayrolls(response.data);
    } catch (error) {
      toast.error("Unable to load payroll records");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });

    if (name === "employeeId") {
      const selectedEmployee = employees.find(
        emp => emp.id === Number(value)
      );

      setFormData(prev => ({
        ...prev,
        employeeId: value,
        basicSalary: selectedEmployee?.salary ?? ""
      }));
    }
  };

  const generatePayroll = async (e) => {
    e.preventDefault();

    if (!formData.employeeId || !formData.month ||
        !formData.basicSalary) {
      toast.error("Please fill all required fields");
      return;
    }

    if (netSalary < 0) {
      toast.error("Net salary cannot be negative");
      return;
    }

    const payrollData = {
      employee: {
        id: Number(formData.employeeId)
      },
      month: formData.month,
      year: Number(formData.year),
      basicSalary: Number(formData.basicSalary),
      allowances: Number(formData.allowances),
      deductions: Number(formData.deductions)
    };

    try {
      setLoading(true);

      await axiosInstance.post(
        "/generate-payroll",
        payrollData,
        { withCredentials: true }
      );

      toast.success("Payroll generated successfully!");

      setFormData({
        employeeId: "",
        month: "",
        year: new Date().getFullYear(),
        basicSalary: "",
        allowances: 0,
        deductions: 0
      });

      fetchPayrolls();

    } catch (error) {
      toast.error(
        error.response?.data || "Unable to generate payroll"
      );
    } finally {
      setLoading(false);
    }
  };
  const markAsPaid = async (id) => {
  try {
    await axiosInstance.put(
      `/mark-paid/${id}`,
      {},
      { withCredentials: true }
    );

    toast.success("Payroll marked as PAID successfully!");
    fetchPayrolls();

  } catch (error) {
    toast.error(
      error.response?.data || "Failed to update payment status"
    );
  }
};

  const deletePayroll = async (id) => {

    if (!window.confirm("Are you sure you want to delete this payroll?")) {
      return;
    }

    try {
      await axiosInstance.delete(`/delete-payroll/${id}`, {
        withCredentials: true
      });

      toast.success("Payroll deleted successfully");
      fetchPayrolls();

    } catch (error) {
      toast.error("Unable to delete payroll");
    }
  };

  return (
    <div className="payroll-page">

      <div className="payroll-header">
        <div>
          <h2>Payroll Management</h2>
          <p>Manage employee salaries and monthly payroll.</p>
        </div>
        <div className="payroll-header-icon">₹</div>
      </div>

      <div className="payroll-summary">
        <div className="payroll-summary-card">
          <span>Total Payroll Records</span>
          <h3>{payrolls.length}</h3>
        </div>

        <div className="payroll-summary-card">
          <span>Pending Payments</span>
          <h3>
            {payrolls.filter(
              p => p.paymentStatus === "PENDING"
            ).length}
          </h3>
        </div>

        <div className="payroll-summary-card">
          <span>Total Net Payroll</span>
          <h3>
            ₹{payrolls.reduce(
              (total, p) => total + Number(p.netSalary || 0), 0
            ).toLocaleString("en-IN")}
          </h3>
        </div>
      </div>

      <div className="payroll-form-card">
        <h4>Generate New Payroll</h4>
        <p className="payroll-muted">
          Enter employee salary details for the selected month.
        </p>

        <form onSubmit={generatePayroll}>

          <div className="payroll-form-grid">

            <div>
              <label>Employee *</label>
              <select
                name="employeeId"
                value={formData.employeeId}
                onChange={handleChange}
                required
              >
                <option value="">Select Employee</option>
                {employees.map(emp => (
                  <option key={emp.id} value={emp.id}>
                    {emp.name} (ID: {emp.id})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label>Payroll Month *</label>
              <select
                name="month"
                value={formData.month}
                onChange={handleChange}
                required
              >
                <option value="">Select Month</option>
                {[
                  "January", "February", "March", "April",
                  "May", "June", "July", "August",
                  "September", "October", "November", "December"
                ].map(month => (
                  <option key={month} value={month}>
                    {month}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label>Year *</label>
              <input
                type="number"
                name="year"
                min="2000"
                value={formData.year}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label>Basic Salary (₹) *</label>
              <input
                type="number"
                name="basicSalary"
                min="0"
                value={formData.basicSalary}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label>Allowances (₹)</label>
              <input
                type="number"
                name="allowances"
                min="0"
                value={formData.allowances}
                onChange={handleChange}
              />
            </div>

            <div>
              <label>Deductions (₹)</label>
              <input
                type="number"
                name="deductions"
                min="0"
                value={formData.deductions}
                onChange={handleChange}
              />
            </div>

          </div>

          <div className="net-salary-preview">
            <span>Calculated Net Salary</span>
            <h3>₹{netSalary.toLocaleString("en-IN")}</h3>
            <small>Basic Salary + Allowances - Deductions</small>
          </div>

          <button
            type="submit"
            className="generate-payroll-btn"
            disabled={loading}
          >
            {loading ? "Generating..." : "Generate Payroll"}
          </button>

        </form>
      </div>

      <div className="payroll-table-card">
        <h4>Payroll Records</h4>

        <div className="table-responsive">
          <table className="table payroll-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Month</th>
                <th>Basic Salary</th>
                <th>Allowances</th>
                <th>Deductions</th>
                <th>Net Salary</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {payrolls.length === 0 ? (
                <tr>
                  <td colSpan="8" className="text-center">
                    No payroll records found.
                  </td>
                </tr>
              ) : (
                payrolls.map(payroll => (
                  <tr key={payroll.id}>
                    <td>
                      {payroll.employee?.name || "Employee"}
                    </td>
                    <td>
                      {payroll.month} {payroll.year}
                    </td>
                    <td>₹{payroll.basicSalary?.toLocaleString("en-IN")}</td>
                    <td>₹{payroll.allowances?.toLocaleString("en-IN")}</td>
                    <td>₹{payroll.deductions?.toLocaleString("en-IN")}</td>
                    <td className="payroll-net-amount">
                      ₹{payroll.netSalary?.toLocaleString("en-IN")}
                    </td>
                    <td>
                      <div className="d-flex align-items-center gap-2">
  <span className={`payroll-status ${payroll.paymentStatus === "PAID" ? "paid" : "pending"}`}>
    {payroll.paymentStatus}
  </span>

  {payroll.paymentStatus === "PENDING" && (
    <button
      type="button"
      className="mark-paid-btn"
      onClick={() => markAsPaid(payroll.id)}
    >
      Mark as Paid
    </button>
  )}
</div>
                    </td>
                    <td>
                      <button
                        className="payroll-delete-btn"
                        onClick={() => deletePayroll(payroll.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

export default Payroll;
