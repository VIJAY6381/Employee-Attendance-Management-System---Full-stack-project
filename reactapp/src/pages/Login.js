
import React from "react";
import { useNavigate } from "react-router-dom";
import FlipCardAuth from "../components/FlipCardAuth";

export default function Login({ onLogin }) {
  const navigate = useNavigate();

  const handleLogin = ({ email, password }) => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser && storedUser.email === email && storedUser.password === password) {
      localStorage.setItem("authToken", `user:${storedUser.email}`);
      onLogin?.();
      navigate("/attendance", { replace: true });
    } else {
      alert("Invalid credentials");
    }
  };

  const handleRegister = ({ name, email, password }) => {
    localStorage.setItem("user", JSON.stringify({ name, email, password }));
    alert("Registered successfully! Please log in.");
  };

  return <FlipCardAuth onLogin={handleLogin} onRegister={handleRegister} />;
}

