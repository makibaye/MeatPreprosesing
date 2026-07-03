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

interface TreatmentLog {
  id: string;
  medication: string;
  dosage: string;
  date: string;
  admin: string;
  withdrawalDays: number;
  withdrawalEndDate: string;
  status: string;
}

export default function TreatmentLogsPage() {
  const [cattleList, setCattleList] = useState<Cattle[]>([]);
  const [treatments, setTreatments] = useState<TreatmentLog[]>([]);
  const [vetsList, setVetsList] = useState<{ id: string; name: string; role: string }[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Form states
  const [selectedCattleId, setSelectedCattleId] = useState("");
  const [medication, setMedication] = useState("");
  const [dosage, setDosage] = useState("");
  const [withdrawalDays, setWithdrawalDays] = useState("");
  const [admin, setAdmin] = useState("");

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

    // Load treatments
    const savedTreatments = localStorage.getItem("cattle_treatments");
    if (savedTreatments) {
      try {
        setTreatments(JSON.parse(savedTreatments));
      } catch (e) {
        console.error(e);
      }
    }

    // Load staff/vets
    const savedStaff = localStorage.getItem("system_staff");
    if (savedStaff) {
      try {
        const parsed = JSON.parse(savedStaff);
        const vets = parsed.filter((s: any) => s.role === "Veterinarian");
        setVetsList(vets);
        if (vets.length > 0) {
          setAdmin(vets[0].name);
        }
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const handleAddTreatment = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!selectedCattleId || !medication || !dosage || !admin || withdrawalDays === "") {
      setErrorMsg("All fields are required.");
      return;
    }

    const days = parseInt(withdrawalDays, 10);
    if (isNaN(days) || days < 0) {
      setErrorMsg("Withdrawal period must be a non-negative number.");
      return;
    }

    const selectedCattle = cattleList.find((c) => c.id === selectedCattleId);
    if (!selectedCattle) {
      setErrorMsg("Selected cattle not found.");
      return;
    }

    // Calculate Withdrawal End Date
    const today = new Date();
    const endDate = new Date(today);
    endDate.setDate(today.getDate() + days);
    const endDateStr = endDate.toISOString().split("T")[0];

    const hasHold = days > 0;
    const withdrawalStatus = hasHold ? "Active Hold" : "Cleared";

    const newTreatment: TreatmentLog = {
      id: selectedCattleId,
      medication,
      dosage,
      date: today.toISOString().split("T")[0],
      admin,
      withdrawalDays: days,
      withdrawalEndDate: endDateStr,
      status: withdrawalStatus,
    };

    const updatedTreatments = [newTreatment, ...treatments];
    setTreatments(updatedTreatments);
    localStorage.setItem("cattle_treatments", JSON.stringify(updatedTreatments));

    // Update cattle status in registry to Quarantine if they have an active withdrawal hold
    const updatedCattleList = cattleList.map((c) => {
      if (c.id === selectedCattleId) {
        return {
          ...c,
          status: hasHold ? "Quarantine" : c.status,
          lastCheck: today.toISOString().split("T")[0],
        };
      }
      return c;
    });

    setCattleList(updatedCattleList);
    localStorage.setItem("cattle_registry", JSON.stringify(updatedCattleList));

    // Close and reset
    setIsModalOpen(false);
    setMedication("");
    setDosage("");
    setWithdrawalDays("");
    setAdmin("");
  };

  return (
    <>
      <Breadcrumb pageName="Treatment Logs" />

      <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-dark dark:text-white">
            Medication & Vaccine Log
          </h3>
          {cattleList.length > 0 && (
            <button
              onClick={() => {
                setSelectedCattleId(cattleList[0].id);
                setIsModalOpen(true);
              }}
              className="bg-primary hover:bg-primary/95 text-white px-4 py-2 rounded-lg font-medium text-sm transition"
            >
              Add Treatment Entry
            </button>
          )}
        </div>

        {cattleList.length === 0 ? (
          <div className="rounded-lg bg-orange-500/10 p-6 text-center text-orange-500 font-medium">
            No active cattle found in registry. Please register cattle in the{" "}
            <a href="/animals/registry" className="underline font-bold hover:text-orange-600">
              Herd Registry
            </a>{" "}
            first before recording treatments.
          </div>
        ) : (
          <div className="max-w-full overflow-x-auto">
            <table className="w-full table-auto">
              <thead>
                <tr className="bg-gray-2 text-left dark:bg-dark-2">
                  <th className="px-4 py-4 font-medium text-dark dark:text-white">Animal ID</th>
                  <th className="px-4 py-4 font-medium text-dark dark:text-white">Medication / Vaccine</th>
                  <th className="px-4 py-4 font-medium text-dark dark:text-white">Dosage</th>
                  <th className="px-4 py-4 font-medium text-dark dark:text-white">Administered Date</th>
                  <th className="px-4 py-4 font-medium text-dark dark:text-white">Veterinarian</th>
                  <th className="px-4 py-4 font-medium text-dark dark:text-white">Withdrawal Hold (End)</th>
                  <th className="px-4 py-4 font-medium text-dark dark:text-white">Withdrawal Status</th>
                </tr>
              </thead>
              <tbody>
                {treatments.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-8 text-center text-dark-6">
                      No treatments recorded yet. Click "Add Treatment Entry" to add logs.
                    </td>
                  </tr>
                ) : (
                  treatments.map((t, idx) => (
                    <tr key={idx} className="border-b border-stroke dark:border-dark-3">
                      <td className="px-4 py-4 text-dark dark:text-white font-medium">{t.id}</td>
                      <td className="px-4 py-4 text-dark-6">{t.medication}</td>
                      <td className="px-4 py-4 text-dark-6">{t.dosage}</td>
                      <td className="px-4 py-4 text-dark-6">{t.date}</td>
                      <td className="px-4 py-4 text-dark-6">{t.admin}</td>
                      <td className="px-4 py-4 text-dark-6">
                        {t.withdrawalDays > 0 ? `${t.withdrawalDays} Days (${t.withdrawalEndDate})` : "None"}
                      </td>
                      <td className="px-4 py-4">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            t.status === "Cleared"
                              ? "bg-green/10 text-green"
                              : "bg-orange-500/10 text-orange-500"
                          }`}
                        >
                          {t.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add Treatment Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="relative w-full max-w-md rounded-[10px] bg-white p-6 shadow-2 dark:bg-gray-dark md:p-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-dark dark:text-white">Record Treatment Entry</h3>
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

            <form onSubmit={handleAddTreatment} className="space-y-4">
              {/* Select Cattle */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase text-dark dark:text-white">
                  Select Animal ID / Tag <span className="text-red">*</span>
                </label>
                <select
                  value={selectedCattleId}
                  onChange={(e) => setSelectedCattleId(e.target.value)}
                  className="w-full rounded-[7px] border-[1.5px] border-stroke bg-transparent px-3 py-2 text-sm text-dark outline-none transition focus:border-primary dark:border-dark-3 dark:text-white dark:bg-dark-2"
                >
                  {cattleList.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.id} ({c.breed})
                    </option>
                  ))}
                </select>
              </div>

              {/* Medication/Vaccine Name */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase text-dark dark:text-white">
                  Medication / Vaccine Name <span className="text-red">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Penicillin, Bovi-Shield"
                  value={medication}
                  onChange={(e) => setMedication(e.target.value)}
                  className="w-full rounded-[7px] border-[1.5px] border-stroke bg-transparent px-3 py-2 text-sm text-dark outline-none transition focus:border-primary dark:border-dark-3 dark:text-white"
                />
              </div>

              {/* Dosage */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase text-dark dark:text-white">
                  Dosage <span className="text-red">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 20ml, 2ml"
                  value={dosage}
                  onChange={(e) => setDosage(e.target.value)}
                  className="w-full rounded-[7px] border-[1.5px] border-stroke bg-transparent px-3 py-2 text-sm text-dark outline-none transition focus:border-primary dark:border-dark-3 dark:text-white"
                />
              </div>

              {/* Withdrawal Period (Days) */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase text-dark dark:text-white">
                  Withdrawal Period (Days) <span className="text-red">*</span>
                </label>
                <input
                  type="number"
                  required
                  placeholder="e.g. 10 (use 0 for no hold)"
                  value={withdrawalDays}
                  onChange={(e) => setWithdrawalDays(e.target.value)}
                  className="w-full rounded-[7px] border-[1.5px] border-stroke bg-transparent px-3 py-2 text-sm text-dark outline-none transition focus:border-primary dark:border-dark-3 dark:text-white"
                />
              </div>

              {/* Administering Veterinarian */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase text-dark dark:text-white">
                  Administering Veterinarian <span className="text-red">*</span>
                </label>
                {vetsList.length === 0 ? (
                  <div className="text-xs text-orange-500 font-medium bg-orange-500/10 p-2 rounded-lg">
                    No veterinarians registered. Please register a veterinarian in{" "}
                    <a href="/team" className="underline font-bold hover:text-orange-600">
                      Staff Management
                    </a>{" "}
                    first.
                  </div>
                ) : (
                  <select
                    value={admin}
                    onChange={(e) => setAdmin(e.target.value)}
                    className="w-full rounded-[7px] border-[1.5px] border-stroke bg-transparent px-3 py-2 text-sm text-dark outline-none transition focus:border-primary dark:border-dark-3 dark:text-white dark:bg-dark-2"
                  >
                    {vetsList.map((vet) => (
                      <option key={vet.id} value={vet.name}>
                        {vet.name}
                      </option>
                    ))}
                  </select>
                )}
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
                  Record Treatment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
