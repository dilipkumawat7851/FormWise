"use client";

import { useEffect, useState } from "react";
import { Users, ClipboardList, FileCheck2, ShieldAlert } from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { getAdminStats, getAuditLogs } from "@/lib/api/admin";
import { AuditLogEntry } from "@/lib/types";

export default function AdminDashboard() {
  const [stats, setStats] = useState<Awaited<ReturnType<typeof getAdminStats>> | null>(null);
  const [logs, setLogs] = useState<AuditLogEntry[] | null>(null);

  useEffect(() => {
    getAdminStats().then(setStats);
    getAuditLogs().then(setLogs);
  }, []);

  const CARDS = stats
    ? [
        { label: "Total Users", value: stats.totalUsers.toLocaleString(), icon: Users },
        { label: "Active Applications", value: stats.activeApplications.toLocaleString(), icon: ClipboardList },
        { label: "Documents Processed", value: stats.documentsProcessed.toLocaleString(), icon: FileCheck2 },
        { label: "Validation Warnings", value: stats.validationWarnings.toLocaleString(), icon: ShieldAlert },
      ]
    : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-semibold tracking-tight text-ink-950">
          Admin Dashboard
        </h1>
        <p className="mt-1 text-sm text-ink-600">
          Platform-wide metrics. This view demonstrates role-based access control.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats === null
          ? [...Array(4)].map((_, i) => <div key={i} className="skeleton h-24 rounded-2xl" />)
          : CARDS.map((c, i) => {
              const Icon = c.icon;
              return (
                <Card key={c.label} className="animate-rise p-5" style={{ animationDelay: `${i * 40}ms` }}>
                  <span className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-surface-sunken text-ink-700">
                    <Icon className="h-4 w-4" />
                  </span>
                  <p className="text-2xl font-semibold text-ink-950">{c.value}</p>
                  <p className="mt-0.5 text-xs text-ink-500">{c.label}</p>
                </Card>
              );
            })}
      </div>

      <Card className="overflow-hidden">
        <div className="border-b border-line p-6">
          <p className="text-sm font-semibold text-ink-900">Audit Log</p>
        </div>
        {logs === null ? (
          <div className="space-y-3 p-6">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="skeleton h-10 rounded-lg" />
            ))}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b border-line text-xs uppercase tracking-wide text-ink-500">
                  <th className="px-6 py-3 font-medium">User</th>
                  <th className="px-6 py-3 font-medium">Action</th>
                  <th className="px-6 py-3 font-medium">Resource</th>
                  <th className="px-6 py-3 font-medium">Timestamp</th>
                  <th className="px-6 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {logs.map((l, i) => (
                  <tr key={i} className="border-b border-line last:border-0">
                    <td className="px-6 py-3.5 font-medium text-ink-900">{l.user}</td>
                    <td className="px-6 py-3.5 text-ink-600">{l.action}</td>
                    <td className="px-6 py-3.5 text-ink-600">{l.resource}</td>
                    <td className="px-6 py-3.5 font-mono text-xs text-ink-500">{l.timestamp}</td>
                    <td className="px-6 py-3.5">
                      <Badge tone={l.status === "Success" ? "success" : "danger"} dot>
                        {l.status}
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
