"use client";

import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { useState, useEffect } from "react";

interface Cattle {
  id: string;
  breed: string;
  weight: string;
  status: string;
  lastCheck: string;
}

interface SlaughterRun {
  batchId: string;
  date: string;
  headCount: number;
  cattleIds: string[];
  plant: string;
  status: "Scheduled" | "Completed";
}

export default function SlaughterSchedulePage() {
  const [cattleList, setCattleList] = useState<Cattle[]>([]);
  const [scheduleList, setScheduleList] = useState<SlaughterRun[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Form states
  const [batchId, setBatchId] = useState("");
  const [date, setDate] = useState("");
  const [plant, setPlant] = useState("Main Processing Plant");
  const [selectedCattleIds, setSelectedCattleIds] = useState<string[]>([]);

  // Load data on mount
  useEffect(() => {
    // Load registered cattle
    const savedCattle = localStorage.getItem("cattle_registry");
    if (savedCattle) {
      try {
        setCattleList(JSON.parse(savedCattle));
      } catch (e) {
        console.error(e);
      }
    }

    // Load slaughter schedules
    const savedSchedules = localStorage.getItem("slaughter_schedules");
    if (savedSchedules) {
      try {
        setScheduleList(JSON.parse(savedSchedules));
      } catch (e) {
        console.error(e);
      }
    }

    // Auto-generate Batch ID
    const todayStr = new Date().toISOString().split("T")[0].replace(/-/g, "");
    setBatchId(`BAT-${todayStr}-01`);
  }, []);

  const handleCreateRun = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!batchId || !date || !plant || selectedCattleIds.length === 0) {
      setErrorMsg("Please fill in all fields and select at least one eligible animal.");
      return;
    }

    // Check if batchId is unique
    const exists = scheduleList.some((s) => s.batchId.toUpperCase() === batchId.toUpperCase());
    if (exists) {
      setErrorMsg(`Batch ID "${batchId}" already exists.`);
      return;
    }

    // Check for quarantine holds on selected cattle
    const quarantined = selectedCattleIds.some((id) => {
      const c = cattleList.find((item) => item.id === id);
      return c?.status === "Quarantine";
    });
    if (quarantined) {
      setErrorMsg("Cannot schedule: One or more selected animals are in Quarantine hold.");
      return;
    }

    const newRun: SlaughterRun = {
      batchId,
      date,
      headCount: selectedCattleIds.length,
      cattleIds: selectedCattleIds,
      plant,
      status: "Scheduled",
    };

    const updated = [newRun, ...scheduleList];
    setScheduleList(updated);
    localStorage.setItem("slaughter_schedules", JSON.stringify(updated));

    // Reset Form
    setSelectedCattleIds([]);
    setIsModalOpen(false);
    // Auto-generate next Batch ID
    const todayStr = new Date().toISOString().split("T")[0].replace(/-/g, "");
    setBatchId(`BAT-${todayStr}-0${updated.length + 1}`);
  };

  const handleCompleteRun = (run: SlaughterRun) => {
    // Confirm processing and lock animal profiles to 'Processed'
    if (confirm(`Confirm processing for Batch ${run.batchId}? All associated animal profiles will be locked to 'Processed'.`)) {
      const updatedSchedules = scheduleList.map((s) => {
        if (s.batchId === run.batchId) {
          return { ...s, status: "Completed" as const };
        }
        return s;
      });
      setScheduleList(updatedSchedules);
      localStorage.setItem("slaughter_schedules", JSON.stringify(updatedSchedules));

      // Update cattle status to Processed in registry
      const updatedCattleList = cattleList.map((c) => {
        if (run.cattleIds.includes(c.id)) {
          return { ...c, status: "Processed", lastCheck: new Date().toISOString().split("T")[0] };
        }
        return c;
      });
      setCattleList(updatedCattleList);
      localStorage.setItem("cattle_registry", JSON.stringify(updatedCattleList));
    }
  };

  const toggleCattleSelection = (id: string) => {
    setSelectedCattleIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Filter eligible cattle (not processed, not quarantined, and weight check)
  const eligibleCattle = cattleList.filter((c) => c.status === "Active");
  const quarantinedCattle = cattleList.filter((c) => c.status === "Quarantine");

  return (
    <>
      <Breadcrumb pageName="Slaughter Schedule" />

      <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-dark dark:text-white">Planned Slaughter Runs</h3>
          {cattleList.length > 0 && (
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-primary hover:bg-primary/95 text-white px-4 py-2 rounded-lg font-medium text-sm transition"
            >
              Schedule Slaughter Run
            </button>
          )}
        </div>

        {cattleList.length === 0 ? (
          <div className="rounded-lg bg-orange-500/10 p-6 text-center text-orange-500 font-medium">
            No active cattle found in registry. Please register cattle in the{" "}
            <a href="/animals/registry" className="underline font-bold hover:text-orange-600">
              Herd Registry
            </a>{" "}
            first.
          </div>
        ) : (
          <div className="max-w-full overflow-x-auto">
            <table className="w-full table-auto">
              <thead>
                <tr className="bg-gray-2 text-left dark:bg-dark-2">
                  <th className="px-4 py-4 font-medium text-dark dark:text-white">Batch ID</th>
                  <th className="px-4 py-4 font-medium text-dark dark:text-white">Scheduled Date</th>
                  <th className="px-4 py-4 font-medium text-dark dark:text-white">Head Count</th>
                  <th className="px-4 py-4 font-medium text-dark dark:text-white">Processor Plant</th>
                  <th className="px-4 py-4 font-medium text-dark dark:text-white">Status</th>
                  <th className="px-4 py-4 font-medium text-dark dark:text-white text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {scheduleList.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-8 text-center text-dark-6">
                      No runs scheduled yet. Click "Schedule Slaughter Run" to plan a batch.
                    </td>
                  </tr>
                ) : (
                  scheduleList.map((s, idx) => (
                    <tr key={idx} className="border-b border-stroke dark:border-dark-3">
                      <td className="px-4 py-4 text-dark dark:text-white font-medium">{s.batchId}</td>
                      <td className="px-4 py-4 text-dark-6">{s.date}</td>
                      <td className="px-4 py-4 text-dark-6">
                        <span title={s.cattleIds.join(", ")} className="cursor-help underline decoration-dotted">
                          {s.headCount} Heads
                        </span>
                      </td>
                      <td className="px-4 py-4 text-dark-6">{s.plant}</td>
                      <td className="px-4 py-4">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            s.status === "Completed"
                              ? "bg-green/10 text-green"
                              : "bg-orange-500/10 text-orange-500"
                          }`}
                        >
                          {s.status}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-right">
                        {s.status === "Scheduled" && (
                          <button
                            onClick={() => handleCompleteRun(s)}
                            className="bg-green hover:bg-green/90 text-white px-3 py-1 rounded text-xs font-medium transition"
                          >
                            Confirm Processing
                          </button>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Schedule Slaughter Run Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="relative w-full max-w-lg rounded-[10px] bg-white p-6 shadow-2 dark:bg-gray-dark md:p-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-dark dark:text-white">Schedule Slaughter Run</h3>
              <button
                onClick={() => {
                  setIsModalOpen(false);
                  setSelectedCattleIds([]);
                }}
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

            <form onSubmit={handleCreateRun} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                {/* Batch ID */}
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase text-dark dark:text-white">
                    Batch ID <span className="text-red">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={batchId}
                    onChange={(e) => setBatchId(e.target.value)}
                    className="w-full rounded-[7px] border-[1.5px] border-stroke bg-transparent px-3 py-2 text-sm text-dark outline-none transition focus:border-primary dark:border-dark-3 dark:text-white"
                  />
                </div>

                {/* Date */}
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase text-dark dark:text-white">
                    Scheduled Date <span className="text-red">*</span>
                  </label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded-[7px] border-[1.5px] border-stroke bg-transparent px-3 py-2 text-sm text-dark outline-none transition focus:border-primary dark:border-dark-3 dark:text-white"
                  />
                </div>
              </div>

              {/* Plant Assignment */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase text-dark dark:text-white">
                  Processor / Plant <span className="text-red">*</span>
                </label>
                <select
                  value={plant}
                  onChange={(e) => setPlant(e.target.value)}
                  className="w-full rounded-[7px] border-[1.5px] border-stroke bg-transparent px-3 py-2 text-sm text-dark outline-none transition focus:border-primary dark:border-dark-3 dark:text-white dark:bg-dark-2"
                >
                  <option value="Main Processing Plant">Main Processing Plant</option>
                  <option value="Cold Storage Facility A">Cold Storage Facility A</option>
                  <option value="Regional Abbatoir B">Regional Abbatoir B</option>
                </select>
              </div>

              {/* Select Eligible Cattle */}
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase text-dark dark:text-white">
                  Select Eligible Cattle <span className="text-red">*</span>
                </label>

                {eligibleCattle.length === 0 ? (
                  <div className="text-xs text-orange-500 font-medium bg-orange-500/10 p-3 rounded-lg mb-2">
                    No eligible cattle available (must have Active status).
                  </div>
                ) : (
                  <div className="max-h-40 overflow-y-auto border border-stroke rounded-[7px] p-3 space-y-2 dark:border-dark-3">
                    {eligibleCattle.map((c) => (
                      <label key={c.id} className="flex items-center gap-2 text-sm text-dark dark:text-white cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedCattleIds.includes(c.id)}
                          onChange={() => toggleCattleSelection(c.id)}
                          className="rounded text-primary focus:ring-primary size-4"
                        />
                        <span>
                          {c.id} ({c.breed}) - {c.weight}
                        </span>
                      </label>
                    ))}
                  </div>
                )}

                {/* Display Blocked Cattle for Transparency */}
                {quarantinedCattle.length > 0 && (
                  <div className="mt-3">
                    <span className="text-[11px] font-semibold text-red uppercase tracking-wider block mb-1">
                      Medication Holds (Quarantine - Blocked)
                    </span>
                    <div className="max-h-24 overflow-y-auto border border-red/20 bg-red/5 rounded-[7px] p-2 space-y-1">
                      {quarantinedCattle.map((c) => (
                        <div key={c.id} className="text-xs text-red/80 flex justify-between">
                          <span>{c.id} ({c.breed})</span>
                          <span>Active Hold</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Submit Buttons */}
              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setIsModalOpen(false);
                    setSelectedCattleIds([]);
                  }}
                  className="w-1/2 border border-stroke text-dark hover:bg-gray-2 dark:border-dark-3 dark:text-white dark:hover:bg-dark-2 py-2.5 rounded-lg font-medium text-sm transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={selectedCattleIds.length === 0}
                  className="w-1/2 bg-primary hover:bg-primary/95 text-white py-2.5 rounded-lg font-medium text-sm transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Schedule
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
