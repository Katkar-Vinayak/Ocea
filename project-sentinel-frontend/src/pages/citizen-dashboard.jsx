// CitizenDashboard.jsx
import React, { useEffect, useState } from "react";
import "../styles/citizen.css"; 
import DashboardPage from "./DashboardPage"; // ✅ Import your map dashboard

const CitizenDashboard = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [zoneTips, setZoneTips] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [hazards, setHazards] = useState([]);
  const [lastUpdate, setLastUpdate] = useState("Just now");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("currentUser"));
    if (!user) {
      window.location.href = "/login";
    } else {
      setCurrentUser(user);
    }

    setZoneTips(JSON.parse(localStorage.getItem("zoneTips")) || []);
    setAlerts(JSON.parse(localStorage.getItem("alerts")) || []);
    setHazards(JSON.parse(localStorage.getItem("hazards")) || []);
    setLastUpdate(localStorage.getItem("lastUpdate") || "Just now");
  }, []);

  const logout = () => {
    localStorage.removeItem("currentUser");
    window.location.href = "/login";
  };

  const searchHazards = () => {
    const iframe = document.getElementById("hazardMap").contentWindow;
    iframe.postMessage({ action: "search", query: searchQuery }, "*");
  };

  const defaultTips = [
    { hazard: "Cyclone", tip: "Stay indoors and follow official advisories." },
    { hazard: "Tsunami", tip: "Evacuate to higher ground immediately when warned." },
    { hazard: "Flood", tip: "Avoid walking or driving in floodwaters." }
  ];

  const tipsToShow = zoneTips.length > 0 ? zoneTips : defaultTips;

  return (
    <div className="dashboard">
      {/* Header */}
      <header>
        <div className="logo" style={{ display: "flex", alignItems: "center" }}>
          <img src="/assets/logo.png" alt="Logo" />
          <span>Ocean Hazard Portal</span>
        </div>
        <nav>
          <a href="/citizen">Dashboard</a>
          <a href="/report">Report Hazard</a>
          <a href="/account">My Account</a>
          <a href="#" onClick={logout}>Logout</a>
        </nav>
      </header>

      {/* Dashboard Summary */}
      <section className="dashboard-summary">
        <div className="summary-card">Active Hazards <span>{hazards.length}</span></div>
        <div className="summary-card">Alerts <span>{alerts.length}</span></div>
        <div className="summary-card">Verified Tips <span>{zoneTips.filter(t => t.verified).length || 0}</span></div>
        <div className="summary-card">Last Update <span>{lastUpdate}</span></div>
      </section>

      {/* Search Bar */}
      <section>
        <input
          type="text"
          id="searchBar"
          placeholder="Search hazards by location or keyword..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button onClick={searchHazards}>Search</button>
      </section>

      {/* Hazard Map (from DashboardPage component) */}
      <section>
        <DashboardPage />   {/* ✅ Imported MUI-based Dashboard */}
      </section>

      {/* Safety Tips */}
      <section className="tips-box">
        <h3>Safety Tips</h3>
        <div className="tips-container">
          {tipsToShow.map((tip, idx) => (
            <div key={idx} className="card">
              <h4>{tip.hazard || "Safety Tip"}</h4>
              <p>{tip.tip || tip}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Official Alerts */}
      <section className="alerts-box">
        <h3>Official Alerts</h3>
        <div className="alerts-container">
          {alerts.map((alert, idx) => (
            <div key={idx} className="card">
              <h4>Alert</h4>
              <p>{alert.message} (Zone: {alert.zone})</p>
            </div>
          ))}
        </div>
      </section>

      {/* Preparedness Guides */}
      <section className="preparedness-box">
        <h3>Preparedness Guides</h3>
        <div className="preparedness-container">
          <div className="card"><h4>Before a Cyclone</h4><p>Keep emergency kits ready, stock food & water, secure your home.</p></div>
          <div className="card"><h4>During a Tsunami</h4><p>Move inland or to higher ground immediately when sirens sound.</p></div>
          <div className="card"><h4>After Floods</h4><p>Avoid stagnant water, use disinfectants, and listen to official updates.</p></div>
        </div>
      </section>

      {/* Nearby Shelters */}
      <section className="shelters-box">
        <h3>Nearby Shelters</h3>
        <div className="shelters-container">
          <div className="card"><h4>Community Hall</h4><p>2 km away, capacity 300</p></div>
          <div className="card"><h4>High School Ground</h4><p>4 km away, capacity 500</p></div>
        </div>
      </section>

      {/* Community Reports */}
      <section className="reports-box">
        <h3>Community Reports</h3>
        <div className="reports-container">
          <div className="card"><h4>Flood</h4><p>Water logging in Market Street. (Upvotes: 40)</p></div>
          <div className="card"><h4>High Waves</h4><p>Beachfront waves unusually strong. (Upvotes: 22)</p></div>
        </div>
      </section>

      <footer>
        <p>© 2025 Ocean Hazard Portal. Stay Safe.</p>
      </footer>
    </div>
  );
};

export default CitizenDashboard;

