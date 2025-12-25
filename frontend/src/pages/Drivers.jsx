import React, { useState, useEffect } from "react";
import axios from "axios";

const Drivers = () => {
  const [drivers, setDrivers] = useState([]);

  useEffect(() => {
    const fetchDrivers = async () => {
      try {
        const res = await axios.get("http://localhost:8000/api/drivers");
        setDrivers(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchDrivers();
    const interval = setInterval(fetchDrivers, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-6 bg-slate-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-slate-800">Drivers</h1>
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-100 border-b border-slate-200">
            <tr>
              <th className="p-4 font-semibold text-slate-600">ID</th>
              <th className="p-4 font-semibold text-slate-600">Name</th>
              <th className="p-4 font-semibold text-slate-600">Status</th>
              <th className="p-4 font-semibold text-slate-600">
                Current Vehicle
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {drivers.map((driver) => (
              <tr key={driver.id} className="hover:bg-slate-50">
                <td className="p-4 font-mono text-slate-500">#{driver.id}</td>
                <td className="p-4 font-medium text-slate-800">
                  {driver.name}
                </td>
                <td className="p-4">
                  <span
                    className={`px-2 py-1 rounded text-xs font-bold ${
                      driver.status === "DRIVING"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {driver.status}
                  </span>
                </td>
                <td className="p-4 text-slate-600">
                  {driver.current_vehicle_id ? (
                    <span className="text-blue-600 font-medium">
                      Vehicle #{driver.current_vehicle_id}
                    </span>
                  ) : (
                    "-"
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

export default Drivers;
