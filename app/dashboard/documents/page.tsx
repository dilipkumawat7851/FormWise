"use client";

import { useEffect, useState } from "react";
import { Eye, RefreshCw, Trash2, FileText } from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { getDocuments, deleteDocument } from "@/lib/api/documents";
import { RequiredDocument } from "@/lib/types";

export default function DocumentsPage() {
  const [docs, setDocs] = useState<RequiredDocument[] | null>(null);

  useEffect(() => {
    getDocuments().then(setDocs);
  }, []);

  async function handleDelete(id: string) {
    await deleteDocument(id);
    setDocs((prev) => (prev ? prev.filter((d) => d.id !== id) : prev));
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-semibold tracking-tight text-ink-950">
          My Documents
        </h1>
        <p className="mt-1 text-sm text-ink-600">
          Documents are subject to the application&apos;s configured retention policy.
        </p>
      </div>

      <Card className="overflow-hidden">
        {docs === null ? (
          <div className="space-y-3 p-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="skeleton h-12 rounded-xl" />
            ))}
          </div>
        ) : docs.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <FileText className="mb-3 h-8 w-8 text-ink-500/40" />
            <p className="text-sm font-medium text-ink-900">No documents uploaded yet</p>
            <p className="mt-1 text-xs text-ink-500">
              Documents you upload for an application will appear here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead>
                <tr className="border-b border-line text-xs uppercase tracking-wide text-ink-500">
                  <th className="px-6 py-3 font-medium">Document</th>
                  <th className="px-6 py-3 font-medium">Type</th>
                  <th className="px-6 py-3 font-medium">Status</th>
                  <th className="px-6 py-3 font-medium">Uploaded</th>
                  <th className="px-6 py-3 font-medium">Expires</th>
                  <th className="px-6 py-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {docs.map((d) => (
                  <tr key={d.id} className="animate-rise border-b border-line last:border-0 hover:bg-surface-muted/60">
                    <td className="px-6 py-4 font-medium text-ink-900">{d.fileName}</td>
                    <td className="px-6 py-4 text-ink-600">{d.label}</td>
                    <td className="px-6 py-4">
                      <Badge
                        tone={d.status === "VERIFIED" ? "success" : d.status === "WARNING" ? "warning" : "neutral"}
                        dot
                      >
                        {d.status === "VERIFIED" ? "Verified" : d.status === "WARNING" ? "Needs Review" : d.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-ink-600">{d.uploadedAt}</td>
                    <td className="px-6 py-4 font-mono text-xs text-ink-600">{d.expiresInLabel} remaining</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1">
                        <button aria-label={`View ${d.label}`} className="focus-ring rounded-lg p-1.5 text-ink-500 hover:bg-surface-sunken hover:text-ink-900">
                          <Eye className="h-4 w-4" />
                        </button>
                        <button aria-label={`Replace ${d.label}`} className="focus-ring rounded-lg p-1.5 text-ink-500 hover:bg-surface-sunken hover:text-ink-900">
                          <RefreshCw className="h-4 w-4" />
                        </button>
                        <button
                          aria-label={`Delete ${d.label}`}
                          onClick={() => handleDelete(d.id)}
                          className="focus-ring rounded-lg p-1.5 text-ink-500 hover:bg-accent-rose/10 hover:text-accent-rose"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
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
