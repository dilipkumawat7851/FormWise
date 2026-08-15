"use client";

import { useState } from "react";
import { Clock, Trash2, CheckCircle2 } from "lucide-react";
import Button from "@/components/ui/Button";

export default function RetentionStatus() {
  const [deleted, setDeleted] = useState(false);

  if (deleted) {
    return (
      <div className="flex items-center gap-3 rounded-xl border border-line bg-surface-muted p-4">
        <CheckCircle2 className="h-5 w-5 text-brand-600" />
        <div>
          <p className="text-sm font-medium text-ink-900">Document deleted successfully.</p>
          <p className="text-xs text-ink-500">The file is no longer available.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-line p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-3">
        <Clock className="mt-0.5 h-5 w-5 text-ink-500" />
        <div>
          <p className="text-sm font-medium text-ink-900">
            Your uploaded document is temporarily stored for processing.
          </p>
          <p className="mt-1 font-mono text-xs text-ink-500">Retention: 23h 42m remaining</p>
        </div>
      </div>
      <Button variant="danger" size="sm" onClick={() => setDeleted(true)}>
        <Trash2 className="h-3.5 w-3.5" /> Delete Now
      </Button>
    </div>
  );
}
