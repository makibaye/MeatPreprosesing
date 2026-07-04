"use client";

import { authClient } from "@/lib/auth/auth-client";
import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { useState, useEffect } from "react";
import { toast } from "sonner";

interface UserItem {
  id: string;
  name: string;
  email: string;
  role: string;
  status: string;
  createdAt: string;
}

export default function UserManagementPage() {
  const [usersList, setUsersList] = useState<UserItem[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  // Form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("viewer");
  const [password, setPassword] = useState("");

  const fetchUsers = async () => {
    try {
      const response = await authClient.admin.listUsers({
        query: { limit: 100 },
      });

      if (response && response.data && response.data.users) {
        const formatted: UserItem[] = response.data.users.map((u: any) => ({
          id: u.id,
          name: u.name || "N/A",
          email: u.email,
          role: u.role || "viewer",
          status: u.banned ? "Banned" : "Active",
          createdAt: new Date(u.createdAt).toLocaleDateString(),
        }));
        setUsersList(formatted);
      }
    } catch (e: any) {
      toast.error("Failed to load users: " + (e.message || e));
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) {
      toast.error("Please fill in all required fields");
      return;
    }

    setLoading(true);
    try {
      const response = await authClient.admin.createUser({
        email,
        password,
        name,
        role: role as any,
      });

      if (response.error) {
        throw new Error(response.error.message);
      }

      toast.success("User created successfully!");
      fetchUsers();
      
      // Reset form
      setName("");
      setEmail("");
      setRole("viewer");
      setPassword("");
      setIsModalOpen(false);
    } catch (err: any) {
      toast.error(err.message || "Failed to create user");
    } finally {
      setLoading(false);
    }
  };

  const handleToggleBan = async (user: UserItem) => {
    try {
      const isBanned = user.status === "Banned";
      let response;
      if (isBanned) {
        response = await authClient.admin.unbanUser({ userId: user.id });
      } else {
        response = await authClient.admin.banUser({ userId: user.id });
      }

      if (response.error) {
        throw new Error(response.error.message);
      }

      toast.success(`User ${isBanned ? "unbanned" : "banned"} successfully`);
      fetchUsers();
    } catch (err: any) {
      toast.error(err.message || "Action failed");
    }
  };

  const handleDeleteUser = async (userId: string) => {
    if (!confirm("Are you sure you want to delete this user?")) return;

    try {
      const response = await authClient.admin.removeUser({ userId });
      if (response.error) {
        throw new Error(response.error.message);
      }

      toast.success("User removed successfully");
      fetchUsers();
    } catch (err: any) {
      toast.error(err.message || "Failed to delete user");
    }
  };

  return (
    <div className="mx-auto max-w-7xl">
      <Breadcrumb pageName="User Management" />

      <div className="mb-6 flex justify-between items-center">
        <h2 className="text-xl font-semibold text-dark dark:text-white">System Users</h2>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2.5 rounded-lg bg-primary py-3 px-6 font-medium text-white hover:bg-opacity-90"
        >
          Add New User
        </button>
      </div>

      <div className="rounded-lg border border-stroke bg-white shadow-default dark:border-dark-3 dark:bg-gray-dark">
        <div className="max-w-full overflow-x-auto">
          <table className="w-full table-auto">
            <thead>
              <tr className="bg-gray-2 text-left dark:bg-dark-2">
                <th className="py-4 px-4 font-medium text-dark dark:text-white xl:pl-7.5">Name</th>
                <th className="py-4 px-4 font-medium text-dark dark:text-white">Email</th>
                <th className="py-4 px-4 font-medium text-dark dark:text-white">Role</th>
                <th className="py-4 px-4 font-medium text-dark dark:text-white">Created At</th>
                <th className="py-4 px-4 font-medium text-dark dark:text-white">Status</th>
                <th className="py-4 px-4 font-medium text-dark dark:text-white text-right xl:pr-7.5">Actions</th>
              </tr>
            </thead>
            <tbody>
              {usersList.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-8 text-dark-5 dark:text-dark-6">
                    No users found.
                  </td>
                </tr>
              ) : (
                usersList.map((user) => (
                  <tr key={user.id} className="border-b border-stroke dark:border-dark-3">
                    <td className="py-5 px-4 xl:pl-7.5 font-medium text-dark dark:text-white">{user.name}</td>
                    <td className="py-5 px-4 text-dark-6 dark:text-dark-5">{user.email}</td>
                    <td className="py-5 px-4">
                      <span className={`inline-flex rounded-full py-1 px-3 text-xs font-semibold ${
                        user.role === "admin"
                          ? "bg-red/10 text-red"
                          : user.role === "editor" || user.role === "farm-manager"
                          ? "bg-primary/10 text-primary"
                          : user.role === "veterinarian" || user.role === "qc-inspector" || user.role === "compliance-officer"
                          ? "bg-blue/10 text-blue"
                          : "bg-success/10 text-success"
                      }`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="py-5 px-4 text-dark-6 dark:text-dark-5">{user.createdAt}</td>
                    <td className="py-5 px-4">
                      <span className={`inline-flex rounded-full py-1 px-3 text-xs font-semibold ${
                        user.status === "Active"
                          ? "bg-success/10 text-success"
                          : "bg-warning/10 text-warning"
                      }`}>
                        {user.status}
                      </span>
                    </td>
                    <td className="py-5 px-4 text-right xl:pr-7.5 flex items-center justify-end gap-2.5">
                      <button
                        onClick={() => handleToggleBan(user)}
                        className={`text-sm font-medium ${
                          user.status === "Banned" ? "text-success hover:underline" : "text-warning hover:underline"
                        }`}
                      >
                        {user.status === "Banned" ? "Unban" : "Ban"}
                      </button>
                      <span className="text-stroke dark:text-dark-3">|</span>
                      <button
                        onClick={() => handleDeleteUser(user.id)}
                        className="text-sm font-medium text-red hover:underline"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-999 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-lg bg-white p-8 dark:bg-gray-dark">
            <h3 className="mb-6 text-xl font-semibold text-dark dark:text-white">Create New User</h3>
            <form onSubmit={handleCreateUser}>
              <div className="mb-4">
                <label className="mb-2.5 block font-medium text-dark dark:text-white">Name</label>
                <input
                  type="text"
                  placeholder="Enter full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-lg border border-stroke bg-transparent py-3 px-5 text-dark outline-none transition focus:border-primary active:border-primary dark:border-dark-3 dark:bg-transparent dark:text-white"
                  required
                />
              </div>

              <div className="mb-4">
                <label className="mb-2.5 block font-medium text-dark dark:text-white">Email Address</label>
                <input
                  type="email"
                  placeholder="Enter email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-lg border border-stroke bg-transparent py-3 px-5 text-dark outline-none transition focus:border-primary active:border-primary dark:border-dark-3 dark:bg-transparent dark:text-white"
                  required
                />
              </div>

              <div className="mb-4">
                <label className="mb-2.5 block font-medium text-dark dark:text-white">Password</label>
                <input
                  type="password"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-lg border border-stroke bg-transparent py-3 px-5 text-dark outline-none transition focus:border-primary active:border-primary dark:border-dark-3 dark:bg-transparent dark:text-white"
                  required
                />
              </div>

              <div className="mb-6">
                <label className="mb-2.5 block font-medium text-dark dark:text-white">System Role</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full rounded-lg border border-stroke bg-transparent py-3 px-5 text-dark outline-none transition focus:border-primary active:border-primary dark:border-dark-3 dark:bg-transparent dark:text-white"
                >
                  <option value="viewer" className="dark:bg-gray-dark">Viewer</option>
                  <option value="editor" className="dark:bg-gray-dark">Editor</option>
                  <option value="admin" className="dark:bg-gray-dark">Admin</option>
                  <option value="farm-manager" className="dark:bg-gray-dark">Farm Manager</option>
                  <option value="veterinarian" className="dark:bg-gray-dark">Veterinarian</option>
                  <option value="plant-manager" className="dark:bg-gray-dark">Processing Plant Manager</option>
                  <option value="qc-inspector" className="dark:bg-gray-dark">QC Inspector</option>
                  <option value="warehouse-manager" className="dark:bg-gray-dark">Warehouse / Inventory Manager</option>
                  <option value="sales-officer" className="dark:bg-gray-dark">Sales & Distribution Officer</option>
                  <option value="compliance-officer" className="dark:bg-gray-dark">Compliance Officer</option>
                </select>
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
                  disabled={loading}
                  className="w-1/2 rounded-lg bg-primary py-3 font-medium text-white hover:bg-opacity-90 disabled:opacity-50"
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
