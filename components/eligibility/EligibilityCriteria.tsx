import { Check, AlertTriangle } from "lucide-react";
import clsx from "clsx";
import { EligibilityFactor } from "@/lib/types";

export default function EligibilityCriteria({ factors }: { factors: EligibilityFactor[] }) {
  return (
    <div>
      <p className="mb-3 text-sm font-semibold text-ink-900">Why?</p>
      <p className="mb-4 text-xs text-ink-500">
        These are the deterministic, rule-based factors used by the eligibility engine.
      </p>
      <ul className="space-y-3">
        {factors.map((f) => (
          <li key={f.label} className="flex items-start gap-3">
            <span
              className={clsx(
                "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                f.needsReview ? "bg-accent-amber/15 text-[#8A5B12]" : "bg-brand-50 text-brand-700"
              )}
            >
              {f.needsReview ? <AlertTriangle className="h-3 w-3" /> : <Check className="h-3 w-3" />}
            </span>
            <div>
              <p className="text-sm font-medium text-ink-900">{f.label}</p>
              <p className="text-xs text-ink-500">{f.detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
