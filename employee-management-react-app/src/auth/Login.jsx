
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../services/AuthProvider';
import axiosInstance from '../services/axiosInstance';

const Login = () => {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const loginData = {
      username,
      password
    };

    try {
     const response = await axiosInstance.post("/login", loginData);

     if (response.status === 200) {

    const userRole = response.data.role;

    login(userRole);

    alert("Login Successful!");

    if (userRole === "ADMIN") {
        navigate("/admin-dashboard");
   } else if (userRole === "EMPLOYEE") {
    navigate("/employee-dashboard");
}
    else {
        alert("Invalid user role!");
    }
}

    } catch (error) {
      console.error("Login Error:", error);

      alert(
        error.response?.data?.message ||
        error.message ||
        "Login failed. Please check your credentials and backend."
      );
    }
  };

  return (
    <div>
      <h1>Login</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Username"
          name="username"
          value={username}
          onChange={e => setUsername(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="password"
          placeholder="Password"
          name="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />

        <br /><br />

        <button type="submit">
          Login
        </button>

      </form>
    </div>
  );
};

export default Login;
