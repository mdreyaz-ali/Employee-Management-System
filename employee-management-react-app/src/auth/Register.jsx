
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../services/axiosInstance';

const Register = () => {

  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    username: "",
    password: "",
    confirmPassword: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Password not matched");
      return;
    }

    try {
     const { confirmPassword, ...registerData } = formData;

const response = await axiosInstance.post("/register", registerData);

      if (response.status === 201 || response.status === 200) {
        alert("Registration successful!");
        navigate("/login");
      }

    } catch (error) {
      console.error("Registration Error:", error);

      alert(
        error.response?.data?.message ||
        error.message ||
        "Registration failed. Check backend connection."
      );
    }
  };

  return (
    <div>
      <h1>Registration</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Firstname"
          name="firstname"
          value={formData.firstname}
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          type="text"
          placeholder="Lastname"
          name="lastname"
          value={formData.lastname}
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          type="text"
          placeholder="Username"
          name="username"
          value={formData.username}
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          type="password"
          placeholder="Password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          type="password"
          placeholder="Confirm Password"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleChange}
          required
        />

        <br /><br />

        <button type="submit">Register</button>

      </form>
    </div>
  );
};

export default Register;
