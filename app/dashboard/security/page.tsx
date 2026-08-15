import { ShieldCheck, Lock, Database, KeyRound, Trash } from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import RetentionStatus from "@/components/security/RetentionStatus";

const PROTECTIONS = [
  { icon: Lock, label: "Secure Storage", detail: "Documents are stored in access-controlled cloud storage." },
  { icon: Database, label: "Temporary Retention", detail: "Files are retained only for the duration configured for processing." },
  { icon: KeyRound, label: "Controlled Access", detail: "Only your account and authorized services can access your documents." },
  { icon: Trash, label: "Deletion Policy", detail: "Documents are removed automatically once retention expires, or on request." },
];

export default function SecurityPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-semibold tracking-tight text-ink-950">
          Security
        </h1>
        <p className="mt-1 text-sm text-ink-600">
          An overview of how your account and documents are protected.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-6">
          <div className="mb-4 flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-brand-600" />
            <p className="text-sm font-semibold text-ink-900">Authentication</p>
          </div>
          <Badge tone="success" dot>Account authenticated</Badge>
        </Card>

        <Card className="p-6">
          <p className="mb-4 text-sm font-semibold text-ink-900">Access Control</p>
          <p className="mb-3 text-xs font-medium uppercase tracking-wide text-ink-500">Role: USER</p>
          <div className="space-y-2">
            {["View your documents", "Upload documents", "View your applications", "Use AI assistant"].map((p) => (
              <div key={p} className="flex items-center gap-2 text-sm text-ink-700">
                <span className="text-brand-600">✓</span> {p}
              </div>
            ))}
            <div className="flex items-center gap-2 text-sm text-ink-500">
              <span className="text-accent-rose">✕</span> Access other users&apos; documents
            </div>
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <p className="mb-4 text-sm font-semibold text-ink-900">Document Protection</p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROTECTIONS.map((p) => {
            const Icon = p.icon;
            return (
              <div key={p.label} className="rounded-xl border border-line p-4">
                <Icon className="mb-3 h-5 w-5 text-ink-700" />
                <p className="text-sm font-medium text-ink-900">{p.label}</p>
                <p className="mt-1 text-xs leading-relaxed text-ink-500">{p.detail}</p>
              </div>
            );
          })}
        </div>
      </Card>

      <Card className="p-6">
        <p className="mb-4 text-sm font-semibold text-ink-900">Document Security</p>
        <RetentionStatus />
      </Card>

      <p className="text-xs text-ink-500">
        These controls reflect the security architecture configured for this application and are not a guarantee of absolute security.
      </p>
    </div>
  );
}
