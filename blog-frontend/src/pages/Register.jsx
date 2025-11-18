import React, { useState } from "react";
import axiosInstance from "../api/axiosInstance";
import "../styles/register.css";
import { useNavigate , Link } from "react-router-dom";

const Register = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axiosInstance.post("register/", formData);
      alert("Registered successfully!");
      navigate("/login");
    } catch (err) {
      if (err.response) {
        alert(JSON.stringify(err.response.data));
        console.error(err.response.data);
      } else {
        alert("Network or server error");
        console.error(err);
      }
    }
  };

  return (
    <div className="auth-form">
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="username"
          type="text"
          placeholder="Username"
          onChange={handleChange}
          required
        />
        <input
          name="email"
          type="email"
          placeholder="Email"
          onChange={handleChange}
          required
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
          required
        />
        <button type="submit">Sign Up</button>
        <p className="redirect-text">
  Already have an account? <Link to="/login">Login here</Link>
</p>

        
      </form>
    </div>
  );
};

export default Register;
