import { BookMarked } from "lucide-react";
import { GuidelineSource } from "@/lib/types";

export default function SourceCard({ source }: { source: GuidelineSource }) {
  return (
    <div className="flex items-start gap-2 rounded-lg border border-line bg-surface-muted px-3 py-2">
      <BookMarked className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-600" />
      <div className="min-w-0">
        <p className="truncate text-xs font-medium text-ink-900">{source.title}</p>
        {source.section && <p className="text-[11px] text-ink-500">{source.section}</p>}
      </div>
    </div>
  );
}
