import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import SOS from "./pages/SOS";
import ReportUnsafeArea from "./pages/ReportUnsafeArea";
import EmergencyContacts from "./pages/EmergencyContacts";
import SafetyTips from "./pages/SafetyTips";
import MapPage from "./components/MapPage";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/sos" element={<SOS />} />
      <Route path="/map" element={<MapPage />} />
      <Route path="/report-unsafe-area" element={<ReportUnsafeArea />} />
      <Route path="/emergency-contacts" element={<EmergencyContacts />}/>
      <Route path="/safety-tips" element={<SafetyTips />}/>
    </Routes>
  );
}

export default App;