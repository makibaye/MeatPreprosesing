"use client";

import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { useState, useEffect } from "react";

interface Cattle {
  id: string;
  breed: string;
  sex: string;
  dob: string;
  weight: string;
  status: string;
  lastCheck: string;
  sireId?: string;
  damId?: string;
  penLocation?: string;
  attachmentName?: string;
}

const initialCattleList: Cattle[] = [];

export default function HerdRegistryPage() {
  const [cattleList, setCattleList] = useState<Cattle[]>(initialCattleList);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCattle, setEditingCattle] = useState<Cattle | null>(null);
  const [detailCattle, setDetailCattle] = useState<Cattle | null>(null);
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("cattle_registry");
    if (saved) {
      try {
        setCattleList(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  // Form states
  const [newId, setNewId] = useState("");
  const [breed, setBreed] = useState("");
  const [sex, setSex] = useState("Male");
  const [dob, setDob] = useState("");
  const [weight, setWeight] = useState("");
  const [status, setStatus] = useState("Active");
  const [sireId, setSireId] = useState("");
  const [damId, setDamId] = useState("");
  const [penLocation, setPenLocation] = useState("");
  const [attachment, setAttachment] = useState<File | null>(null);

  const resetForm = () => {
    setNewId("");
    setBreed("");
    setSex("Male");
    setDob("");
    setWeight("");
    setStatus("Active");
    setSireId("");
    setDamId("");
    setPenLocation("");
    setAttachment(null);
    setErrorMsg("");
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    // Validate Required Fields
    if (!newId || !breed || !dob || !weight || !status) {
      setErrorMsg("Please fill in all required fields.");
      return;
    }

    // Validate Unique Tag ID
    if (!editingCattle) {
      const exists = cattleList.some((c) => c.id.toUpperCase() === newId.toUpperCase());
      if (exists) {
        setErrorMsg(`Animal ID "${newId}" already exists. Tag numbers must be unique.`);
        return;
      }
    } else {
      const exists = cattleList.some((c) => c.id.toUpperCase() === newId.toUpperCase() && c.id !== editingCattle.id);
      if (exists) {
        setErrorMsg(`Animal ID "${newId}" already exists. Tag numbers must be unique.`);
        return;
      }
    }

    const updatedCattle: Cattle = {
      id: newId,
      breed,
      sex,
      dob,
      weight: `${weight} kg`,
      status,
      lastCheck: editingCattle ? editingCattle.lastCheck : new Date().toISOString().split("T")[0],
      sireId: sireId || undefined,
      damId: damId || undefined,
      penLocation: penLocation || undefined,
      attachmentName: attachment ? attachment.name : (editingCattle?.attachmentName || undefined),
    };

    const newList = editingCattle
      ? cattleList.map((c) => (c.id === editingCattle.id ? updatedCattle : c))
      : [updatedCattle, ...cattleList];

    setCattleList(newList);
    localStorage.setItem("cattle_registry", JSON.stringify(newList));
    setIsModalOpen(false);
    resetForm();
    setEditingCattle(null);
  };

  const openEditModal = (cattle: Cattle) => {
    setEditingCattle(cattle);
    setNewId(cattle.id);
    setBreed(cattle.breed);
    setSex(cattle.sex);
    setDob(cattle.dob);
    setWeight(cattle.weight.replace(" kg", ""));
    setStatus(cattle.status);
    setSireId(cattle.sireId || "");
    setDamId(cattle.damId || "");
    setPenLocation(cattle.penLocation || "");
    setIsModalOpen(true);
    setActiveMenuId(null);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this cattle record?")) {
      const newList = cattleList.filter((c) => c.id !== id);
      setCattleList(newList);
      localStorage.setItem("cattle_registry", JSON.stringify(newList));
      setActiveMenuId(null);
    }
  };

  return (
    <>
      <Breadcrumb pageName="Herd Registry" />

      <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-dark dark:text-white">Active Livestock Registry</h3>
          <button
            onClick={() => {
              setEditingCattle(null);
              resetForm();
              setIsModalOpen(true);
            }}
            className="bg-primary hover:bg-primary/95 text-white px-4 py-2 rounded-lg font-medium text-sm transition"
          >
            Register New Cattle
          </button>
        </div>

        <div className="max-w-full overflow-x-auto">
          <table className="w-full table-auto">
            <thead>
              <tr className="bg-gray-2 text-left dark:bg-dark-2">
                <th className="px-4 py-4 font-medium text-dark dark:text-white">Animal ID</th>
                <th className="px-4 py-4 font-medium text-dark dark:text-white">Breed</th>
                <th className="px-4 py-4 font-medium text-dark dark:text-white">Sex</th>
                <th className="px-4 py-4 font-medium text-dark dark:text-white">Current Weight</th>
                <th className="px-4 py-4 font-medium text-dark dark:text-white">Location</th>
                <th className="px-4 py-4 font-medium text-dark dark:text-white">Status</th>
                <th className="px-4 py-4 font-medium text-dark dark:text-white">Last Check-In</th>
                <th className="px-4 py-4 font-medium text-dark dark:text-white text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {cattleList.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-4 py-8 text-center text-dark-6">
                    No cattle registered yet. Click "Register New Cattle" to get started.
                  </td>
                </tr>
              ) : (
                cattleList.map((cattle) => (
                  <tr key={cattle.id} className="border-b border-stroke dark:border-dark-3">
                    <td className="px-4 py-4 text-dark dark:text-white font-medium">{cattle.id}</td>
                    <td className="px-4 py-4 text-dark-6">{cattle.breed}</td>
                    <td className="px-4 py-4 text-dark-6">{cattle.sex}</td>
                    <td className="px-4 py-4 text-dark-6">{cattle.weight}</td>
                    <td className="px-4 py-4 text-dark-6">{cattle.penLocation || "-"}</td>
                    <td className="px-4 py-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          cattle.status === "Active"
                            ? "bg-green/10 text-green"
                            : cattle.status === "Quarantine"
                            ? "bg-orange-500/10 text-orange-500"
                            : "bg-red/10 text-red"
                        }`}
                      >
                        {cattle.status}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-dark-6">{cattle.lastCheck}</td>
                    <td className="px-4 py-4 text-right relative">
                      <button
                        onClick={() => setActiveMenuId(activeMenuId === cattle.id ? null : cattle.id)}
                        className="text-dark-6 hover:text-dark dark:hover:text-white p-1"
                      >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM18 10a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                      </button>

                      {activeMenuId === cattle.id && (
                        <div className="absolute right-4 mt-1 w-32 rounded-md bg-white shadow-lg ring-1 ring-black/5 dark:bg-dark-2 z-[99] border border-stroke dark:border-dark-3 text-left">
                          <div className="py-1">
                            <button
                              onClick={() => {
                                setDetailCattle(cattle);
                                setActiveMenuId(null);
                              }}
                              className="block w-full px-4 py-2 text-sm text-dark hover:bg-gray-2 dark:text-white dark:hover:bg-dark-3 text-left"
                            >
                              Detail
                            </button>
                            <button
                              onClick={() => openEditModal(cattle)}
                              className="block w-full px-4 py-2 text-sm text-dark hover:bg-gray-2 dark:text-white dark:hover:bg-dark-3 text-left"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDelete(cattle.id)}
                              className="block w-full px-4 py-2 text-sm text-red hover:bg-red/5 text-left"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Registration / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="relative w-full max-w-lg rounded-[10px] bg-white p-6 shadow-2 dark:bg-gray-dark md:p-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-dark dark:text-white">
                {editingCattle ? "Edit Cattle Details" : "Register New Cattle"}
              </h3>
              <button
                onClick={() => {
                  setIsModalOpen(false);
                  resetForm();
                  setEditingCattle(null);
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

            <form onSubmit={handleRegister} className="space-y-4">
              {/* Row 1: Animal ID (Required) & Breed (Required) */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase text-dark dark:text-white">
                    Animal ID / Tag <span className="text-red">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. CTL-2026-006"
                    value={newId}
                    onChange={(e) => setNewId(e.target.value)}
                    className="w-full rounded-[7px] border-[1.5px] border-stroke bg-transparent px-3 py-2 text-sm text-dark outline-none transition focus:border-primary dark:border-dark-3 dark:text-white"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase text-dark dark:text-white">
                    Breed <span className="text-red">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Angus"
                    value={breed}
                    onChange={(e) => setBreed(e.target.value)}
                    className="w-full rounded-[7px] border-[1.5px] border-stroke bg-transparent px-3 py-2 text-sm text-dark outline-none transition focus:border-primary dark:border-dark-3 dark:text-white"
                  />
                </div>
              </div>

              {/* Row 2: Sex (Required) & Date of Birth (Required) */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase text-dark dark:text-white">
                    Sex <span className="text-red">*</span>
                  </label>
                  <select
                    value={sex}
                    onChange={(e) => setSex(e.target.value)}
                    className="w-full rounded-[7px] border-[1.5px] border-stroke bg-transparent px-3 py-2 text-sm text-dark outline-none transition focus:border-primary dark:border-dark-3 dark:text-white dark:bg-dark-2"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase text-dark dark:text-white">
                    Date of Birth <span className="text-red">*</span>
                  </label>
                  <input
                    type="date"
                    required
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    className="w-full rounded-[7px] border-[1.5px] border-stroke bg-transparent px-3 py-2 text-sm text-dark outline-none transition focus:border-primary dark:border-dark-3 dark:text-white"
                  />
                </div>
              </div>

              {/* Row 3: Weight (Required) & Status (Required) */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase text-dark dark:text-white">
                    Weight (kg) <span className="text-red">*</span>
                  </label>
                  <input
                    type="number"
                    required
                    placeholder="e.g. 600"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    className="w-full rounded-[7px] border-[1.5px] border-stroke bg-transparent px-3 py-2 text-sm text-dark outline-none transition focus:border-primary dark:border-dark-3 dark:text-white"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase text-dark dark:text-white">
                    Status <span className="text-red">*</span>
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full rounded-[7px] border-[1.5px] border-stroke bg-transparent px-3 py-2 text-sm text-dark outline-none transition focus:border-primary dark:border-dark-3 dark:text-white dark:bg-dark-2"
                  >
                    <option value="Active">Active</option>
                    <option value="Quarantine">Quarantine</option>
                    <option value="Sold">Sold</option>
                    <option value="Culled">Culled</option>
                    <option value="Processed">Processed</option>
                  </select>
                </div>
              </div>

              {/* Optional Section Divider */}
              <div className="border-t border-stroke my-3 pt-3 dark:border-dark-3">
                <span className="text-xs font-bold text-dark-6 uppercase tracking-wider">
                  Optional Lineage & Location Info
                </span>
              </div>

              {/* Row 4: Sire ID (Optional) & Dam ID (Optional) */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-dark dark:text-white">
                    Sire ID (Sire Tag)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. CTL-2024-S01"
                    value={sireId}
                    onChange={(e) => setSireId(e.target.value)}
                    className="w-full rounded-[7px] border-[1.5px] border-stroke bg-transparent px-3 py-2 text-sm text-dark outline-none transition focus:border-primary dark:border-dark-3 dark:text-white"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-dark dark:text-white">
                    Dam ID (Dam Tag)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. CTL-2024-D02"
                    value={damId}
                    onChange={(e) => setDamId(e.target.value)}
                    className="w-full rounded-[7px] border-[1.5px] border-stroke bg-transparent px-3 py-2 text-sm text-dark outline-none transition focus:border-primary dark:border-dark-3 dark:text-white"
                  />
                </div>
              </div>

              {/* Row 5: Pen Location (Optional) & Attachment (Optional) */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-dark dark:text-white">
                    Pen / Location
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Pen B"
                    value={penLocation}
                    onChange={(e) => setPenLocation(e.target.value)}
                    className="w-full rounded-[7px] border-[1.5px] border-stroke bg-transparent px-3 py-2 text-sm text-dark outline-none transition focus:border-primary dark:border-dark-3 dark:text-white"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-dark dark:text-white">
                    Photo / Document
                  </label>
                  <input
                    type="file"
                    onChange={(e) => setAttachment(e.target.files ? e.target.files[0] : null)}
                    className="w-full text-xs text-dark-6 file:mr-2 file:py-1 file:px-2 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20"
                  />
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setIsModalOpen(false);
                    resetForm();
                    setEditingCattle(null);
                  }}
                  className="w-1/2 border border-stroke text-dark hover:bg-gray-2 dark:border-dark-3 dark:text-white dark:hover:bg-dark-2 py-2.5 rounded-lg font-medium text-sm transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-1/2 bg-primary hover:bg-primary/95 text-white py-2.5 rounded-lg font-medium text-sm transition"
                >
                  {editingCattle ? "Save Changes" : "Register"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {detailCattle && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="relative w-full max-w-md rounded-[10px] bg-white p-6 shadow-2 dark:bg-gray-dark md:p-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-dark dark:text-white">Cattle Detail Profile</h3>
              <button
                onClick={() => setDetailCattle(null)}
                className="text-dark-6 hover:text-dark dark:hover:text-white text-xl"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3.5">
              <div className="flex justify-between border-b pb-2 border-stroke dark:border-dark-3">
                <span className="text-sm font-semibold text-dark-6">Animal ID / Tag:</span>
                <span className="text-sm font-bold text-dark dark:text-white">{detailCattle.id}</span>
              </div>
              <div className="flex justify-between border-b pb-2 border-stroke dark:border-dark-3">
                <span className="text-sm font-semibold text-dark-6">Breed:</span>
                <span className="text-sm text-dark dark:text-white">{detailCattle.breed}</span>
              </div>
              <div className="flex justify-between border-b pb-2 border-stroke dark:border-dark-3">
                <span className="text-sm font-semibold text-dark-6">Sex:</span>
                <span className="text-sm text-dark dark:text-white">{detailCattle.sex}</span>
              </div>
              <div className="flex justify-between border-b pb-2 border-stroke dark:border-dark-3">
                <span className="text-sm font-semibold text-dark-6">Date of Birth:</span>
                <span className="text-sm text-dark dark:text-white">{detailCattle.dob}</span>
              </div>
              <div className="flex justify-between border-b pb-2 border-stroke dark:border-dark-3">
                <span className="text-sm font-semibold text-dark-6">Current Weight:</span>
                <span className="text-sm text-dark dark:text-white">{detailCattle.weight}</span>
              </div>
              <div className="flex justify-between border-b pb-2 border-stroke dark:border-dark-3">
                <span className="text-sm font-semibold text-dark-6">Pen / Location:</span>
                <span className="text-sm text-dark dark:text-white">{detailCattle.penLocation || "-"}</span>
              </div>
              <div className="flex justify-between border-b pb-2 border-stroke dark:border-dark-3">
                <span className="text-sm font-semibold text-dark-6">Status:</span>
                <span className="text-sm text-dark dark:text-white">{detailCattle.status}</span>
              </div>
              <div className="flex justify-between border-b pb-2 border-stroke dark:border-dark-3">
                <span className="text-sm font-semibold text-dark-6">Sire ID (Sire Tag):</span>
                <span className="text-sm text-dark dark:text-white">{detailCattle.sireId || "-"}</span>
              </div>
              <div className="flex justify-between border-b pb-2 border-stroke dark:border-dark-3">
                <span className="text-sm font-semibold text-dark-6">Dam ID (Dam Tag):</span>
                <span className="text-sm text-dark dark:text-white">{detailCattle.damId || "-"}</span>
              </div>
              {detailCattle.attachmentName && (
                <div className="flex justify-between border-b pb-2 border-stroke dark:border-dark-3">
                  <span className="text-sm font-semibold text-dark-6">Attached File:</span>
                  <span className="text-sm text-primary underline truncate max-w-[200px]" title={detailCattle.attachmentName}>
                    {detailCattle.attachmentName}
                  </span>
                </div>
              )}
              <div className="flex justify-between pb-2">
                <span className="text-sm font-semibold text-dark-6">Last Check-In:</span>
                <span className="text-sm text-dark dark:text-white">{detailCattle.lastCheck}</span>
              </div>
            </div>

            <button
              onClick={() => setDetailCattle(null)}
              className="mt-6 w-full bg-primary hover:bg-primary/95 text-white py-2.5 rounded-lg font-medium text-sm transition"
            >
              Close Details
            </button>
          </div>
        </div>
      )}
    </>
  );
}
