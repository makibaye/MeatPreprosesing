"use client";

import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { useState } from "react";

interface PermissionDef {
  resource: string;
  description: string;
  operations: string[];
}

const initialPermissions: PermissionDef[] = [
  {
    resource: "user",
    description: "System user profiles, account creation, role assignments, and ban states.",
    operations: ["read", "create", "update:own", "update:any", "delete"],
  },
  {
    resource: "content",
    description: "Operational logs, herd profiles, growth charts, treatments, and slaughter sheets.",
    operations: ["read", "create", "update", "delete"],
  },
  {
    resource: "settings",
    description: "Global configurations, environment vars, database settings, and system values.",
    operations: ["read", "update"],
  },
  {
    resource: "adminPanel",
    description: "Permission to access the core admin analytics, developer utilities, and user logs.",
    operations: ["access"],
  },
];

export default function PermissionsPage() {
  const [permissions] = useState<PermissionDef[]>(initialPermissions);

  return (
    <div className="mx-auto max-w-7xl">
      <Breadcrumb pageName="Access Control Permissions" />

      <div className="mb-6 flex flex-col gap-2.5">
        <h2 className="text-xl font-semibold text-dark dark:text-white">Resource Permissions</h2>
        <p className="text-sm text-dark-6 dark:text-dark-5">
          A dictionary of all configurable system resources and their associated CRUD operations.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        <div className="rounded-lg border border-stroke bg-white shadow-default dark:border-dark-3 dark:bg-gray-dark p-6">
          <h3 className="text-lg font-bold text-dark dark:text-white mb-6">Permission Definitions</h3>
          <div className="space-y-6">
            {permissions.map((perm) => (
              <div
                key={perm.resource}
                className="flex flex-col md:flex-row md:items-center justify-between border-b border-stroke dark:border-dark-3 pb-6 last:border-0 last:pb-0 gap-4"
              >
                <div className="max-w-xl">
                  <span className="inline-block font-mono text-sm bg-primary/10 text-primary px-2.5 py-1 rounded font-semibold mb-2 capitalize">
                    {perm.resource}
                  </span>
                  <p className="text-sm text-dark-6 dark:text-dark-5 leading-relaxed">
                    {perm.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {perm.operations.map((op) => (
                    <span
                      key={op}
                      className="rounded bg-success/15 px-3 py-1 text-xs font-semibold text-success capitalize"
                    >
                      {op}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-stroke bg-white shadow-default dark:border-dark-3 dark:bg-gray-dark p-6">
          <h3 className="text-lg font-bold text-dark dark:text-white mb-4">Access Matrix</h3>
          <p className="text-sm text-dark-6 dark:text-dark-5 mb-6">
            Quick reference overview of role mappings to resources.
          </p>
          <div className="max-w-full overflow-x-auto">
            <table className="w-full table-auto">
              <thead>
                <tr className="bg-gray-2 text-left dark:bg-dark-2">
                  <th className="py-4 px-4 font-medium text-dark dark:text-white">Role</th>
                  <th className="py-4 px-4 font-medium text-dark dark:text-white text-center">User Profile</th>
                  <th className="py-4 px-4 font-medium text-dark dark:text-white text-center">Operational Content</th>
                  <th className="py-4 px-4 font-medium text-dark dark:text-white text-center">Settings</th>
                  <th className="py-4 px-4 font-medium text-dark dark:text-white text-center">Admin Panel</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-stroke dark:border-dark-3">
                  <td className="py-4 px-4 font-semibold text-dark dark:text-white capitalize">admin</td>
                  <td className="py-4 px-4 text-center text-dark-6 dark:text-dark-5 font-mono text-xs">read, create, update:own, update:any, delete</td>
                  <td className="py-4 px-4 text-center text-dark-6 dark:text-dark-5 font-mono text-xs">read, create, update, delete</td>
                  <td className="py-4 px-4 text-center text-dark-6 dark:text-dark-5 font-mono text-xs">read, create, update, delete</td>
                  <td className="py-4 px-4 text-center text-dark-6 dark:text-dark-5 font-mono text-xs">read, create, update, delete, access</td>
                </tr>
                <tr className="border-b border-stroke dark:border-dark-3">
                  <td className="py-4 px-4 font-semibold text-dark dark:text-white capitalize">farm-manager</td>
                  <td className="py-4 px-4 text-center text-dark-6 dark:text-dark-5 font-mono text-xs">read</td>
                  <td className="py-4 px-4 text-center text-dark-6 dark:text-dark-5 font-mono text-xs">read, create, update</td>
                  <td className="py-4 px-4 text-center text-dark-6 dark:text-dark-5 text-sm">—</td>
                  <td className="py-4 px-4 text-center text-dark-6 dark:text-dark-5 text-sm">—</td>
                </tr>
                <tr className="border-b border-stroke dark:border-dark-3">
                  <td className="py-4 px-4 font-semibold text-dark dark:text-white capitalize">veterinarian</td>
                  <td className="py-4 px-4 text-center text-dark-6 dark:text-dark-5 font-mono text-xs">read</td>
                  <td className="py-4 px-4 text-center text-dark-6 dark:text-dark-5 font-mono text-xs">read, create, update</td>
                  <td className="py-4 px-4 text-center text-dark-6 dark:text-dark-5 text-sm">—</td>
                  <td className="py-4 px-4 text-center text-dark-6 dark:text-dark-5 text-sm">—</td>
                </tr>
                <tr className="border-b border-stroke dark:border-dark-3">
                  <td className="py-4 px-4 font-semibold text-dark dark:text-white capitalize">plant-manager</td>
                  <td className="py-4 px-4 text-center text-dark-6 dark:text-dark-5 font-mono text-xs">read</td>
                  <td className="py-4 px-4 text-center text-dark-6 dark:text-dark-5 font-mono text-xs">read, create, update, delete</td>
                  <td className="py-4 px-4 text-center text-dark-6 dark:text-dark-5 text-sm">—</td>
                  <td className="py-4 px-4 text-center text-dark-6 dark:text-dark-5 text-sm">—</td>
                </tr>
                <tr className="border-b border-stroke dark:border-dark-3">
                  <td className="py-4 px-4 font-semibold text-dark dark:text-white capitalize">qc-inspector</td>
                  <td className="py-4 px-4 text-center text-dark-6 dark:text-dark-5 font-mono text-xs">read</td>
                  <td className="py-4 px-4 text-center text-dark-6 dark:text-dark-5 font-mono text-xs">read, create, update</td>
                  <td className="py-4 px-4 text-center text-dark-6 dark:text-dark-5 text-sm">—</td>
                  <td className="py-4 px-4 text-center text-dark-6 dark:text-dark-5 text-sm">—</td>
                </tr>
                <tr className="border-b border-stroke dark:border-dark-3">
                  <td className="py-4 px-4 font-semibold text-dark dark:text-white capitalize">warehouse-manager</td>
                  <td className="py-4 px-4 text-center text-dark-6 dark:text-dark-5 font-mono text-xs">read</td>
                  <td className="py-4 px-4 text-center text-dark-6 dark:text-dark-5 font-mono text-xs">read, create, update</td>
                  <td className="py-4 px-4 text-center text-dark-6 dark:text-dark-5 text-sm">—</td>
                  <td className="py-4 px-4 text-center text-dark-6 dark:text-dark-5 text-sm">—</td>
                </tr>
                <tr className="border-b border-stroke dark:border-dark-3">
                  <td className="py-4 px-4 font-semibold text-dark dark:text-white capitalize">sales-officer</td>
                  <td className="py-4 px-4 text-center text-dark-6 dark:text-dark-5 font-mono text-xs">read</td>
                  <td className="py-4 px-4 text-center text-dark-6 dark:text-dark-5 font-mono text-xs">read, create, update</td>
                  <td className="py-4 px-4 text-center text-dark-6 dark:text-dark-5 text-sm">—</td>
                  <td className="py-4 px-4 text-center text-dark-6 dark:text-dark-5 text-sm">—</td>
                </tr>
                <tr className="border-b border-stroke dark:border-dark-3">
                  <td className="py-4 px-4 font-semibold text-dark dark:text-white capitalize">compliance-officer</td>
                  <td className="py-4 px-4 text-center text-dark-6 dark:text-dark-5 font-mono text-xs">read</td>
                  <td className="py-4 px-4 text-center text-dark-6 dark:text-dark-5 font-mono text-xs">read, create, update</td>
                  <td className="py-4 px-4 text-center text-dark-6 dark:text-dark-5 font-mono text-xs">read</td>
                  <td className="py-4 px-4 text-center text-dark-6 dark:text-dark-5 text-sm">—</td>
                </tr>
                <tr className="border-b border-stroke dark:border-dark-3">
                  <td className="py-4 px-4 font-semibold text-dark dark:text-white capitalize">editor</td>
                  <td className="py-4 px-4 text-center text-dark-6 dark:text-dark-5 font-mono text-xs">read, update:own</td>
                  <td className="py-4 px-4 text-center text-dark-6 dark:text-dark-5 font-mono text-xs">read, create, update</td>
                  <td className="py-4 px-4 text-center text-dark-6 dark:text-dark-5 text-sm">—</td>
                  <td className="py-4 px-4 text-center text-dark-6 dark:text-dark-5 text-sm">—</td>
                </tr>
                <tr className="border-b border-stroke dark:border-dark-3">
                  <td className="py-4 px-4 font-semibold text-dark dark:text-white capitalize">viewer</td>
                  <td className="py-4 px-4 text-center text-dark-6 dark:text-dark-5 font-mono text-xs">read</td>
                  <td className="py-4 px-4 text-center text-dark-6 dark:text-dark-5 font-mono text-xs">read</td>
                  <td className="py-4 px-4 text-center text-dark-6 dark:text-dark-5 text-sm">—</td>
                  <td className="py-4 px-4 text-center text-dark-6 dark:text-dark-5 text-sm">—</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
