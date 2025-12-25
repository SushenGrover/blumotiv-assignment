import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import { LayoutDashboard, Car, Zap, Users, Activity } from "lucide-react";
import Dashboard from "./pages/Dashboard";
import EVs from "./pages/Vehicles";
import Chargers from "./pages/Chargers";
import Drivers from "./pages/Drivers";
import Telemetry from "./pages/Telemetry";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">
        <div className="sidebar">
          <h2>⚡ FleetOS Pro</h2>
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            <LayoutDashboard size={18} style={{ marginRight: 8 }} /> Dashboard
          </NavLink>
          <NavLink
            to="/evs"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            <Car size={18} style={{ marginRight: 8 }} /> Vehicles (EVs)
          </NavLink>
          <NavLink
            to="/chargers"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            <Zap size={18} style={{ marginRight: 8 }} /> Chargers
          </NavLink>
          <NavLink
            to="/drivers"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            <Users size={18} style={{ marginRight: 8 }} /> Drivers
          </NavLink>
          <NavLink
            to="/telemetry"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            <Activity size={18} style={{ marginRight: 8 }} /> Telemetry Logs
          </NavLink>
        </div>

        <div className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/evs" element={<EVs />} />
            <Route path="/chargers" element={<Chargers />} />
            <Route path="/drivers" element={<Drivers />} />
            <Route path="/telemetry" element={<Telemetry />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}
export default App;
