"use client";

import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { useState, useEffect } from "react";

interface ProcessedCattle {
  id: string;
  breed: string;
  weight: string; // Live weight
  status: string;
}

interface YieldRecord {
  cattleId: string;
  liveWeight: number;
  carcassWeight: number;
  dressingPercentage: string;
  chuckCuts: string;
  ribCuts: string;
  loinCuts: string;
  roundCuts: string;
  date: string;
}

export default function YieldCalculatorPage() {
  const [processedCattleList, setProcessedCattleList] = useState<ProcessedCattle[]>([]);
  const [yieldRecords, setYieldRecords] = useState<YieldRecord[]>([]);

  // Form states
  const [selectedCattleId, setSelectedCattleId] = useState("");
  const [liveWeight, setLiveWeight] = useState("");
  const [carcassWeight, setCarcassWeight] = useState("");

  // Calculation results
  const [dressingPercentage, setDressingPercentage] = useState<number | null>(null);
  const [chuckYield, setChuckYield] = useState<number | null>(null);
  const [ribYield, setRibYield] = useState<number | null>(null);
  const [loinYield, setLoinYield] = useState<number | null>(null);
  const [roundYield, setRoundYield] = useState<number | null>(null);

  useEffect(() => {
    // Load cattle
    const savedCattle = localStorage.getItem("cattle_registry");
    if (savedCattle) {
      try {
        const parsed = JSON.parse(savedCattle);
        // Find processed cattle
        const processed = parsed.filter((c: any) => c.status === "Processed");
        setProcessedCattleList(processed);
        if (processed.length > 0) {
          setSelectedCattleId(processed[0].id);
          setLiveWeight(processed[0].weight.replace(" kg", ""));
        }
      } catch (e) {
        console.error(e);
      }
    }

    // Load saved yield records
    const savedYields = localStorage.getItem("slaughter_yields");
    if (savedYields) {
      try {
        setYieldRecords(JSON.parse(savedYields));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const handleSelectCattle = (id: string) => {
    setSelectedCattleId(id);
    const c = processedCattleList.find((item) => item.id === id);
    if (c) {
      setLiveWeight(c.weight.replace(" kg", ""));
    }
    // Reset outputs
    setDressingPercentage(null);
  };

  const calculateYields = () => {
    const live = parseFloat(liveWeight);
    const carcass = parseFloat(carcassWeight);

    if (isNaN(live) || isNaN(carcass) || live <= 0 || carcass <= 0) {
      alert("Please enter valid weights.");
      return;
    }

    if (carcass > live) {
      alert("Carcass weight cannot exceed live weight.");
      return;
    }

    // Formulas
    const dp = (carcass / live) * 100;
    setDressingPercentage(dp);

    // Yield distributions based on Hot Carcass Weight (HCW)
    setChuckYield(carcass * 0.26);
    setRibYield(carcass * 0.095);
    setLoinYield(carcass * 0.172);
    setRoundYield(carcass * 0.225);
  };

  const handleSaveRecord = () => {
    if (dressingPercentage === null || chuckYield === null || ribYield === null || loinYield === null || roundYield === null) {
      alert("Please calculate yields first.");
      return;
    }

    const newRecord: YieldRecord = {
      cattleId: selectedCattleId,
      liveWeight: parseFloat(liveWeight),
      carcassWeight: parseFloat(carcassWeight),
      dressingPercentage: `${dressingPercentage.toFixed(2)}%`,
      chuckCuts: `${chuckYield.toFixed(1)} kg`,
      ribCuts: `${ribYield.toFixed(1)} kg`,
      loinCuts: `${loinYield.toFixed(1)} kg`,
      roundCuts: `${roundYield.toFixed(1)} kg`,
      date: new Date().toISOString().split("T")[0],
    };

    const updated = [newRecord, ...yieldRecords];
    setYieldRecords(updated);
    localStorage.setItem("slaughter_yields", JSON.stringify(updated));

    // Reset Form
    setCarcassWeight("");
    setDressingPercentage(null);
  };

  return (
    <>
      <Breadcrumb pageName="Yield Calculator" />

      {processedCattleList.length === 0 ? (
        <div className="rounded-lg bg-orange-500/10 p-6 text-center text-orange-500 font-medium mb-10">
          No processed cattle available. Please confirm slaughter processing for animal(s) on the{" "}
          <a href="/slaughter/schedule" className="underline font-bold hover:text-orange-600">
            Slaughter Schedule
          </a>{" "}
          first.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-9 lg:grid-cols-2 mb-10">
          {/* Calculator Inputs */}
          <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark">
            <h3 className="text-xl font-bold text-dark dark:text-white mb-6 font-semibold">Carcass Yield Estimator</h3>

            <div className="space-y-4">
              {/* Select Cattle ID */}
              <div>
                <label className="mb-2.5 block text-sm font-medium text-dark dark:text-white">
                  Select Processed Cattle ID
                </label>
                <select
                  value={selectedCattleId}
                  onChange={(e) => handleSelectCattle(e.target.value)}
                  className="w-full rounded-[7px] border-[1.5px] border-stroke bg-transparent px-5 py-3 text-dark outline-none transition focus:border-primary dark:border-dark-3 dark:text-white dark:bg-dark-2"
                >
                  {processedCattleList.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.id} ({c.breed})
                    </option>
                  ))}
                </select>
              </div>

              {/* Live Weight */}
              <div>
                <label className="mb-2.5 block text-sm font-medium text-dark dark:text-white">
                  Live Animal Weight (kg)
                </label>
                <input
                  type="number"
                  disabled
                  value={liveWeight}
                  className="w-full rounded-[7px] border-[1.5px] border-stroke bg-gray-2 px-5 py-3 text-dark-6 outline-none dark:border-dark-3 dark:bg-dark-2"
                />
              </div>

              {/* Carcass Weight */}
              <div>
                <label className="mb-2.5 block text-sm font-medium text-dark dark:text-white">
                  Hot Carcass Weight (HCW) (kg) <span className="text-red">*</span>
                </label>
                <input
                  type="number"
                  required
                  placeholder="e.g. 380"
                  value={carcassWeight}
                  onChange={(e) => setCarcassWeight(e.target.value)}
                  className="w-full rounded-[7px] border-[1.5px] border-stroke bg-transparent px-5 py-3 text-dark outline-none transition focus:border-primary active:border-primary dark:border-dark-3 dark:text-white"
                />
              </div>

              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={calculateYields}
                  className="w-1/2 bg-primary hover:bg-primary/95 text-white py-3 rounded-lg font-medium transition"
                >
                  Calculate Yields
                </button>
                <button
                  type="button"
                  onClick={handleSaveRecord}
                  disabled={dressingPercentage === null}
                  className="w-1/2 bg-green hover:bg-green/90 text-white py-3 rounded-lg font-medium transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Save Yield Record
                </button>
              </div>
            </div>
          </div>

          {/* Calculator Results */}
          <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold text-dark dark:text-white mb-2">Calculated Cut Breakdown</h3>
              <p className="text-dark-6 text-sm mb-6">
                Based on Hot Carcass Weight (HCW) primal cuts formulas:
              </p>

              {dressingPercentage === null ? (
                <div className="py-8 text-center text-dark-6 text-sm italic">
                  Enter carcass weight and click "Calculate Yields" to see cut estimates.
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex justify-between border-b pb-2 border-stroke dark:border-dark-3">
                    <span className="text-sm font-semibold text-dark-6">Dressing Percentage:</span>
                    <span className="text-sm font-bold text-primary">{dressingPercentage.toFixed(2)} %</span>
                  </div>
                  <div className="flex justify-between border-b pb-2 border-stroke dark:border-dark-3 text-dark-6">
                    <span>Chuck Cuts (26%):</span>
                    <span className="font-bold text-dark dark:text-white">{chuckYield?.toFixed(1)} kg</span>
                  </div>
                  <div className="flex justify-between border-b pb-2 border-stroke dark:border-dark-3 text-dark-6">
                    <span>Rib Cuts (9.5%):</span>
                    <span className="font-bold text-dark dark:text-white">{ribYield?.toFixed(1)} kg</span>
                  </div>
                  <div className="flex justify-between border-b pb-2 border-stroke dark:border-dark-3 text-dark-6">
                    <span>Loin Cuts (17.2%):</span>
                    <span className="font-bold text-dark dark:text-white">{loinYield?.toFixed(1)} kg</span>
                  </div>
                  <div className="flex justify-between pb-2 text-dark-6">
                    <span>Round Cuts (22.5%):</span>
                    <span className="font-bold text-dark dark:text-white">{roundYield?.toFixed(1)} kg</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* History Log Table */}
      <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark">
        <h3 className="text-xl font-bold text-dark dark:text-white mb-6">Yield Recording History</h3>

        <div className="max-w-full overflow-x-auto">
          <table className="w-full table-auto">
            <thead>
              <tr className="bg-gray-2 text-left dark:bg-dark-2">
                <th className="px-4 py-4 font-medium text-dark dark:text-white">Cattle ID</th>
                <th className="px-4 py-4 font-medium text-dark dark:text-white">Live Weight</th>
                <th className="px-4 py-4 font-medium text-dark dark:text-white">Carcass Weight</th>
                <th className="px-4 py-4 font-medium text-dark dark:text-white">Dressing %</th>
                <th className="px-4 py-4 font-medium text-dark dark:text-white">Chuck (26%)</th>
                <th className="px-4 py-4 font-medium text-dark dark:text-white">Loin (17.2%)</th>
                <th className="px-4 py-4 font-medium text-dark dark:text-white">Logged Date</th>
              </tr>
            </thead>
            <tbody>
              {yieldRecords.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-dark-6">
                    No yield records saved yet.
                  </td>
                </tr>
              ) : (
                yieldRecords.map((r, idx) => (
                  <tr key={idx} className="border-b border-stroke dark:border-dark-3">
                    <td className="px-4 py-4 text-dark dark:text-white font-medium">{r.cattleId}</td>
                    <td className="px-4 py-4 text-dark-6">{r.liveWeight} kg</td>
                    <td className="px-4 py-4 text-dark-6">{r.carcassWeight} kg</td>
                    <td className="px-4 py-4 font-bold text-primary">{r.dressingPercentage}</td>
                    <td className="px-4 py-4 text-dark-6">{r.chuckCuts}</td>
                    <td className="px-4 py-4 text-dark-6">{r.loinCuts}</td>
                    <td className="px-4 py-4 text-dark-6">{r.date}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
