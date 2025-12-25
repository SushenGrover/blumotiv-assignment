import React, { useState, useEffect } from "react";
import axios from "axios";

const Chargers = () => {
  const [chargers, setChargers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchChargerStatus = async () => {
    try {
      const response = await axios.get("http://localhost:8000/api/chargers");
      setChargers(response.data);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchChargerStatus();
    const interval = setInterval(fetchChargerStatus, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-6 bg-slate-50 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            Chargers
          </h1>
          <p className="text-slate-500 mt-1 flex items-center gap-2 text-sm">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            Live Telemetry Feed
          </p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="p-4 text-xs font-bold uppercase text-slate-500">
                Charger ID
              </th>
              <th className="p-4 text-xs font-bold uppercase text-slate-500">
                Location
              </th>
              <th className="p-4 text-xs font-bold uppercase text-slate-500">
                Status
              </th>
              <th className="p-4 text-xs font-bold uppercase text-slate-500">
                Current Session
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {chargers.map((charger) => (
              <tr
                key={charger.id}
                className="hover:bg-slate-50 transition-colors"
              >
                <td className="p-4 font-mono text-slate-600 text-sm">
                  #{charger.id}
                </td>
                <td className="p-4 font-medium text-slate-800">
                  {charger.location}
                </td>

                <td className="p-4">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border
                    ${
                      charger.status === "OCCUPIED"
                        ? "bg-blue-50 text-blue-700 border-blue-200"
                        : "bg-green-50 text-green-700 border-green-200"
                    }`}
                  >
                    {charger.status === "OCCUPIED"
                      ? "⚡ CHARGING"
                      : "AVAILABLE"}
                  </span>
                </td>

                <td className="p-4 text-slate-600">
                  {charger.current_vehicle_id ? (
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-sm">
                        🚗
                      </div>
                      <div>
                        <div className="text-sm font-bold text-slate-900">
                          {charger.connected_ev_model || "Connected"}
                        </div>
                        <div className="text-xs text-slate-500">
                          Vehicle ID: {charger.current_vehicle_id}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <span className="text-slate-400 text-sm italic">
                      -- Empty --
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Chargers;
