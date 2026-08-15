import { GraduationCap, Home, HeartPulse, Sprout } from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

const SERVICES = [
  { icon: GraduationCap, name: "Scholarship Eligibility", status: "Live", rules: 4 },
  { icon: Home, name: "Housing Subsidy", status: "Draft", rules: 0 },
  { icon: HeartPulse, name: "Health Assistance Scheme", status: "Draft", rules: 0 },
  { icon: Sprout, name: "Agricultural Subsidy", status: "In Review", rules: 2 },
];

export default function AdminServicesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold tracking-tight text-ink-950">Services</h1>
          <p className="mt-1 text-sm text-ink-600">Configure government services and their eligibility rules.</p>
        </div>
        <Button size="sm">Add Service</Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {SERVICES.map((s) => {
          const Icon = s.icon;
          return (
            <Card key={s.name} className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-ink-950 text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <Badge tone={s.status === "Live" ? "success" : s.status === "In Review" ? "warning" : "neutral"} dot>
                  {s.status}
                </Badge>
              </div>
              <h2 className="mt-4 font-display text-base font-semibold text-ink-950">{s.name}</h2>
              <p className="mt-1 text-xs text-ink-500">{s.rules} eligibility rules configured</p>
              <div className="mt-4">
                <Button size="sm" variant="secondary">Manage rules</Button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
