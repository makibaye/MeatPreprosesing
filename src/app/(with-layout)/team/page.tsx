"use client";

import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { useState, useEffect } from "react";

interface Staff {
  id: string;
  name: string;
  role: string;
  email: string;
  phone: string;
  status: string;
}

const defaultStaff: Staff[] = [];

export default function StaffManagementPage() {
  const [staffList, setStaffList] = useState<Staff[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Form states
  const [name, setName] = useState("");
  const [role, setRole] = useState("Veterinarian");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("system_staff");
    if (saved) {
      try {
        setStaffList(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    } else {
      setStaffList([]);
      localStorage.setItem("system_staff", JSON.stringify([]));
    }
  }, []);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!name || !role || !email || !phone) {
      setErrorMsg("All fields are required.");
      return;
    }

    const newId = `STF-00${staffList.length + 1}`;
    const newStaff: Staff = {
      id: newId,
      name,
      role,
      email,
      phone,
      status: "Active",
    };

    const updated = [newStaff, ...staffList];
    setStaffList(updated);
    localStorage.setItem("system_staff", JSON.stringify(updated));

    // Reset form
    setName("");
    setRole("Veterinarian");
    setEmail("");
    setPhone("");
    setIsModalOpen(false);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to remove this staff member?")) {
      const updated = staffList.filter((s) => s.id !== id);
      setStaffList(updated);
      localStorage.setItem("system_staff", JSON.stringify(updated));
    }
  };

  return (
    <>
      <Breadcrumb pageName="Staff Management" />

      <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-dark dark:text-white">Registered Operations Staff</h3>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-primary hover:bg-primary/95 text-white px-4 py-2 rounded-lg font-medium text-sm transition"
          >
            Register New Staff
          </button>
        </div>

        <div className="max-w-full overflow-x-auto">
          <table className="w-full table-auto">
            <thead>
              <tr className="bg-gray-2 text-left dark:bg-dark-2">
                <th className="px-4 py-4 font-medium text-dark dark:text-white">ID</th>
                <th className="px-4 py-4 font-medium text-dark dark:text-white">Name</th>
                <th className="px-4 py-4 font-medium text-dark dark:text-white">Role</th>
                <th className="px-4 py-4 font-medium text-dark dark:text-white">Email Address</th>
                <th className="px-4 py-4 font-medium text-dark dark:text-white">Phone Number</th>
                <th className="px-4 py-4 font-medium text-dark dark:text-white">Status</th>
                <th className="px-4 py-4 font-medium text-dark dark:text-white text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {staffList.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-dark-6">
                    No staff members registered. Click "Register New Staff" to add members.
                  </td>
                </tr>
              ) : (
                staffList.map((staff) => (
                  <tr key={staff.id} className="border-b border-stroke dark:border-dark-3">
                    <td className="px-4 py-4 text-dark dark:text-white font-medium">{staff.id}</td>
                    <td className="px-4 py-4 text-dark dark:text-white font-medium">{staff.name}</td>
                    <td className="px-4 py-4 text-dark-6">{staff.role}</td>
                    <td className="px-4 py-4 text-dark-6">{staff.email}</td>
                    <td className="px-4 py-4 text-dark-6">{staff.phone}</td>
                    <td className="px-4 py-4">
                      <span className="inline-flex rounded-full bg-green/10 text-green px-2.5 py-0.5 text-xs font-semibold">
                        {staff.status}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-right">
                      <button
                        onClick={() => handleDelete(staff.id)}
                        className="text-red hover:underline text-sm font-medium"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Register Staff Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="relative w-full max-w-md rounded-[10px] bg-white p-6 shadow-2 dark:bg-gray-dark md:p-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-dark dark:text-white">Register New Operations Staff</h3>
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

            <form onSubmit={handleRegister} className="space-y-4">
              {/* Name */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase text-dark dark:text-white">
                  Full Name <span className="text-red">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Dr. Arthur"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-[7px] border-[1.5px] border-stroke bg-transparent px-3 py-2 text-sm text-dark outline-none transition focus:border-primary dark:border-dark-3 dark:text-white"
                />
              </div>

              {/* Role */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase text-dark dark:text-white">
                  Role <span className="text-red">*</span>
                </label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full rounded-[7px] border-[1.5px] border-stroke bg-transparent px-3 py-2 text-sm text-dark outline-none transition focus:border-primary dark:border-dark-3 dark:text-white dark:bg-dark-2"
                >
                  <option value="Veterinarian">Veterinarian</option>
                  <option value="Farm Worker">Farm Worker</option>
                  <option value="Herdsman">Herdsman</option>
                  <option value="Breeding Officer">Breeding Officer</option>
                  <option value="Plant Manager">Plant Manager</option>
                  <option value="Butcher">Butcher / Processing Staff</option>
                  <option value="QC Inspector">QC Inspector</option>
                  <option value="Warehouse Manager">Warehouse Manager</option>
                </select>
              </div>

              {/* Email */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase text-dark dark:text-white">
                  Email Address <span className="text-red">*</span>
                </label>
                <input
                  type="email"
                  required
                  placeholder="e.g. arthur@meatprocessing.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-[7px] border-[1.5px] border-stroke bg-transparent px-3 py-2 text-sm text-dark outline-none transition focus:border-primary dark:border-dark-3 dark:text-white"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase text-dark dark:text-white">
                  Phone Number <span className="text-red">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. +1 (555) 019-2834"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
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
                  Register Staff
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
