
import React from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../services/AuthProvider";
import "./NavbarComp.css";

const NavbarComp = () => {
  const { isAuth, role, logout } = useAuth();
  const navigate = useNavigate();

  const logoutUser = () => {
    logout();
    navigate("/login");
  };

  return (
    <Navbar
      expand="lg"
      className="app-navbar"
      variant="dark"
      sticky="top"
    >
      <Container fluid="lg">

        <Navbar.Brand as={Link} to="/" className="brand-logo">
          <span className="brand-icon">E</span>
          EmployeeHub
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="employee-navbar" />

        <Navbar.Collapse id="employee-navbar">
          <Nav className="ms-auto align-items-lg-center navbar-links">

            {isAuth && role === "ADMIN" && (
              <>
                <Nav.Link as={Link} to="/admin-dashboard">
                  Dashboard
                </Nav.Link>

                <Nav.Link as={Link} to="/">
                  View Employees
                </Nav.Link>

                <Nav.Link as={Link} to="/addEmp">
                  Add Employee
                </Nav.Link>

                <Nav.Link as={Link} to="/attendance">
                  Attendance
                </Nav.Link>

                <Nav.Link as={Link} to="/analytics">
                  Analytics
                </Nav.Link>

                <Nav.Link as={Link} to="/leave">
                  Leave Management
                </Nav.Link>

                <Nav.Link as={Link} to="/payroll">
                  Payroll
                </Nav.Link>
              </>
            )}

            {isAuth && role === "EMPLOYEE" && (
  <>
    <Nav.Link as={Link} to="/employee-dashboard">
      My Dashboard
    </Nav.Link>

    <Nav.Link as={Link} to="/leave">
      Apply Leave
    </Nav.Link>

    <Nav.Link as={Link} to="/my-salary">
      My Salary
    </Nav.Link>
  </>
)}

            {!isAuth && (
              <Nav.Link as={Link} to="/register">
                Register
              </Nav.Link>
            )}

            {isAuth ? (
              <button
                type="button"
                className="nav-btn logout-btn"
                onClick={logoutUser}
              >
                Logout
              </button>
            ) : (
              <Link to="/login" className="nav-btn login-btn">
                Login
              </Link>
            )}

          </Nav>
        </Navbar.Collapse>

      </Container>
    </Navbar>
  );
};

export default NavbarComp;
