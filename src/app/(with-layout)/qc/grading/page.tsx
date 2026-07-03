"use client";

import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { useState, useEffect } from "react";

interface YieldRecord {
  cattleId: string;
  carcassWeight: number;
}

interface GradingRecord {
  carcassId: string;
  hotWeight: string;
  marbling: string;
  grade: string;
  ribbonColor: string;
  date: string;
}

export default function CarcassGradingPage() {
  const [unassignedCarcasses, setUnassignedCarcasses] = useState<YieldRecord[]>([]);
  const [gradingList, setGradingList] = useState<GradingRecord[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Form states
  const [selectedCarcassId, setSelectedCarcassId] = useState("");
  const [marbling, setMarbling] = useState("Moderate");
  const [fatCover, setFatCover] = useState("");

  useEffect(() => {
    // Load calculated yields (carcasses) from localStorage
    const savedYields = localStorage.getItem("slaughter_yields");
    let yields: YieldRecord[] = [];
    if (savedYields) {
      try {
        yields = JSON.parse(savedYields);
      } catch (e) {
        console.error(e);
      }
    }

    // Load grading records
    const savedGrading = localStorage.getItem("carcass_grading");
    let gradings: GradingRecord[] = [];
    if (savedGrading) {
      try {
        gradings = JSON.parse(savedGrading);
        setGradingList(gradings);
      } catch (e) {
        console.error(e);
      }
    }

    // Filter out carcasses that have already been graded
    const gradedIds = gradings.map((g) => g.carcassId);
    const pending = yields.filter((y) => !gradedIds.includes(y.cattleId));
    setUnassignedCarcasses(pending);
    if (pending.length > 0) {
      setSelectedCarcassId(pending[0].cattleId);
    }
  }, []);

  const handleGradeCarcass = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!selectedCarcassId || !marbling || !fatCover) {
      setErrorMsg("All fields are required.");
      return;
    }

    const fat = parseFloat(fatCover);
    if (isNaN(fat) || fat < 0) {
      setErrorMsg("Fat cover must be a positive number.");
      return;
    }

    const carcass = unassignedCarcasses.find((y) => y.cattleId === selectedCarcassId);
    if (!carcass) {
      setErrorMsg("Selected carcass not found.");
      return;
    }

    // Determine USDA Grade and Ribbon based on marbling and fat cover
    let grade = "USDA Select";
    let ribbonColor = "Green";

    if (marbling === "Slightly Abundant" || marbling === "Abundant") {
      grade = "USDA Prime";
      ribbonColor = "Gold";
    } else if (marbling === "Moderate" || marbling === "Slightly Moderate") {
      grade = "USDA Choice";
      ribbonColor = "Blue";
    }

    const newGrading: GradingRecord = {
      carcassId: selectedCarcassId,
      hotWeight: `${carcass.carcassWeight} kg`,
      marbling,
      grade,
      ribbonColor,
      date: new Date().toISOString().split("T")[0],
    };

    const updated = [newGrading, ...gradingList];
    setGradingList(updated);
    localStorage.setItem("carcass_grading", JSON.stringify(updated));

    // Remove from unassigned
    const remaining = unassignedCarcasses.filter((y) => y.cattleId !== selectedCarcassId);
    setUnassignedCarcasses(remaining);
    if (remaining.length > 0) {
      setSelectedCarcassId(remaining[0].cattleId);
    } else {
      setSelectedCarcassId("");
    }

    // Reset Form
    setMarbling("Moderate");
    setFatCover("");
    setIsModalOpen(false);
  };

  return (
    <>
      <Breadcrumb pageName="Carcass Grading" />

      <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-dark dark:text-white">Carcass Grading Records</h3>
          {unassignedCarcasses.length > 0 && (
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-primary hover:bg-primary/95 text-white px-4 py-2 rounded-lg font-medium text-sm transition"
            >
              Grade Carcass
            </button>
          )}
        </div>

        {gradingList.length === 0 && unassignedCarcasses.length === 0 ? (
          <div className="rounded-lg bg-orange-500/10 p-6 text-center text-orange-500 font-medium">
            No carcasses pending or graded. Please record hot carcass weight in the{" "}
            <a href="/slaughter/yield" className="underline font-bold hover:text-orange-600">
              Yield Calculator
            </a>{" "}
            first.
          </div>
        ) : (
          <div className="max-w-full overflow-x-auto">
            <table className="w-full table-auto">
              <thead>
                <tr className="bg-gray-2 text-left dark:bg-dark-2">
                  <th className="px-4 py-4 font-medium text-dark dark:text-white">Carcass ID</th>
                  <th className="px-4 py-4 font-medium text-dark dark:text-white">Hot Carcass Weight (HCW)</th>
                  <th className="px-4 py-4 font-medium text-dark dark:text-white">Marbling Score</th>
                  <th className="px-4 py-4 font-medium text-dark dark:text-white">Assigned Grade</th>
                  <th className="px-4 py-4 font-medium text-dark dark:text-white">Ribbon Designation</th>
                  <th className="px-4 py-4 font-medium text-dark dark:text-white">Graded Date</th>
                </tr>
              </thead>
              <tbody>
                {gradingList.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-8 text-center text-dark-6">
                      No carcasses graded yet. Click "Grade Carcass" to assign grades.
                    </td>
                  </tr>
                ) : (
                  gradingList.map((g, idx) => (
                    <tr key={idx} className="border-b border-stroke dark:border-dark-3">
                      <td className="px-4 py-4 text-dark dark:text-white font-medium">{g.carcassId}</td>
                      <td className="px-4 py-4 text-dark-6">{g.hotWeight}</td>
                      <td className="px-4 py-4 text-dark-6">{g.marbling}</td>
                      <td className="px-4 py-4">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            g.grade.includes("Prime")
                              ? "bg-green/10 text-green"
                              : g.grade.includes("Choice")
                              ? "bg-blue-500/10 text-blue-500"
                              : "bg-gray-500/10 text-gray-500"
                          }`}
                        >
                          {g.grade}
                        </span>
                      </td>
                      <td className="px-4 py-4 font-medium text-dark dark:text-white">{g.ribbonColor}</td>
                      <td className="px-4 py-4 text-dark-6">{g.date}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Grade Carcass Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="relative w-full max-w-md rounded-[10px] bg-white p-6 shadow-2 dark:bg-gray-dark md:p-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-dark dark:text-white">Assign Carcass Quality Grade</h3>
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

            <form onSubmit={handleGradeCarcass} className="space-y-4">
              {/* Select Carcass ID */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase text-dark dark:text-white">
                  Select Pending Carcass ID <span className="text-red">*</span>
                </label>
                <select
                  value={selectedCarcassId}
                  onChange={(e) => setSelectedCarcassId(e.target.value)}
                  className="w-full rounded-[7px] border-[1.5px] border-stroke bg-transparent px-3 py-2 text-sm text-dark outline-none transition focus:border-primary dark:border-dark-3 dark:text-white dark:bg-dark-2"
                >
                  {unassignedCarcasses.map((y) => (
                    <option key={y.cattleId} value={y.cattleId}>
                      {y.cattleId} (HCW: {y.carcassWeight} kg)
                    </option>
                  ))}
                </select>
              </div>

              {/* Marbling Score */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase text-dark dark:text-white">
                  Marbling Score <span className="text-red">*</span>
                </label>
                <select
                  value={marbling}
                  onChange={(e) => setMarbling(e.target.value)}
                  className="w-full rounded-[7px] border-[1.5px] border-stroke bg-transparent px-3 py-2 text-sm text-dark outline-none transition focus:border-primary dark:border-dark-3 dark:text-white dark:bg-dark-2"
                >
                  <option value="Abundant">Abundant (Prime)</option>
                  <option value="Slightly Abundant">Slightly Abundant (Prime)</option>
                  <option value="Moderate">Moderate (Choice)</option>
                  <option value="Slightly Moderate">Slightly Moderate (Choice)</option>
                  <option value="Slight">Slight (Select)</option>
                  <option value="Traces">Traces (Select)</option>
                </select>
              </div>

              {/* Fat Cover */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase text-dark dark:text-white">
                  Fat Cover Thickness (mm) <span className="text-red">*</span>
                </label>
                <input
                  type="number"
                  required
                  placeholder="e.g. 8.5"
                  value={fatCover}
                  onChange={(e) => setFatCover(e.target.value)}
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
                  Certify Grade
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
