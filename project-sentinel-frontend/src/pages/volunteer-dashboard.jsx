import React, { useEffect, useState } from "react";
import "../styles/volunteer.css";

export default function VolunteerPage() {
  const [tasks, setTasks] = useState([
    { task: "Verify oil spill near Harbor Point", status: false },
    { task: "Assist evacuation in Zone C", status: true },
    { task: "Distribute safety kits in Zone B", status: false },
    { task: "Mark unsafe fishing area in Bay East", status: false }
  ]);
  const [chatMessages, setChatMessages] = useState([
    { sender: "Aarav", text: "Need extra hands near Zone B!" },
    { sender: "Meera", text: "On my way 🚤" }
  ]);
  const [chatInput, setChatInput] = useState("");

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (!currentUser) {
      window.location.href = "/login";
    }
  }, []);

  const logout = () => {
    localStorage.removeItem("currentUser");
    window.location.href = "/login";
  };

  const sendMessage = () => {
    if (chatInput.trim() !== "") {
      setChatMessages([...chatMessages, { sender: "You", text: chatInput }]);
      setChatInput("");
    }
  };

  // Quick actions
  const verifyReport = () => alert("Report Verified ✅");
  const markZone = () => alert("Zone Marked 📍");
  const assignTeam = () => alert("Assigned to Emergency Team 🚑");
  const broadcastAlert = () => alert("Community Alert Broadcasted 📢");

  return (
    <div className="volunteer-dashboard">
      {/* Header */}
      <header>
        <div style={{ display: "flex", alignItems: "center" }}>
          <img src="assets/logo.png" alt="Logo" />
          <span>Volunteer Dashboard</span>
        </div>
        <nav>
          <a href="/volunteer">Dashboard</a>
          <a href="/reports">Verify Reports</a>
          <a href="/account">My Account</a>
          <a href="#" onClick={logout}>Logout</a>
        </nav>
      </header>

      <div className="container">
        {/* Main Panel */}
        <div className="main-panel">
          {/* Dashboard Summary */}
          <section className="dashboard-summary">
            <div className="summary-card">Verified Reports <span>8</span></div>
            <div className="summary-card">Active Tasks <span>4</span></div>
            <div className="summary-card">Citizens Helped <span>23</span></div>
            <div className="summary-card">Impact Score <span>120</span></div>
          </section>

          {/* Quick Actions */}
          <section className="quick-actions">
            <button onClick={verifyReport}>✅ Verify Hazard</button>
            <button onClick={markZone}>📍 Mark Zone</button>
            <button onClick={assignTeam}>🚑 Assign Team</button>
            <button onClick={broadcastAlert}>📢 Alert</button>
          </section>

          {/* Map */}
          <section>
            <h3>Hazard & SOS Map</h3>
            <iframe src="map.html" title="Hazard Map"></iframe>
          </section>

          {/* Task Tracker */}
          <section className="task-list">
            <h3>My Tasks</h3>
            {tasks.map((t, i) => (
              <div className="task-item" key={i}>
                <h4>{t.task}</h4>
                <span>{t.status ? "✅ Done" : "⏳ Pending"}</span>
              </div>
            ))}
          </section>
        </div>

        {/* Side Chat Panel */}
        <div className="side-panel">
          <div className="chat-header">Volunteer Chat</div>
          <div className="chat-box">
            {chatMessages.map((msg, i) => (
              <div className="chat-msg" key={i}>
                <b>{msg.sender}:</b> {msg.text}
              </div>
            ))}
          </div>
          <div className="chat-input">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Type a message..."
            />
            <button onClick={sendMessage}>Send</button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer>
        <p>© 2025 Ocean Hazard Portal | Volunteers are the Heroes 🌊</p>
      </footer>
    </div>
  );
}
