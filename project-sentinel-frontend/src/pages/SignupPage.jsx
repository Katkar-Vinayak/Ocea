import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode"; // ✅ fixed import
import "../styles/SignupPage.css";

const SignupPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [role, setRole] = useState("");
  const [message, setMessage] = useState("");
  const [googleUser, setGoogleUser] = useState(null);
  const [showRolePopup, setShowRolePopup] = useState(false);

  const navigate = useNavigate();

  // Initialize Google Sign-In button
  useEffect(() => {
    /* global google */
    if (window.google) {
      google.accounts.id.initialize({
        client_id: "YOUR_GOOGLE_CLIENT_ID",
        callback: handleCredentialResponse,
      });

      google.accounts.id.renderButton(
        document.getElementById("googleSignInButton"),
        { theme: "outline", size: "large", text: "continue_with" }
      );
    }
  }, []);

  const handleCredentialResponse = (response) => {
    const decoded = jwtDecode(response.credential); // ✅ updated
    setGoogleUser(decoded);
    setShowRolePopup(true); // show role selection popup
  };

  const handleRoleConfirm = () => {
    if (!role) return;

    const currentUser = {
      name: googleUser.name,
      email: googleUser.email,
      picture: googleUser.picture,
      role,
    };
    localStorage.setItem("currentUser", JSON.stringify(currentUser));
    setShowRolePopup(false);
    redirectUser(role);
  };

  const handleSignup = (e) => {
    e.preventDefault();
    if (password !== confirm) {
      setMessage("Passwords do not match");
      return;
    }

    const newUser = { name, email, password, role };

    // Save user in localStorage
    const users = JSON.parse(localStorage.getItem("users")) || [];
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    // Set current user session
    localStorage.setItem("currentUser", JSON.stringify(newUser));

    redirectUser(role);
  };

  const redirectUser = (role) => {
    switch (role) {
      case "Citizen":
        navigate("/");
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
  };

  return (
    <div className="signup-page">
      <div className="form-container">
        <h2>Create Account</h2>
        <form onSubmit={handleSignup}>
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Confirm Password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            required
          />
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            required
          >
            <option value="" disabled>
              Select your role
            </option>
            <option value="Citizen">Citizen</option>
            <option value="Fisherman">Fisherman</option>
            <option value="Volunteer">Volunteer</option>
            <option value="Official">Official</option>
          </select>
          <button type="submit">Sign Up</button>
        </form>
        {message && <p id="signupMessage">{message}</p>}
        <div id="googleSignInButton" style={{ margin: "10px 0" }}></div>
        <p>
          Already have an account? <a href="/login">Login here</a>
        </p>
      </div>

      {/* Role Selection Popup for Google login */}
      {showRolePopup && (
        <div className="role-popup">
          <div className="role-box">
            <h3>Select your role</h3>
            <select value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="" disabled>
                Select your role
              </option>
              <option value="Citizen">Citizen</option>
              <option value="Fisherman">Fisherman</option>
              <option value="Volunteer">Volunteer</option>
              <option value="Official">Official</option>
            </select>
            <button onClick={handleRoleConfirm}>Continue</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SignupPage;
