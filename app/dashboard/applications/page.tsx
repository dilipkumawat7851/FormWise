"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Progress from "@/components/ui/Progress";
import { getApplicationSummary } from "@/lib/api/eligibility";
import { ApplicationSummary } from "@/lib/types";

export default function ApplicationsPage() {
  const [app, setApp] = useState<ApplicationSummary | null>(null);

  useEffect(() => {
    getApplicationSummary().then(setApp);
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-semibold tracking-tight text-ink-950">
          Applications
        </h1>
        <p className="mt-1 text-sm text-ink-600">Track the status of your submitted applications.</p>
      </div>

      {app === null ? (
        <Card className="p-6">
          <div className="skeleton h-32 rounded-xl" />
        </Card>
      ) : (
        <Card className="animate-rise p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <Badge tone="info">{app.serviceName}</Badge>
              <h2 className="mt-2 font-display text-lg font-semibold text-ink-950">
                Application {app.id}
              </h2>
            </div>
            <Badge tone="warning">Under Analysis</Badge>
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            <div>
              <p className="text-2xl font-semibold text-ink-950">
                {app.documentsUploaded}/{app.documentsTotal}
              </p>
              <p className="text-xs text-ink-500">Documents uploaded</p>
            </div>
            <div>
              <p className="text-2xl font-semibold text-brand-700">{app.verifiedCount} verified</p>
              <p className="text-xs text-ink-500">Verification status</p>
            </div>
            <div>
              <p className="text-2xl font-semibold text-[#8A5B12]">{app.needsAttentionCount} pending</p>
              <p className="text-xs text-ink-500">Needs attention</p>
            </div>
          </div>

          <div className="mt-6">
            <Progress
              value={(app.verifiedCount / app.documentsTotal) * 100}
              label="Overall verification progress"
              trailing={`${Math.round((app.verifiedCount / app.documentsTotal) * 100)}%`}
            />
          </div>

          <div className="mt-6 flex justify-end">
            <Link
              href="/dashboard/services/scholarship"
              className="inline-flex items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-700"
            >
              Continue application <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Card>
      )}
    </div>
  );
}
