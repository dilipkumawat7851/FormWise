"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, FileCheck2, ShieldAlert, Timer, ClipboardCheck } from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

const METRICS = [
  { label: "Documents Processed", value: "4", delta: "+4 today", tone: "success" as const, icon: FileCheck2 },
  { label: "Verification Rate", value: "75%", delta: "3 of 4 verified", tone: "info" as const, icon: ClipboardCheck },
  { label: "Avg. Processing Time", value: "38s", delta: "-6s vs last run", tone: "success" as const, icon: Timer },
  { label: "Needs Attention", value: "1", delta: "Domicile Certificate", tone: "warning" as const, icon: ShieldAlert },
];

const TREND = [32, 40, 28, 55, 46, 60, 50, 65, 58, 70, 62, 74, 68, 80, 72, 85, 76, 90, 82, 95];

const ACTIVITY = [
  { name: "Income Certificate", detail: "Verified", time: "2m ago", tone: "success" as const },
  { name: "Marksheet", detail: "Verified", time: "6m ago", tone: "success" as const },
  { name: "Caste Certificate", detail: "Verified", time: "9m ago", tone: "success" as const },
  { name: "Domicile Certificate", detail: "Needs review", time: "11m ago", tone: "warning" as const },
];

export default function DashboardOverview() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold tracking-tight text-ink-950">
            Welcome back, Rahul
          </h1>
          <p className="mt-1 text-sm text-ink-600">What would you like to do today?</p>
        </div>
        <Link href="/dashboard/services/scholarship">
          <Button>Continue application</Button>
        </Link>
      </div>

      {/* Primary service + coming soon */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="animate-rise p-6 lg:col-span-2">
          <div className="flex items-start justify-between">
            <div>
              <Badge tone="info">Scholarship Eligibility</Badge>
              <h2 className="mt-3 font-display text-lg font-semibold text-ink-950">
                Application SCH-2026-00124
              </h2>
              <p className="mt-1.5 max-w-md text-sm text-ink-600">
                Check your eligibility by securely uploading the required documents.
                3 of 4 documents verified — one needs your review.
              </p>
            </div>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-ink-950 text-white">
              <ClipboardCheck className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-5 flex items-center gap-3">
            <Link href="/dashboard/services/scholarship">
              <Button size="sm">Start Application</Button>
            </Link>
            <Link href="/dashboard/applications" className="inline-flex items-center gap-1 text-sm font-medium text-ink-700 hover:text-ink-950">
              View application <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Card>

        <Card className="animate-rise p-6" style={{ animationDelay: "60ms" }}>
          <Badge tone="neutral">Coming Soon</Badge>
          <h2 className="mt-3 font-display text-base font-semibold text-ink-950">
            Housing Subsidy
          </h2>
          <p className="mt-1.5 text-sm text-ink-600">
            Eligibility assistance for housing subsidy programs will be available soon.
          </p>
        </Card>
      </div>

      {/* Metrics row */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {METRICS.map((m, i) => {
          const Icon = m.icon;
          return (
            <Card
              key={m.label}
              className="animate-rise p-5"
              style={{ animationDelay: `${80 + i * 40}ms` }}
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-surface-sunken text-ink-700">
                  <Icon className="h-4 w-4" />
                </span>
              </div>
              <p className="text-2xl font-semibold tracking-tight text-ink-950">{m.value}</p>
              <p className="mt-0.5 text-xs text-ink-500">{m.label}</p>
              <div className="mt-2">
                <Badge tone={m.tone}>{m.delta}</Badge>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Trend chart + activity */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="animate-rise p-6 lg:col-span-2" style={{ animationDelay: "260ms" }}>
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-ink-900">Processing Trends</p>
              <p className="text-xs text-ink-500">Document verification activity over time</p>
            </div>
            <Badge tone="success">92% success rate</Badge>
          </div>
          <div className="flex h-40 items-end gap-1.5">
            {TREND.map((v, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${v}%` }}
                transition={{ duration: 0.6, delay: i * 0.02, ease: [0.16, 1, 0.3, 1] }}
                className="flex-1 rounded-t-sm bg-gradient-to-t from-accent-amber via-brand-400 to-accent-lime"
              />
            ))}
          </div>
        </Card>

        <Card className="animate-rise p-6" style={{ animationDelay: "300ms" }}>
          <p className="mb-4 text-sm font-semibold text-ink-900">Recent Activity</p>
          <ul className="space-y-4">
            {ACTIVITY.map((a) => (
              <li key={a.name} className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-ink-900">{a.name}</p>
                  <p className="text-xs text-ink-500">{a.time}</p>
                </div>
                <Badge tone={a.tone} dot>
                  {a.detail}
                </Badge>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
