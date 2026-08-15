"use client";

import { FileText, Eye, RefreshCw, Trash2, Loader2 } from "lucide-react";
import { RequiredDocument } from "@/lib/types";
import DocumentStatusBadge from "./DocumentStatus";
import Card from "@/components/ui/Card";

export default function DocumentCard({
  doc,
  onRemove,
  onReplace,
}: {
  doc: RequiredDocument;
  onRemove?: () => void;
  onReplace?: () => void;
}) {
  const isBusy = doc.status === "PROCESSING" || doc.status === "EXTRACTING" || doc.status === "VALIDATING";

  return (
    <Card className="flex items-center gap-4 p-4 animate-rise">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface-sunken text-ink-700">
        {isBusy ? <Loader2 className="h-5 w-5 animate-spin" /> : <FileText className="h-5 w-5" />}
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-ink-900">{doc.fileName ?? doc.label}</p>
        <p className="mt-0.5 text-xs text-ink-500">
          {doc.fileSizeLabel ? `${doc.fileSizeLabel} • ` : ""}
          {doc.label}
        </p>
      </div>
      <DocumentStatusBadge status={doc.status} />
      <div className="flex shrink-0 items-center gap-1">
        <button
          aria-label={`Preview ${doc.label}`}
          className="focus-ring rounded-lg p-2 text-ink-500 hover:bg-surface-sunken hover:text-ink-900"
        >
          <Eye className="h-4 w-4" />
        </button>
        {onReplace && (
          <button
            aria-label={`Replace ${doc.label}`}
            onClick={onReplace}
            className="focus-ring rounded-lg p-2 text-ink-500 hover:bg-surface-sunken hover:text-ink-900"
          >
            <RefreshCw className="h-4 w-4" />
          </button>
        )}
        {onRemove && (
          <button
            aria-label={`Remove ${doc.label}`}
            onClick={onRemove}
            className="focus-ring rounded-lg p-2 text-ink-500 hover:bg-accent-rose/10 hover:text-accent-rose"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        )}
      </div>
    </Card>
  );
}
