"use client";

import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { useState, useEffect } from "react";

interface TelemetryLog {
  roomId: string;
  temp: number;
  humidity: number;
  status: "Optimal" | "Warning" | "Critical";
  date: string;
}

const locations = [
  { id: "Cold Room #1 (Chiller)", minTemp: -2.0, maxTemp: 0.0 },
  { id: "Cold Room #2 (Aging)", minTemp: 1.0, maxTemp: 3.0 },
  { id: "Blast Freezer #1", minTemp: -35.0, maxTemp: -25.0 },
  { id: "Loading Dock Temp", minTemp: 4.0, maxTemp: 10.0 },
];

export default function ColdChainPage() {
  const [telemetryLogs, setTelemetryLogs] = useState<TelemetryLog[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Form states
  const [selectedRoom, setSelectedRoom] = useState("Cold Room #1 (Chiller)");
  const [temp, setTemp] = useState("");
  const [humidity, setHumidity] = useState("");

  useEffect(() => {
    // Load saved telemetry logs
    const saved = localStorage.getItem("cold_chain_telemetry");
    if (saved) {
      try {
        setTelemetryLogs(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    } else {
      // Seed initial status
      const initialLogs: TelemetryLog[] = [
        { roomId: "Cold Room #1 (Chiller)", temp: -1.2, humidity: 86, status: "Optimal", date: new Date().toISOString().split("T")[0] },
        { roomId: "Cold Room #2 (Aging)", temp: 1.5, humidity: 82, status: "Optimal", date: new Date().toISOString().split("T")[0] },
        { roomId: "Blast Freezer #1", temp: -28.4, humidity: 50, status: "Optimal", date: new Date().toISOString().split("T")[0] },
        { roomId: "Loading Dock Temp", temp: 8.2, humidity: 75, status: "Optimal", date: new Date().toISOString().split("T")[0] },
      ];
      setTelemetryLogs(initialLogs);
      localStorage.setItem("cold_chain_telemetry", JSON.stringify(initialLogs));
    }
  }, []);

  const handleAddTelemetry = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    const temperature = parseFloat(temp);
    const humid = parseFloat(humidity);

    if (isNaN(temperature) || isNaN(humid)) {
      setErrorMsg("Please enter valid numbers for temperature and humidity.");
      return;
    }

    if (humid < 0 || humid > 100) {
      setErrorMsg("Humidity must be between 0% and 100%.");
      return;
    }

    const roomConfig = locations.find((l) => l.id === selectedRoom);
    if (!roomConfig) {
      setErrorMsg("Selected location config not found.");
      return;
    }

    // Determine status based on room thresholds
    let status: "Optimal" | "Warning" | "Critical" = "Optimal";
    if (temperature < roomConfig.minTemp - 2.0 || temperature > roomConfig.maxTemp + 2.0) {
      status = "Critical";
    } else if (temperature < roomConfig.minTemp || temperature > roomConfig.maxTemp) {
      status = "Warning";
    }

    const newLog: TelemetryLog = {
      roomId: selectedRoom,
      temp: temperature,
      humidity: humid,
      status,
      date: new Date().toLocaleString(),
    };

    // Replace the last log for this room or append to list (let's keep historical logs by prefixing)
    const updated = [newLog, ...telemetryLogs];
    setTelemetryLogs(updated);
    localStorage.setItem("cold_chain_telemetry", JSON.stringify(updated));

    // Reset Form
    setTemp("");
    setHumidity("");
    setIsModalOpen(false);
  };

  return (
    <>
      <Breadcrumb pageName="Cold Chain Telemetry" />

      <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-dark dark:text-white">Real-Time Temperature & Humidity Logs</h3>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-primary hover:bg-primary/95 text-white px-4 py-2 rounded-lg font-medium text-sm transition"
          >
            Record Sensor Telemetry
          </button>
        </div>

        <div className="max-w-full overflow-x-auto">
          <table className="w-full table-auto">
            <thead>
              <tr className="bg-gray-2 text-left dark:bg-dark-2">
                <th className="px-4 py-4 font-medium text-dark dark:text-white">Storage Location</th>
                <th className="px-4 py-4 font-medium text-dark dark:text-white">Current Temp</th>
                <th className="px-4 py-4 font-medium text-dark dark:text-white">Target Window</th>
                <th className="px-4 py-4 font-medium text-dark dark:text-white">Humidity</th>
                <th className="px-4 py-4 font-medium text-dark dark:text-white">Logged Time</th>
                <th className="px-4 py-4 font-medium text-dark dark:text-white">Status</th>
              </tr>
            </thead>
            <tbody>
              {telemetryLogs.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-dark-6">
                    No telemetry logs recorded.
                  </td>
                </tr>
              ) : (
                telemetryLogs.map((r, idx) => {
                  const config = locations.find((l) => l.id === r.roomId);
                  return (
                    <tr key={idx} className="border-b border-stroke dark:border-dark-3">
                      <td className="px-4 py-4 text-dark dark:text-white font-medium">{r.roomId}</td>
                      <td className="px-4 py-4 font-bold text-blue-500">{r.temp.toFixed(1)} °C</td>
                      <td className="px-4 py-4 text-dark-6">
                        {config ? `${config.minTemp.toFixed(1)} to ${config.maxTemp.toFixed(1)} °C` : "-"}
                      </td>
                      <td className="px-4 py-4 text-dark-6">{r.humidity.toFixed(0)} %</td>
                      <td className="px-4 py-4 text-dark-6">{r.date}</td>
                      <td className="px-4 py-4">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            r.status === "Optimal"
                              ? "bg-green/10 text-green"
                              : r.status === "Warning"
                              ? "bg-orange-500/10 text-orange-500"
                              : "bg-red/10 text-red"
                          }`}
                        >
                          {r.status}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Record Telemetry Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="relative w-full max-w-md rounded-[10px] bg-white p-6 shadow-2 dark:bg-gray-dark md:p-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-dark dark:text-white">Record Sensor Telemetry</h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-dark-6 hover:text-dark dark:hover:text-white text-xl"
              >
                ✕
              </button>
            </div>

            {errorMsg && (
              <div className="mb-4 rounded-lg bg-red/10 p-3 text-sm font-medium text-red">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleAddTelemetry} className="space-y-4">
              {/* Storage Location */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase text-dark dark:text-white">
                  Storage Location <span className="text-red">*</span>
                </label>
                <select
                  value={selectedRoom}
                  onChange={(e) => setSelectedRoom(e.target.value)}
                  className="w-full rounded-[7px] border-[1.5px] border-stroke bg-transparent px-3 py-2 text-sm text-dark outline-none transition focus:border-primary dark:border-dark-3 dark:text-white dark:bg-dark-2"
                >
                  {locations.map((loc) => (
                    <option key={loc.id} value={loc.id}>
                      {loc.id} ({loc.minTemp} to {loc.maxTemp}°C)
                    </option>
                  ))}
                </select>
              </div>

              {/* Temperature */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase text-dark dark:text-white">
                  Recorded Temperature (°C) <span className="text-red">*</span>
                </label>
                <input
                  type="number"
                  step="0.1"
                  required
                  placeholder="e.g. -1.5"
                  value={temp}
                  onChange={(e) => setTemp(e.target.value)}
                  className="w-full rounded-[7px] border-[1.5px] border-stroke bg-transparent px-3 py-2 text-sm text-dark outline-none transition focus:border-primary dark:border-dark-3 dark:text-white"
                />
              </div>

              {/* Humidity */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase text-dark dark:text-white">
                  Recorded Humidity (%) <span className="text-red">*</span>
                </label>
                <input
                  type="number"
                  step="1"
                  required
                  placeholder="e.g. 85"
                  value={humidity}
                  onChange={(e) => setHumidity(e.target.value)}
                  className="w-full rounded-[7px] border-[1.5px] border-stroke bg-transparent px-3 py-2 text-sm text-dark outline-none transition focus:border-primary dark:border-dark-3 dark:text-white"
                />
              </div>

              {/* Submit Buttons */}
              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="w-1/2 border border-stroke text-dark hover:bg-gray-2 dark:border-dark-3 dark:text-white dark:hover:bg-dark-2 py-2.5 rounded-lg font-medium text-sm transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-1/2 bg-primary hover:bg-primary/95 text-white py-2.5 rounded-lg font-medium text-sm transition"
                >
                  Log Telemetry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
