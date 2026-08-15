"use client";

import { ReactNode } from "react";
import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { setDemoRole } from "@/lib/api/auth";
import Button from "@/components/ui/Button";

export default function AdminGuard({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="flex h-screen items-center justify-center text-sm text-ink-500">Checking access…</div>;
  }

  if (!user || user.role !== "ADMIN") {
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-3 bg-surface-muted px-6 text-center">
        <ShieldAlert className="h-8 w-8 text-accent-rose" />
        <p className="font-display text-lg font-semibold text-ink-950">Access restricted</p>
        <p className="max-w-sm text-sm text-ink-600">
          This area is limited to administrator accounts. Frontend role checks are a
          convenience only — the backend enforces the real authorization boundary.
        </p>
        <div className="flex items-center gap-2">
          <Link href="/dashboard">
            <Button variant="secondary" size="sm">Back to Dashboard</Button>
          </Link>
          <Button
            size="sm"
            onClick={() => {
              setDemoRole("ADMIN");
              window.location.reload();
            }}
          >
            View as Admin (Demo)
          </Button>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
