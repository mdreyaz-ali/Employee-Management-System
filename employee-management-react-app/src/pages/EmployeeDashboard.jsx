
import React, { useEffect, useState } from "react";
import axiosInstance from "../services/axiosInstance";

function EmployeeDashboard() {

    const [employee, setEmployee] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        axiosInstance.get("/my-employee")
            .then((response) => {
                setEmployee(response.data);
            })
            .catch((error) => {
                console.log(error);
                setError("Unable to load employee details.");
            });
    }, []);

    if (error) {
        return <h3>{error}</h3>;
    }

    if (!employee) {
        return <h3>Loading employee details...</h3>;
    }

    return (
        <div className="container mt-4">
            <h2>Employee Dashboard</h2>
            <hr />

            <h4>Welcome, {employee.name}!</h4>

            <div className="card p-4 mt-3">
                <p><strong>Employee ID:</strong> {employee.id}</p>
                <p><strong>Name:</strong> {employee.name}</p>
                <p><strong>Username:</strong> {employee.username}</p>
                <p><strong>Department:</strong> {employee.department}</p>
                <p><strong>Monthly Salary:</strong> ₹{employee.salary}</p>
            </div>
        </div>
    );
}

export default EmployeeDashboard;
