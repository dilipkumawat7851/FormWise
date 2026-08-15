"use client";

import { useEffect, useState } from "react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { getAuditLogs } from "@/lib/api/admin";
import { AuditLogEntry } from "@/lib/types";

export default function AuditLogsPage() {
  const [logs, setLogs] = useState<AuditLogEntry[] | null>(null);

  useEffect(() => {
    getAuditLogs().then(setLogs);
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-semibold tracking-tight text-ink-950">Audit Logs</h1>
        <p className="mt-1 text-sm text-ink-600">
          A record of actions taken across the platform, for accountability and traceability.
        </p>
      </div>

      <Card className="overflow-hidden">
        {logs === null ? (
          <div className="space-y-3 p-6">
            {[...Array(5)].map((_, i) => (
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
                  <tr key={i} className="animate-rise border-b border-line last:border-0">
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
