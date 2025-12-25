import { useEffect, useState } from "react";

export default function Telemetry() {
  const [logs, setLogs] = useState([]);

  const fetchLogs = async () => {
    try {
      const res = await fetch("http://localhost:8000/api/telemetry");
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) {
          setLogs(data);
        }
      }
    } catch (err) {
      console.error("Failed to fetch telemetry", err);
    }
  };

  useEffect(() => {
    fetchLogs();
    const interval = setInterval(fetchLogs, 2000); // Poll every 2s
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-6 bg-slate-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-slate-800">Telemetry Logs</h1>
      <div className="bg-black text-green-400 font-mono rounded-lg p-4 h-[500px] overflow-y-auto shadow-lg">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-green-800 text-green-600">
              <th className="py-2">TIMESTAMP</th>
              <th className="py-2">EV_ID</th>
              <th className="py-2">STATUS</th>
              <th className="py-2">BATTERY</th>
              <th className="py-2">SPEED</th>
            </tr>
          </thead>
          <tbody>
            {logs.length === 0 ? (
              <tr>
                <td colSpan="5" className="py-4 text-center text-gray-500">
                  Waiting for data stream...
                </td>
              </tr>
            ) : (
              logs.map((log, index) => (
                <tr
                  key={index}
                  className="border-b border-green-900/30 hover:bg-green-900/20"
                >
                  <td className="py-2">
                    {new Date(log.timestamp).toLocaleTimeString()}
                  </td>
                  <td className="py-2">EV_#{log.ev_id}</td>
                  <td className="py-2">{log.status}</td>
                  <td className="py-2">{log.battery_percent}%</td>
                  <td className="py-2">{log.speed_kmh} km/h</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
