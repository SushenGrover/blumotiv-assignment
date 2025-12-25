import React, { useState, useEffect } from "react";
import axios from "axios";

const Vehicles = () => {
  const [vehicles, setVehicles] = useState([]);

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const res = await axios.get("http://localhost:8000/api/vehicles");
        setVehicles(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchVehicles();
    const interval = setInterval(fetchVehicles, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-6 bg-slate-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-slate-800">Vehicles</h1>
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-100 border-b border-slate-200">
            <tr>
              <th className="p-4 font-semibold text-slate-600">ID</th>
              <th className="p-4 font-semibold text-slate-600">Model</th>
              <th className="p-4 font-semibold text-slate-600">Status</th>
              <th className="p-4 font-semibold text-slate-600">Battery</th>
              <th className="p-4 font-semibold text-slate-600">Location</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {vehicles.map((v) => (
              <tr key={v.id} className="hover:bg-slate-50">
                <td className="p-4 font-mono text-slate-500">#{v.id}</td>
                <td className="p-4 font-medium text-slate-800">{v.model}</td>
                <td className="p-4">
                  <span
                    className={`px-2 py-1 rounded text-xs font-bold border ${
                      v.status === "AVAILABLE"
                        ? "bg-green-50 text-green-700 border-green-200"
                        : v.status === "ON_TRIP"
                        ? "bg-blue-50 text-blue-700 border-blue-200"
                        : "bg-yellow-50 text-yellow-700 border-yellow-200"
                    }`}
                  >
                    {v.status}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm">{v.battery}%</span>
                    <div className="w-16 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${
                          v.battery < 20 ? "bg-red-500" : "bg-green-500"
                        }`}
                        style={{ width: `${v.battery}%` }}
                      ></div>
                    </div>
                  </div>
                </td>
                <td className="p-4 text-slate-600 text-sm">{v.location}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Vehicles;
