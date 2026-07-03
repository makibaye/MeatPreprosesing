"use client";

import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { useState, useEffect } from "react";

interface Cattle {
  id: string;
  breed: string;
  weight: string;
  sex: string;
  dob: string;
  status: string;
  lastCheck: string;
}

interface GrowthLog {
  id: string;
  breed: string;
  startWeight: string;
  endWeight: string;
  adg: string;
  period: string;
  date: string;
}

export default function GrowthLogsPage() {
  const [cattleList, setCattleList] = useState<Cattle[]>([]);
  const [growthLogs, setGrowthLogs] = useState<GrowthLog[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Form states
  const [selectedCattleId, setSelectedCattleId] = useState("");
  const [startWeight, setStartWeight] = useState("");
  const [endWeight, setEndWeight] = useState("");
  const [periodDays, setPeriodDays] = useState("");

  // Load data on mount
  useEffect(() => {
    // Load registered cattle
    const savedCattle = localStorage.getItem("cattle_registry");
    if (savedCattle) {
      try {
        const parsed = JSON.parse(savedCattle);
        setCattleList(parsed);
        if (parsed.length > 0) {
          setSelectedCattleId(parsed[0].id);
        }
      } catch (e) {
        console.error(e);
      }
    }

    // Load growth logs
    const savedLogs = localStorage.getItem("cattle_growth_logs");
    if (savedLogs) {
      try {
        setGrowthLogs(JSON.parse(savedLogs));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const handleAddLog = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!selectedCattleId || !startWeight || !endWeight || !periodDays) {
      setErrorMsg("All fields are required.");
      return;
    }

    const start = parseFloat(startWeight);
    const end = parseFloat(endWeight);
    const days = parseInt(periodDays, 10);

    if (isNaN(start) || isNaN(end) || isNaN(days) || days <= 0) {
      setErrorMsg("Please enter valid positive numbers.");
      return;
    }

    if (end < start) {
      setErrorMsg("Current weight must be greater than or equal to initial weight.");
      return;
    }

    const selectedCattle = cattleList.find((c) => c.id === selectedCattleId);
    if (!selectedCattle) {
      setErrorMsg("Selected cattle not found.");
      return;
    }

    // Calculate ADG (Average Daily Gain)
    const adgVal = ((end - start) / days).toFixed(2);

    const newLog: GrowthLog = {
      id: selectedCattleId,
      breed: selectedCattle.breed,
      startWeight: `${start} kg`,
      endWeight: `${end} kg`,
      adg: `${adgVal} kg/day`,
      period: `${days} Days`,
      date: new Date().toISOString().split("T")[0],
    };

    const updatedLogs = [newLog, ...growthLogs];
    setGrowthLogs(updatedLogs);
    localStorage.setItem("cattle_growth_logs", JSON.stringify(updatedLogs));

    // Update weight and lastCheck in cattle registry
    const updatedCattleList = cattleList.map((c) => {
      if (c.id === selectedCattleId) {
        return {
          ...c,
          weight: `${end} kg`,
          lastCheck: new Date().toISOString().split("T")[0],
        };
      }
      return c;
    });

    setCattleList(updatedCattleList);
    localStorage.setItem("cattle_registry", JSON.stringify(updatedCattleList));

    // Close and reset
    setIsModalOpen(false);
    setStartWeight("");
    setEndWeight("");
    setPeriodDays("");
  };

  const handleSelectCattle = (id: string) => {
    setSelectedCattleId(id);
    const c = cattleList.find((item) => item.id === id);
    if (c) {
      // Pre-fill initial weight with the cow's current weight
      setStartWeight(c.weight.replace(" kg", ""));
    }
  };

  return (
    <>
      <Breadcrumb pageName="Growth Logs (ADG)" />

      <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-dark dark:text-white">
            Average Daily Gain (ADG) Tracking
          </h3>
          {cattleList.length > 0 && (
            <button
              onClick={() => {
                // Initialize startWeight with first cattle's current weight
                const first = cattleList[0];
                setSelectedCattleId(first.id);
                setStartWeight(first.weight.replace(" kg", ""));
                setIsModalOpen(true);
              }}
              className="bg-primary hover:bg-primary/95 text-white px-4 py-2 rounded-lg font-medium text-sm transition"
            >
              Add Growth Entry
            </button>
          )}
        </div>

        {cattleList.length === 0 ? (
          <div className="rounded-lg bg-orange-500/10 p-6 text-center text-orange-500 font-medium">
            No active cattle found in registry. Please register cattle in the{" "}
            <a href="/animals/registry" className="underline font-bold hover:text-orange-600">
              Herd Registry
            </a>{" "}
            first before tracking growth logs.
          </div>
        ) : (
          <div className="max-w-full overflow-x-auto">
            <table className="w-full table-auto">
              <thead>
                <tr className="bg-gray-2 text-left dark:bg-dark-2">
                  <th className="px-4 py-4 font-medium text-dark dark:text-white">Animal ID</th>
                  <th className="px-4 py-4 font-medium text-dark dark:text-white">Breed</th>
                  <th className="px-4 py-4 font-medium text-dark dark:text-white">Initial Weight</th>
                  <th className="px-4 py-4 font-medium text-dark dark:text-white">Current Weight</th>
                  <th className="px-4 py-4 font-medium text-dark dark:text-white">
                    ADG (Average Daily Gain)
                  </th>
                  <th className="px-4 py-4 font-medium text-dark dark:text-white">Tracking Period</th>
                  <th className="px-4 py-4 font-medium text-dark dark:text-white">Logged Date</th>
                </tr>
              </thead>
              <tbody>
                {growthLogs.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-8 text-center text-dark-6">
                      No growth logs recorded yet. Click "Add Growth Entry" to record weights.
                    </td>
                  </tr>
                ) : (
                  growthLogs.map((log, idx) => (
                    <tr key={idx} className="border-b border-stroke dark:border-dark-3">
                      <td className="px-4 py-4 text-dark dark:text-white font-medium">{log.id}</td>
                      <td className="px-4 py-4 text-dark-6">{log.breed}</td>
                      <td className="px-4 py-4 text-dark-6">{log.startWeight}</td>
                      <td className="px-4 py-4 text-dark-6">{log.endWeight}</td>
                      <td className="px-4 py-4 font-bold text-green">{log.adg}</td>
                      <td className="px-4 py-4 text-dark-6">{log.period}</td>
                      <td className="px-4 py-4 text-dark-6">{log.date}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add Growth Log Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="relative w-full max-w-md rounded-[10px] bg-white p-6 shadow-2 dark:bg-gray-dark md:p-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-dark dark:text-white">Add Growth Log Entry</h3>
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

            <form onSubmit={handleAddLog} className="space-y-4">
              {/* Select Cattle */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase text-dark dark:text-white">
                  Select Animal ID / Tag <span className="text-red">*</span>
                </label>
                <select
                  value={selectedCattleId}
                  onChange={(e) => handleSelectCattle(e.target.value)}
                  className="w-full rounded-[7px] border-[1.5px] border-stroke bg-transparent px-3 py-2 text-sm text-dark outline-none transition focus:border-primary dark:border-dark-3 dark:text-white dark:bg-dark-2"
                >
                  {cattleList.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.id} ({c.breed}) - Cur: {c.weight}
                    </option>
                  ))}
                </select>
              </div>

              {/* Initial Weight */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase text-dark dark:text-white">
                  Initial Weight (kg) <span className="text-red">*</span>
                </label>
                <input
                  type="number"
                  required
                  placeholder="e.g. 500"
                  value={startWeight}
                  onChange={(e) => setStartWeight(e.target.value)}
                  className="w-full rounded-[7px] border-[1.5px] border-stroke bg-transparent px-3 py-2 text-sm text-dark outline-none transition focus:border-primary dark:border-dark-3 dark:text-white"
                />
              </div>

              {/* Current Weight */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase text-dark dark:text-white">
                  Current Weight (kg) <span className="text-red">*</span>
                </label>
                <input
                  type="number"
                  required
                  placeholder="e.g. 550"
                  value={endWeight}
                  onChange={(e) => setEndWeight(e.target.value)}
                  className="w-full rounded-[7px] border-[1.5px] border-stroke bg-transparent px-3 py-2 text-sm text-dark outline-none transition focus:border-primary dark:border-dark-3 dark:text-white"
                />
              </div>

              {/* Period Days */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase text-dark dark:text-white">
                  Tracking Period (Days) <span className="text-red">*</span>
                </label>
                <input
                  type="number"
                  required
                  placeholder="e.g. 30"
                  value={periodDays}
                  onChange={(e) => setPeriodDays(e.target.value)}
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
                  Record Log
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
