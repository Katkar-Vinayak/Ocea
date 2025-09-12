import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/fisherman.css"; // 👈 move your styles into this file

export default function FishermanPage() {
  const navigate = useNavigate();

  // ✅ User session check
  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (!currentUser) navigate("/login");
  }, [navigate]);

  // ✅ Logout
  function logout() {
    localStorage.removeItem("currentUser");
    navigate("/login");
  }

  // ✅ Search
  function searchHazards() {
    const query = document.getElementById("searchBar").value;
    const iframe = document.querySelector("iframe").contentWindow;
    iframe.postMessage({ action: "search", query }, "*");
  }

  // ✅ Safety Tips
  useEffect(() => {
    const tipsContainer = document.getElementById("tipsContainer");
    const zoneTips = JSON.parse(localStorage.getItem("zoneTips")) || [];
    const defaultTips = [
      { hazard: "Oil Spill", tip: "Avoid direct contact with oil; report spills immediately." },
      { hazard: "Tsunami", tip: "Move to higher ground quickly after an official tsunami alert." },
      { hazard: "Cyclone", tip: "Stay indoors, keep emergency supplies, and avoid coastal areas." }
    ];
    const tipsToShow = zoneTips.length > 0 ? zoneTips : defaultTips;

    tipsToShow.forEach(tipObj => {
      const card = document.createElement("div");
      card.className = "card";
      const h4 = document.createElement("h4");
      h4.textContent = tipObj.hazard || "Safety Tip";
      const p = document.createElement("p");
      p.textContent = tipObj.tip || tipObj;
      card.appendChild(h4); 
      card.appendChild(p);
      tipsContainer.appendChild(card);
    });
  }, []);

  // ✅ Community Reports
  useEffect(() => {
    const reportsContainer = document.getElementById("reportsContainer");
    const sampleReports = [
      { hazard: "High Waves", detail: "Strong waves reported near Bay Area.", votes: 24 },
      { hazard: "Oil Spill", detail: "Oil spill seen near Harbor Point.", votes: 15 }
    ];
    sampleReports.forEach(rep => {
      const card = document.createElement("div");
      card.className = "card";
      const h4 = document.createElement("h4");
      h4.textContent = rep.hazard;
      const p = document.createElement("p");
      p.textContent = `${rep.detail} (Upvotes: ${rep.votes})`;
      card.appendChild(h4); 
      card.appendChild(p);
      reportsContainer.appendChild(card);
    });
  }, []);

  return (
    <div className="dashboard">
      {/* Header */}
      <header>
        <div className="logo" style={{ display: "flex", alignItems: "center" }}>
          <img src="/assets/logo.png" alt="Logo" height="40" />
          <span>Ocean Hazard Portal</span>
        </div>
        <nav>
          <a href="/fisherman">Dashboard</a>
          <a href="/report">Report Hazard</a>
          <a href="/account">My Account</a>
          <a href="#" onClick={logout}>Logout</a>
        </nav>
      </header>

      {/* Dashboard Summary */}
      <section className="dashboard-summary">
        <div className="summary-card">Active Hazards <span id="activeHazards">3</span></div>
        <div className="summary-card">Alerts <span id="alertsCount">2</span></div>
        <div className="summary-card">Last Update <span id="lastUpdate">2h ago</span></div>
        <div className="summary-card">Verified Tips <span id="verifiedTips">12</span></div>
      </section>

      {/* Search Bar */}
      <section>
        <input type="text" id="searchBar" placeholder="Search hazards by location or keyword..." />
        <button onClick={searchHazards}>Search</button>
      </section>

      {/* Hazard Map */}
      <section>
        <h2 style={{ marginLeft: "20px" }}>Hazard Map</h2>
        <iframe src="/map.html" title="Hazard Map"></iframe>
      </section>

      {/* Safety Tips */}
      <section className="tips-box">
        <h3>Safety Tips</h3>
        <div id="tipsContainer" className="tips-container"></div>
      </section>

      {/* Weather & Ocean Data */}
      <section className="weather-box">
        <h3>Weather & Ocean Data</h3>
        <div className="weather-container">
          <div className="card"><h4>Wind Speed</h4><p id="wind">15 km/h</p></div>
          <div className="card"><h4>Wave Height</h4><p id="wave">2.3 m</p></div>
          <div className="card"><h4>Tide Status</h4><p id="tide">Rising</p></div>
          <div className="card"><h4>Sea Temp</h4><p id="seaTemp">28 °C</p></div>
        </div>
      </section>

      {/* Emergency Contacts */}
      <section className="emergency-box">
        <h3>Emergency Contacts & Shelters</h3>
        <div className="contacts-container">
          <div className="card"><h4>Coast Guard</h4><p>+91 9876543210</p></div>
          <div className="card"><h4>Disaster Helpline</h4><p>+91 112</p></div>
          <div className="card"><h4>Nearest Shelter</h4><p>Harbor Shelter A (2 km away)</p></div>
        </div>
      </section>

      {/* Community Reports */}
      <section className="reports-box">
        <h3>Community Reports</h3>
        <div id="reportsContainer" className="reports-container"></div>
      </section>

      <footer>
        <p>© 2025 Ocean Hazard Portal. Stay Safe at Sea.</p>
      </footer>
    </div>
  );
}
