import { ReactNode } from "react";
import clsx from "clsx";

type Tone = "neutral" | "success" | "warning" | "danger" | "info" | "processing";

const toneStyles: Record<Tone, string> = {
  neutral: "bg-surface-sunken text-ink-700",
  success: "bg-brand-50 text-brand-700",
  warning: "bg-accent-amber/15 text-[#8A5B12]",
  danger: "bg-accent-rose/10 text-accent-rose",
  info: "bg-blue-50 text-blue-700",
  processing: "bg-ink-950/5 text-ink-700",
};

export default function Badge({
  tone = "neutral",
  children,
  dot = false,
}: {
  tone?: Tone;
  children: ReactNode;
  dot?: boolean;
}) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
        toneStyles[tone]
      )}
    >
      {dot && (
        <span
          className={clsx(
            "h-1.5 w-1.5 rounded-full",
            tone === "success" && "bg-brand-500",
            tone === "warning" && "bg-accent-amber",
            tone === "danger" && "bg-accent-rose",
            tone === "processing" && "animate-pulseDot bg-ink-700",
            tone === "neutral" && "bg-ink-700/40",
            tone === "info" && "bg-blue-600"
          )}
        />
      )}
      {children}
    </span>
  );
}
