import { useEffect, useState } from "react";

export default function Dashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetch("http://localhost:8000/api/stats")
      .then((r) => r.json())
      .then(setStats);
  }, []);

  if (!stats) return <div>Loading Analytics...</div>;

  return (
    <div>
      <h1>Fleet Overview</h1>
      <div className="stat-grid">
        <div className="card">
          <h3>Total Vehicles</h3>
          <div className="val">{stats.total_evs}</div>
        </div>
        <div className="card">
          <h3>Active Trips</h3>
          <div className="val" style={{ color: "#2563eb" }}>
            {stats.active_evs}
          </div>
        </div>
        <div className="card">
          <h3>Currently Charging</h3>
          <div className="val" style={{ color: "#16a34a" }}>
            {stats.charging_evs}
          </div>
        </div>
        <div className="card">
          <h3>Available Chargers</h3>
          <div className="val">{stats.avail_chargers}</div>
        </div>
      </div>

      {/* Add Charts here if using Chart.js */}
      <div className="card">
        <h3>System Status</h3>
        <p>System operational. All telemetry gateways connected.</p>
      </div>
    </div>
  );
}
