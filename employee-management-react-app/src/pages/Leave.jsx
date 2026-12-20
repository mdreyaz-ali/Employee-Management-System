
import React, { useEffect, useState } from "react";
import "./Leave.css";

const API = "http://localhost:8080";

function Leave() {
  const [form, setForm] = useState({
    employeeId: "",
    leaveType: "CASUAL",
    startDate: "",
    endDate: "",
    reason: ""
  });

  const [leaves, setLeaves] = useState([]);
  const [balance, setBalance] = useState(null);
const [balanceLoading, setBalanceLoading] = useState(false);
const [historyEmployeeId, setHistoryEmployeeId] = useState("");
const [employeeHistory, setEmployeeHistory] = useState([]);
const [historyLoading, setHistoryLoading] = useState(false);
const leaveDays =
  form.startDate && form.endDate &&
  new Date(form.endDate) >= new Date(form.startDate)
    ? Math.floor(
        (new Date(form.endDate + "T00:00:00") -
         new Date(form.startDate + "T00:00:00")) / 86400000
      ) + 1
    : 0;
  const [filter, setFilter] = useState("ALL");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const fetchLeaves = async () => {
    try {
      const response = await fetch(`${API}/all-leaves`, {
  credentials: "include"
});
      if (!response.ok) throw new Error("Unable to load leave requests");

      const data = await response.json();
      setLeaves(data);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const fetchBalance = async (employeeId) => {
  if (!employeeId || Number(employeeId) <= 0) {
    setBalance(null);
    return;
  }

  setBalanceLoading(true);

  try {
   const response = await fetch(
  `${API}/leave-balance/${employeeId}`,
  {
    credentials: "include"
  }
);

    if (!response.ok) {
      throw new Error("Unable to fetch leave balance");
    }

    const data = await response.json();
    setBalance(data);
  } catch (error) {
    setBalance(null);
    setError(error.message);
  } finally {
    setBalanceLoading(false);
  }
};
const fetchEmployeeHistory = async () => {
  if (!historyEmployeeId) {
    setError("Please enter Employee ID.");
    return;
  }

  setHistoryLoading(true);
  setError("");

  try {
  const response = await fetch(
  `${API}/employee-leaves/${historyEmployeeId}`,
  {
    credentials: "include"
  }
);

    if (!response.ok) {
      throw new Error("Unable to fetch employee leave history.");
    }

    const data = await response.json();
    setEmployeeHistory(data);
  } catch (error) {
    setError(error.message);
  } finally {
    setHistoryLoading(false);
  }
};

  const applyLeave = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (new Date(form.endDate) < new Date(form.startDate)) {
      setError("End date cannot be before start date.");
      return;
    }
    const availableBalance = balance?.[form.leaveType + "_remaining"];

if (availableBalance === undefined || availableBalance === null) {
  setError("Please enter a valid Employee ID and load leave balance.");
  return;
}

if (leaveDays > availableBalance) {
  setError(
    `Insufficient ${form.leaveType} leave balance. Available: ${availableBalance} days.`
  );
  return;
}

    setLoading(true);

    try {
      const response = await fetch(`${API}/apply-leave`, {
  method: "POST",
  credentials: "include",
  headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          leaveType: form.leaveType,
          startDate: form.startDate,
          endDate: form.endDate,
          reason: form.reason,
          employee: { id: Number(form.employeeId) }
        })
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          typeof data === "string" ? data : "Unable to submit leave application."
        );
      }

      setMessage("Leave application submitted successfully!");
      setForm({
        employeeId: "",
        leaveType: "CASUAL",
        startDate: "",
        endDate: "",
        reason: ""
      });

      await fetchLeaves();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    const confirmed = window.confirm(`Are you sure you want to ${status.toLowerCase()} this leave?`);
    if (!confirmed) return;

    setError("");
    setMessage("");

    try {
    const response = await fetch(
  `${API}/update-leave-status/${id}?status=${status}`,
  {
    method: "PUT",
    credentials: "include"
  }
);

      if (!response.ok) {
        const text = await response.text();
        throw new Error(text || "Unable to update leave status.");
      }

      setMessage(`Leave ${status.toLowerCase()} successfully.`);
      await fetchLeaves();
    } catch (err) {
      setError(err.message);
    }
  };

  const filteredLeaves =
    filter === "ALL"
      ? leaves
      : leaves.filter((leave) => leave.status === filter);

  const counts = {
    total: leaves.length,
    pending: leaves.filter((l) => l.status === "PENDING").length,
    approved: leaves.filter((l) => l.status === "APPROVED").length,
    rejected: leaves.filter((l) => l.status === "REJECTED").length
  };

  const statusStyle = (status) => {
    if (status === "APPROVED") return "success";
    if (status === "REJECTED") return "danger";
    return "warning";
  };

  return (
    <div className="container-fluid leave-page">
      <div className="leave-header">
  <div>
    <h2>Leave Management</h2>
    <p>Apply for leave and manage employee leave requests.</p>
  </div>
</div>

      {message && (
        <div className="alert alert-success alert-dismissible">
          {message}
          <button className="btn-close" onClick={() => setMessage("")}></button>
        </div>
      )}

      {error && (
        <div className="alert alert-danger alert-dismissible">
          {error}
          <button className="btn-close" onClick={() => setError("")}></button>
        </div>
      )}

      {/* Statistics */}
      <div className="row g-3 mb-4">
        {[
          { title: "Total Requests", value: counts.total, color: "#315efb" },
          { title: "Pending", value: counts.pending, color: "#e6a000" },
          { title: "Approved", value: counts.approved, color: "#159b65" },
          { title: "Rejected", value: counts.rejected, color: "#dc3545" }
        ].map((item) => (
          <div className="col-6 col-lg-3" key={item.title}>
            <div className="leave-card leave-stat-card">
              <div className="card-body">
               <p className="leave-stat-label mb-2">{item.title}</p>
              <h3 className="leave-stat-value mb-0" style={{ color: item.color }}>
                  {item.value}
                </h3>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="row g-4">
        {/* Apply Leave Form */}
        <div className="leave-card">
            <div className="card-body p-4">
             <h5 className="fw-bold mb-1">Apply for Leave</h5>
              <p className="text-secondary small mb-4">
                Fill in the details below.
              </p>

              <form onSubmit={applyLeave}>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Employee ID</label>
                  <input
                    type="number"
                    name="employeeId"
                    className="form-control"
                    placeholder="Enter employee ID"
                    value={form.employeeId}
                    onChange={(e) => {
  handleChange(e);
  fetchBalance(e.target.value);
}}
                    min="1"
                    required
                  />
                </div>
                {/* Employee Leave Balance */}
{form.employeeId && (
  <div className="mb-4 p-3 rounded-3" style={{ background: "#f1f5ff" }}>
    <h6 className="fw-bold mb-3">Employee Leave Balance</h6>

    {balanceLoading ? (
      <p className="text-secondary small mb-0">Loading balance...</p>
    ) : balance ? (
      <div className="row g-2">
        {[
          { name: "Casual", key: "CASUAL", color: "#315efb" },
          { name: "Sick", key: "SICK", color: "#159b65" },
          { name: "Earned", key: "EARNED", color: "#9b59b6" }
        ].map((item) => (
          <div className="col-4" key={item.key}>
            <div className="bg-white rounded-3 p-2 text-center">
              <small className="text-secondary">{item.name}</small>
              <h5 className="fw-bold mb-0" style={{ color: item.color }}>
                {balance[item.key + "_remaining"]}
              </h5>
              <small className="text-secondary">Remaining</small>
            </div>
          </div>
        ))}
      </div>
    ) : (
      <p className="text-danger small mb-0">
        Balance unavailable. Check Employee ID.
      </p>
    )}
  </div>
)}

                <div className="mb-3">
                  <label className="form-label fw-semibold">Leave Type</label>
                  <select
                    name="leaveType"
                    className="form-select"
                    value={form.leaveType}
                    onChange={handleChange}
                    required
                  >
                    <option value="CASUAL">Casual Leave</option>
                    <option value="SICK">Sick Leave</option>
                    <option value="EARNED">Earned Leave</option>
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Start Date</label>
                  <input
                    type="date"
                    name="startDate"
                    className="form-control"
                    value={form.startDate}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">End Date</label>
                  <input
                    type="date"
                    name="endDate"
                    className="form-control"
                    value={form.endDate}
                    onChange={handleChange}
                    min={form.startDate || undefined}
                    required
                  />
                </div>
                {leaveDays > 0 && (
  <div className="alert alert-primary py-2 mb-3">
    <strong>Total Leave Days: {leaveDays} days</strong>
  </div>
)}

                <div className="mb-4">
                  <label className="form-label fw-semibold">Reason</label>
                  <textarea
                    name="reason"
                    className="form-control"
                    rows="3"
                    placeholder="Enter reason for leave..."
                    value={form.reason}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="leave-primary-btn w-100"
                  disabled={loading}
                >
                  {loading ? "Submitting..." : "Submit Application"}
                </button>
              </form>
            </div>
          </div>
        </div>
{/* Leave Requests */}
<div className="col-lg-8">
  <div className="leave-card">
    <div className="card-body p-4">

      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <h5 className="leave-section-title mb-1">
            Leave Requests
          </h5>
          <p className="text-secondary small mb-0">
            Review and manage submitted applications.
          </p>
        </div>

        <button
          className="btn btn-outline-primary btn-sm"
          onClick={fetchLeaves}
        >
          ↻ Refresh
        </button>
      </div>

      <div className="d-flex flex-wrap gap-2 mb-3">
        {["ALL", "PENDING", "APPROVED", "REJECTED"].map((status) => (
          <button
            key={status}
            className={`btn btn-sm ${
              filter === status
                ? "btn-primary"
                : "btn-outline-secondary"
            }`}
            onClick={() => setFilter(status)}
          >
            {status === "ALL" ? "All" : status}
          </button>
        ))}
      </div>

      <div className="table-responsive">
        <table className="table table-hover align-middle">
          <thead className="table-light">
            <tr>
              <th>ID</th>
              <th>Employee</th>
              <th>Leave Details</th>
              <th>Dates</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredLeaves.map((leave) => (
              <tr key={leave.id}>
                <td>#{leave.id}</td>
                <td>
                  <strong>
                    {leave.employee?.name ||
                      `Employee #${leave.employee?.id || "-"}`}
                  </strong>
                </td>
                <td>
                  <div className="fw-semibold">{leave.leaveType}</div>
                  <small className="text-secondary">
                    {leave.reason}
                  </small>
                </td>
                <td>
                  <small>
                    {leave.startDate}
                    <br />
                    to {leave.endDate}
                  </small>
                </td>
                <td>
                  <span
                    className={`badge text-bg-${statusStyle(leave.status)}`}
                  >
                    {leave.status}
                  </span>
                </td>
                <td>
                  {leave.status === "PENDING" ? (
                    <div className="d-flex gap-1">
                      <button
                        className="btn btn-success btn-sm"
                        onClick={() =>
                          updateStatus(leave.id, "APPROVED")
                        }
                        title="Approve"
                      >
                        ✓
                      </button>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() =>
                          updateStatus(leave.id, "REJECTED")
                        }
                        title="Reject"
                      >
                        ✕
                      </button>
                    </div>
                  ) : (
                    <span className="text-secondary small">
                      Completed
                    </span>
                  )}
                </td>
              </tr>
            ))}

            {filteredLeaves.length === 0 && (
              <tr>
                <td
                  colSpan="6"
                  className="text-center text-secondary py-5"
                >
                  No leave requests found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <p className="text-secondary small mb-0">
        Showing {filteredLeaves.length} of {leaves.length} requests.
      </p>

    </div>
  </div>
</div>
      {/* Employee Leave History */}
<div className="leave-card mt-4">
  <div className="card-body p-4">
    <h5 className="leave-section-title mb-2">
  Employee Leave History
</h5>

    <p className="text-secondary small">
      Search leave applications for a particular employee.
    </p>

    <div className="row g-2 mb-4">
      <div className="col-md-8">
        <input
          type="number"
          className="form-control"
          placeholder="Enter Employee ID"
          value={historyEmployeeId}
          onChange={(e) => setHistoryEmployeeId(e.target.value)}
          min="1"
        />
      </div>

      <div className="col-md-4">
        <button
         className="leave-primary-btn w-100"
          onClick={fetchEmployeeHistory}
          disabled={historyLoading}
        >
          {historyLoading ? "Searching..." : "View History"}
        </button>
      </div>
    </div>

    <div className="table-responsive">
      <table className="table table-hover align-middle">
        <thead className="table-light">
          <tr>
            <th>ID</th>
            <th>Leave Type</th>
            <th>Start Date</th>
            <th>End Date</th>
            <th>Reason</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {employeeHistory.map((leave) => (
            <tr key={leave.id}>
              <td>#{leave.id}</td>
              <td>{leave.leaveType}</td>
              <td>{leave.startDate}</td>
              <td>{leave.endDate}</td>
              <td>{leave.reason}</td>
              <td>
                <span
                  className={`badge text-bg-${
                    leave.status === "APPROVED"
                      ? "success"
                      : leave.status === "REJECTED"
                      ? "danger"
                      : "warning"
                  }`}
                >
                  {leave.status}
                </span>
              </td>
            </tr>
          ))}

          {employeeHistory.length === 0 && (
            <tr>
              <td colSpan="6" className="text-center text-secondary py-4">
                No history found. Search an employee ID.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  </div>
</div>
    </div>
  );
}

export default Leave;
