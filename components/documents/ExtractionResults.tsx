import { AlertTriangle, CheckCircle2 } from "lucide-react";
import clsx from "clsx";
import { ExtractedField } from "@/lib/types";

const CONFIDENCE_STYLES = {
  high: { label: "High confidence", className: "text-brand-700" },
  medium: { label: "Medium confidence", className: "text-[#8A5B12]" },
  low: { label: "Low confidence", className: "text-accent-rose" },
};

export default function ExtractionResults({ fields }: { fields: ExtractedField[] }) {
  return (
    <div className="divide-y divide-line">
      {fields.map((f) => {
        const conf = CONFIDENCE_STYLES[f.confidence];
        return (
          <div key={f.field} className="py-4 first:pt-0 last:pb-0">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-ink-500">
                  {f.field}
                </p>
                <p className="mt-1 font-mono text-sm text-ink-900">{f.value}</p>
              </div>
              <div className={clsx("flex shrink-0 items-center gap-1.5 text-xs font-medium", conf.className)}>
                {f.confidence === "low" ? (
                  <AlertTriangle className="h-3.5 w-3.5" />
                ) : (
                  <CheckCircle2 className="h-3.5 w-3.5" />
                )}
                {conf.label}
              </div>
            </div>
            {f.confidence === "low" && (
              <p className="mt-1.5 text-xs text-accent-rose">Please verify this value.</p>
            )}
          </div>
        );
      })}
    </div>
  );
}
