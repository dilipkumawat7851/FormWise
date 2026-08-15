import { Check } from "lucide-react";
import clsx from "clsx";

export const SCHOLARSHIP_STEPS = [
  "Documents",
  "Upload",
  "Verification",
  "Eligibility",
  "Result",
] as const;

export default function ApplicationProgress({ currentStep }: { currentStep: number }) {
  return (
    <ol className="flex items-center gap-1 overflow-x-auto pb-1" aria-label="Application progress">
      {SCHOLARSHIP_STEPS.map((step, i) => {
        const stepNum = i + 1;
        const state =
          stepNum < currentStep ? "done" : stepNum === currentStep ? "active" : "upcoming";
        return (
          <li key={step} className="flex shrink-0 items-center gap-1">
            <div
              className={clsx(
                "flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
                state === "done" && "bg-brand-50 text-brand-700",
                state === "active" && "bg-ink-950 text-white",
                state === "upcoming" && "bg-surface-sunken text-ink-500"
              )}
            >
              <span
                className={clsx(
                  "flex h-4 w-4 items-center justify-center rounded-full text-[10px]",
                  state === "done" && "bg-brand-600 text-white",
                  state === "active" && "bg-white text-ink-950",
                  state === "upcoming" && "bg-ink-500/15 text-ink-500"
                )}
              >
                {state === "done" ? <Check className="h-2.5 w-2.5" /> : stepNum}
              </span>
              {step}
            </div>
            {i < SCHOLARSHIP_STEPS.length - 1 && (
              <span className="h-px w-4 shrink-0 bg-line sm:w-6" />
            )}
          </li>
        );
      })}
    </ol>
  );
}
