import { CheckCircle2, AlertTriangle, XCircle } from "lucide-react";
import clsx from "clsx";
import { EligibilityStatus } from "@/lib/types";

const CONFIG: Record<
  EligibilityStatus,
  { label: string; icon: typeof CheckCircle2; className: string; bg: string }
> = {
  ELIGIBLE: {
    label: "Eligible",
    icon: CheckCircle2,
    className: "text-brand-700",
    bg: "bg-gradient-to-br from-brand-50 to-white",
  },
  NEEDS_REVIEW: {
    label: "Needs Review",
    icon: AlertTriangle,
    className: "text-[#8A5B12]",
    bg: "bg-gradient-to-br from-amber-50 to-white",
  },
  NOT_ELIGIBLE: {
    label: "Not Eligible",
    icon: XCircle,
    className: "text-accent-rose",
    bg: "bg-gradient-to-br from-rose-50 to-white",
  },
};

export default function EligibilityResultHero({ status }: { status: EligibilityStatus }) {
  const cfg = CONFIG[status];
  const Icon = cfg.icon;
  return (
    <div className={clsx("flex flex-col items-center justify-center rounded-2xl border border-line p-10 text-center", cfg.bg)}>
      <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-ink-500">
        Eligibility Status
      </p>
      <Icon className={clsx("mb-3 h-12 w-12", cfg.className)} strokeWidth={1.5} />
      <p className={clsx("font-display text-3xl font-semibold", cfg.className)}>{cfg.label}</p>
    </div>
  );
}
