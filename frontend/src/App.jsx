import { Routes, Route, useLocation } from "react-router-dom";

import LandingNavbar from "./components/LandingNavbar";
import MainLayout from "./components/MainLayout"; // ✅ ADD THIS

import Landing from "./pages/Landing";
import Auth from "./pages/Auth";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Tracker from "./pages/Tracker";
import Prediction from "./pages/Prediction";
import Profile from "./pages/Profile";
import DoctorDashboard from "./pages/DoctorDashboard";

function App() {
  const location = useLocation();
  const showLandingNavbar = location.pathname === "/";

  return (
    <div>
      {showLandingNavbar && <LandingNavbar />}

      <Routes>
        {/* PUBLIC */}
        <Route path="/" element={<Landing />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/login" element={<Login />} />

        {/* 🔥 PROTECTED / WITH SIDEBAR */}
        <Route element={<MainLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/tracker" element={<Tracker />} />
          <Route path="/prediction" element={<Prediction />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/doctor" element={<DoctorDashboard />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;