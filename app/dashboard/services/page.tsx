import Link from "next/link";
import { GraduationCap, Home, HeartPulse, Sprout } from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

const SERVICES = [
  {
    icon: GraduationCap,
    title: "Scholarship Eligibility",
    description: "Check your eligibility by securely uploading the required documents.",
    status: "available" as const,
    href: "/dashboard/services/scholarship",
  },
  {
    icon: Home,
    title: "Housing Subsidy",
    description: "Eligibility assistance for housing subsidy programs.",
    status: "coming" as const,
  },
  {
    icon: HeartPulse,
    title: "Health Assistance Scheme",
    description: "Document-based eligibility for public health assistance.",
    status: "coming" as const,
  },
  {
    icon: Sprout,
    title: "Agricultural Subsidy",
    description: "Eligibility checks for agricultural support programs.",
    status: "available-soon" as const,
  },
];

export default function ServicesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-semibold tracking-tight text-ink-950">
          Services
        </h1>
        <p className="mt-1 text-sm text-ink-600">
          Choose a government service to begin a document-based eligibility check.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {SERVICES.map((s, i) => {
          const Icon = s.icon;
          return (
            <Card
              key={s.title}
              className="animate-rise p-6"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <div className="flex items-start justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-ink-950 text-white">
                  <Icon className="h-5 w-5" />
                </div>
                {s.status === "coming" && <Badge tone="neutral">Coming Soon</Badge>}
                {s.status === "available-soon" && <Badge tone="info">Available Soon</Badge>}
                {s.status === "available" && <Badge tone="success">Available</Badge>}
              </div>
              <h2 className="mt-4 font-display text-base font-semibold text-ink-950">
                {s.title}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-600">{s.description}</p>
              <div className="mt-5">
                {s.href ? (
                  <Link href={s.href}>
                    <Button size="sm">Start Application</Button>
                  </Link>
                ) : (
                  <Button size="sm" variant="secondary" disabled>
                    Not yet available
                  </Button>
                )}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
