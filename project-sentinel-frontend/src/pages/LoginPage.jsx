import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/LoginPage.css"; // Move your CSS here

const LoginPage = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // Example: Fetch users from localStorage (or replace with API)
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(
      (u) => u.username === username && u.password === password
    );

    if (user) {
      localStorage.setItem("currentUser", JSON.stringify(user));

      // Redirect based on role
      switch (user.role) {
        case "Citizen":
          navigate("/"); // Citizen Dashboard
          break;
        case "Fisherman":
          navigate("/fisherman");
          break;
        case "Volunteer":
          navigate("/volunteer");
          break;
        case "Official":
          navigate("/official");
          break;
        default:
          navigate("/login");
      }
    } else {
      setMessage("Invalid username or password");
    }
  };

  return (
    <div className="login-container">
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Username or Email"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Login</button>
      </form>
      {message && <p id="message">{message}</p>}
    </div>
  );
};

export default LoginPage;
