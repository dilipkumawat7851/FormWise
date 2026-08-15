"use client";

import { useEffect, useState } from "react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { mockRequest } from "@/lib/api/mockClient";

interface AdminUser {
  name: string;
  email: string;
  role: "USER" | "ADMIN";
  applications: number;
  status: "Active" | "Suspended";
}

async function getUsers(): Promise<AdminUser[]> {
  // TODO: replace with GET {API_BASE_URL}/admin/users
  return mockRequest(
    [
      { name: "Rahul Sharma", email: "rahul@example.com", role: "USER", applications: 1, status: "Active" },
      { name: "Anita Verma", email: "anita@example.com", role: "USER", applications: 2, status: "Active" },
      { name: "Vikram Rao", email: "vikram@example.com", role: "USER", applications: 0, status: "Suspended" },
      { name: "Admin User", email: "admin@formwise.app", role: "ADMIN", applications: 0, status: "Active" },
    ],
    500
  );
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<AdminUser[] | null>(null);

  useEffect(() => {
    getUsers().then(setUsers);
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-semibold tracking-tight text-ink-950">Users</h1>
        <p className="mt-1 text-sm text-ink-600">Manage platform users and their roles.</p>
      </div>

      <Card className="overflow-hidden">
        {users === null ? (
          <div className="space-y-3 p-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="skeleton h-10 rounded-lg" />
            ))}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b border-line text-xs uppercase tracking-wide text-ink-500">
                  <th className="px-6 py-3 font-medium">Name</th>
                  <th className="px-6 py-3 font-medium">Email</th>
                  <th className="px-6 py-3 font-medium">Role</th>
                  <th className="px-6 py-3 font-medium">Applications</th>
                  <th className="px-6 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.email} className="border-b border-line last:border-0">
                    <td className="px-6 py-3.5 font-medium text-ink-900">{u.name}</td>
                    <td className="px-6 py-3.5 text-ink-600">{u.email}</td>
                    <td className="px-6 py-3.5">
                      <Badge tone={u.role === "ADMIN" ? "info" : "neutral"}>{u.role}</Badge>
                    </td>
                    <td className="px-6 py-3.5 text-ink-600">{u.applications}</td>
                    <td className="px-6 py-3.5">
                      <Badge tone={u.status === "Active" ? "success" : "danger"} dot>
                        {u.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
