export default function Progress({
  value,
  label,
  trailing,
}: {
  value: number;
  label?: string;
  trailing?: string;
}) {
  return (
    <div>
      {(label || trailing) && (
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="font-medium text-ink-800">{label}</span>
          <span className="text-ink-500">{trailing}</span>
        </div>
      )}
      <div className="h-2 w-full overflow-hidden rounded-full bg-surface-sunken">
        <div
          className="h-full rounded-full bg-gradient-to-r from-accent-amber via-brand-400 to-accent-lime transition-all duration-700 ease-out"
          style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
        />
      </div>
    </div>
  );
}
