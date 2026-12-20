
import React from 'react';
import NavbarComp from './component/NavbarComp';
import { BrowserRouter, Routes, Route } from "react-router-dom";

import AddEmp from './pages/AddEmp';
import ViewEmp from './pages/ViewEmp';
import UpdateEmp from './pages/UpdateEmp';
import Attendance from './pages/Attendance';
import Analytics from './pages/Analytics';
import Leave from "./pages/Leave";
import AdminDashboard from "./pages/AdminDashboard";
import EmployeeDashboard from './pages/EmployeeDashboard';
import MySalary from './pages/MySalary';
import Payroll from './component/Payroll';

import Register from './auth/Register';
import Login from './auth/Login';

import AuthProvider from './services/AuthProvider';
import ProtectedRoutes from './services/ProtectedRoutes';

const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>

        <NavbarComp />

        <Routes>

          <Route
            path="/addEmp"
            element={
              <ProtectedRoutes allowedRole="ADMIN">
                <AddEmp />
              </ProtectedRoutes>
            }
          />

          <Route
            path="/"
            element={
              <ProtectedRoutes allowedRole="ADMIN">
                <ViewEmp />
              </ProtectedRoutes>
            }
          />

          <Route
            path="/leave"
            element={
              <ProtectedRoutes>
                <Leave />
              </ProtectedRoutes>
            }
          />

          <Route
            path="/updateEmp/:eid"
            element={
              <ProtectedRoutes allowedRole="ADMIN">
                <UpdateEmp />
              </ProtectedRoutes>
            }
          />

          <Route
            path="/attendance"
            element={
              <ProtectedRoutes allowedRole="ADMIN">
                <Attendance />
              </ProtectedRoutes>
            }
          />

          <Route
            path="/admin-dashboard"
            element={
              <ProtectedRoutes allowedRole="ADMIN">
                <AdminDashboard />
              </ProtectedRoutes>
            }
          />

          <Route
            path="/employee-dashboard"
            element={
              <ProtectedRoutes allowedRole="EMPLOYEE">
                <EmployeeDashboard />
              </ProtectedRoutes>
            }
          />

          <Route
            path="/analytics"
            element={
              <ProtectedRoutes allowedRole="ADMIN">
                <Analytics />
              </ProtectedRoutes>
            }
          />

          {/* Payroll Management - ADMIN ONLY */}
          <Route
            path="/payroll"
            element={
              <ProtectedRoutes allowedRole="ADMIN">
                <Payroll />
              </ProtectedRoutes>
            }
          />
{/* My Salary - EMPLOYEE ONLY */}
<Route
  path="/my-salary"
  element={
    <ProtectedRoutes allowedRole="EMPLOYEE">
      <MySalary />
    </ProtectedRoutes>
  }
/>

          <Route path="/register" element={<Register />} />

          <Route path="/login" element={<Login />} />

        </Routes>

      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
