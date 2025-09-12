import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import RoleRedirect from "./components/RoleRedirect";
import ReportPage from "./pages/ReportPage";
import CitizenDashboard from "./pages/citizen-dashboard";
import FishermanDashboard from "./pages/fisherman-dashboard";
import VolunteerDashboard from "./pages/volunteer-dashboard";
/* import OfficialDashboard from "./pages/OfficialDashboard"; */
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import LandingPage from "./pages/LandingPage";   // ✅ added

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Landing Page as default */}
        <Route path="/" element={<LandingPage />} />

        {/* Public routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/report" element={<ReportPage />} />

        {/* Role dashboards inside Layout */}
        
          <Route path="/citizen" element={<CitizenDashboard />} />
          <Route path="/fisherman" element={<FishermanDashboard />} />
          <Route path="/volunteer" element={<VolunteerDashboard />} />
          {/* <Route path="/official" element={<OfficialDashboard />} /> */}
        

        {/* Fallback */}
        <Route path="*" element={<div>Page not found</div>} />
      </Routes>
    </BrowserRouter>
  );
}
