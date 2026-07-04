"use client";

import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { useState } from "react";
import { toast } from "sonner";

interface RolePermission {
  resource: string;
  actions: string[];
}

interface RoleItem {
  name: string;
  description: string;
  permissions: RolePermission[];
}

const initialRoles: RoleItem[] = [
  {
    name: "admin",
    description: "Full system control with read, write, update, delete permissions on all modules.",
    permissions: [
      { resource: "user", actions: ["read", "create", "update:own", "update:any", "delete"] },
      { resource: "content", actions: ["read", "create", "update", "delete"] },
      { resource: "settings", actions: ["read", "create", "update", "delete"] },
      { resource: "adminPanel", actions: ["read", "create", "update", "delete", "access"] },
    ],
  },
  {
    name: "farm-manager",
    description: "Oversees farm operations, herd growth, breeding schedules, and approves logs.",
    permissions: [
      { resource: "user", actions: ["read"] },
      { resource: "content", actions: ["read", "create", "update"] },
    ],
  },
  {
    name: "veterinarian",
    description: "Records clinical observations, treatments, and regulates medicine withdrawal holds.",
    permissions: [
      { resource: "user", actions: ["read"] },
      { resource: "content", actions: ["read", "create", "update"] },
    ],
  },
  {
    name: "plant-manager",
    description: "Coordinates processing schedules, carcass yields, and manages plant operations.",
    permissions: [
      { resource: "user", actions: ["read"] },
      { resource: "content", actions: ["read", "create", "update", "delete"] },
    ],
  },
  {
    name: "qc-inspector",
    description: "Certifies carcass grading, monitors cold-chain temperature telemetry, and verifies pre-slaughter check sheets.",
    permissions: [
      { resource: "user", actions: ["read"] },
      { resource: "content", actions: ["read", "create", "update"] },
    ],
  },
  {
    name: "warehouse-manager",
    description: "Manages cold storage warehouse inventory levels, stocking, and shipments.",
    permissions: [
      { resource: "user", actions: ["read"] },
      { resource: "content", actions: ["read", "create", "update"] },
    ],
  },
  {
    name: "sales-officer",
    description: "Tracks sales orders, retail dispatch logs, customer transactions, and invoices.",
    permissions: [
      { resource: "user", actions: ["read"] },
      { resource: "content", actions: ["read", "create", "update"] },
    ],
  },
  {
    name: "compliance-officer",
    description: "Manages regulatory compliance standards, certification audits, and logs audits.",
    permissions: [
      { resource: "user", actions: ["read"] },
      { resource: "content", actions: ["read", "create", "update"] },
      { resource: "settings", actions: ["read"] },
    ],
  },
  {
    name: "editor",
    description: "General staff role with standard editing access on cattle records and daily schedules.",
    permissions: [
      { resource: "user", actions: ["read", "update:own"] },
      { resource: "content", actions: ["read", "create", "update"] },
    ],
  },
  {
    name: "viewer",
    description: "Read-only access to view daily reports and lookup traceability chains.",
    permissions: [
      { resource: "user", actions: ["read"] },
      { resource: "content", actions: ["read"] },
    ],
  },
];

export default function RolesPage() {
  const [roles, setRoles] = useState<RoleItem[]>(initialRoles);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newRoleName, setNewRoleName] = useState("");
  const [newRoleDesc, setNewRoleDesc] = useState("");

  const handleCreateRole = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRoleName || !newRoleDesc) {
      toast.error("Please fill in all fields");
      return;
    }

    const nameLower = newRoleName.trim().toLowerCase();
    if (roles.some((r) => r.name === nameLower)) {
      toast.error("Role already exists");
      return;
    }

    const newRole: RoleItem = {
      name: nameLower,
      description: newRoleDesc,
      permissions: [
        { resource: "user", actions: ["read"] },
        { resource: "content", actions: ["read"] },
      ],
    };

    setRoles([...roles, newRole]);
    toast.success("Role created successfully! (Stored locally/mocked)");
    setNewRoleName("");
    setNewRoleDesc("");
    setIsModalOpen(false);
  };

  return (
    <div className="mx-auto max-w-7xl">
      <Breadcrumb pageName="Role Management" />

      <div className="mb-6 flex justify-between items-center">
        <h2 className="text-xl font-semibold text-dark dark:text-white">System Access Roles</h2>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2.5 rounded-lg bg-primary py-3 px-6 font-medium text-white hover:bg-opacity-90"
        >
          Add New Role
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {roles.map((role) => (
          <div
            key={role.name}
            className="rounded-lg border border-stroke bg-white p-6 shadow-default dark:border-dark-3 dark:bg-gray-dark flex flex-col justify-between"
          >
            <div>
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-dark dark:text-white capitalize">
                  {role.name}
                </h3>
                <span className="inline-flex rounded-full bg-primary/10 py-1 px-3 text-xs font-medium text-primary">
                  {role.permissions.length} Modules
                </span>
              </div>
              <p className="text-sm text-dark-6 dark:text-dark-5 mb-6 leading-relaxed">
                {role.description}
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-xs text-dark dark:text-white uppercase tracking-wider mb-3">
                Resource Permissions
              </h4>
              <div className="space-y-3">
                {role.permissions.map((perm) => (
                  <div key={perm.resource} className="flex justify-between items-center text-xs">
                    <span className="text-dark-5 font-medium">{perm.resource}:</span>
                    <div className="flex flex-wrap gap-1.5 justify-end">
                      {perm.actions.map((act) => (
                        <span
                          key={act}
                          className="rounded bg-gray-2 dark:bg-dark-2 px-2 py-0.5 font-mono text-[10px] text-dark-6 dark:text-dark-4"
                        >
                          {act}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-999 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-lg bg-white p-8 dark:bg-gray-dark">
            <h3 className="mb-6 text-xl font-semibold text-dark dark:text-white">Create Custom Role</h3>
            <form onSubmit={handleCreateRole}>
              <div className="mb-4">
                <label className="mb-2.5 block font-medium text-dark dark:text-white">Role Name</label>
                <input
                  type="text"
                  placeholder="e.g. veterinarian-editor"
                  value={newRoleName}
                  onChange={(e) => setNewRoleName(e.target.value)}
                  className="w-full rounded-lg border border-stroke bg-transparent py-3 px-5 text-dark outline-none transition focus:border-primary active:border-primary dark:border-dark-3 dark:bg-transparent dark:text-white"
                  required
                />
              </div>

              <div className="mb-6">
                <label className="mb-2.5 block font-medium text-dark dark:text-white">Description</label>
                <textarea
                  rows={4}
                  placeholder="Explain role capabilities"
                  value={newRoleDesc}
                  onChange={(e) => setNewRoleDesc(e.target.value)}
                  className="w-full rounded-lg border border-stroke bg-transparent py-3 px-5 text-dark outline-none transition focus:border-primary active:border-primary dark:border-dark-3 dark:bg-transparent dark:text-white"
                  required
                />
              </div>

              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="w-1/2 rounded-lg border border-stroke py-3 font-medium text-dark hover:bg-gray-50 dark:border-dark-3 dark:text-white dark:hover:bg-dark-2"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-1/2 rounded-lg bg-primary py-3 font-medium text-white hover:bg-opacity-90"
                >
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
