import Badge from "@/components/ui/Badge";
import { DocumentStatus } from "@/lib/types";

const STATUS_CONFIG: Record<
  DocumentStatus,
  { label: string; tone: "neutral" | "success" | "warning" | "danger" | "info" | "processing" }
> = {
  REQUIRED: { label: "Required", tone: "neutral" },
  UPLOADED: { label: "Uploaded", tone: "info" },
  PROCESSING: { label: "Processing", tone: "processing" },
  OCR_COMPLETED: { label: "OCR Completed", tone: "info" },
  EXTRACTING: { label: "Extracting", tone: "processing" },
  VALIDATING: { label: "Validating", tone: "processing" },
  VERIFIED: { label: "Verified", tone: "success" },
  WARNING: { label: "Needs Review", tone: "warning" },
  FAILED: { label: "Failed", tone: "danger" },
};

export default function DocumentStatusBadge({ status }: { status: DocumentStatus }) {
  const cfg = STATUS_CONFIG[status];
  const isBusy = status === "PROCESSING" || status === "EXTRACTING" || status === "VALIDATING";
  return (
    <Badge tone={cfg.tone} dot={isBusy || status === "VERIFIED" || status === "WARNING" || status === "FAILED"}>
      {cfg.label}
    </Badge>
  );
}
