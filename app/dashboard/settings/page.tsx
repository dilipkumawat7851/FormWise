"use client";

import { useRouter } from "next/navigation";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { setDemoRole } from "@/lib/api/auth";
import { useAuth } from "@/lib/auth-context";

export default function SettingsPage() {
  const { user } = useAuth();
  const router = useRouter();

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="font-display text-2xl font-semibold tracking-tight text-ink-950">
          Settings
        </h1>
        <p className="mt-1 text-sm text-ink-600">Manage your account details and preferences.</p>
      </div>

      <Card className="p-6">
        <p className="mb-4 text-sm font-semibold text-ink-900">Profile</p>
        <div className="space-y-4">
          <Input label="Full name" defaultValue="Rahul Sharma" />
          <Input label="Email" type="email" defaultValue="rahul@example.com" />
        </div>
        <div className="mt-5 flex justify-end">
          <Button size="sm">Save changes</Button>
        </div>
      </Card>

      <Card className="p-6">
        <p className="mb-4 text-sm font-semibold text-ink-900">Notifications</p>
        <div className="space-y-3">
          {["Document status updates", "Eligibility results", "Security alerts"].map((n) => (
            <label key={n} className="flex items-center justify-between text-sm text-ink-800">
              {n}
              <input type="checkbox" defaultChecked className="h-4 w-4 accent-ink-950" />
            </label>
          ))}
        </div>
      </Card>

      <Card className="p-6">
        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm font-semibold text-ink-900">Demo mode</p>
          <Badge tone={user?.role === "ADMIN" ? "info" : "neutral"}>
            Current role: {user?.role ?? "USER"}
          </Badge>
        </div>
        <p className="mb-4 text-xs text-ink-500">
          For hackathon demonstration purposes, you can switch between a standard
          user and an administrator to preview the RBAC-restricted admin console.
        </p>
        <div className="flex gap-2">
          <Button
            size="sm"
            variant={user?.role === "USER" ? "primary" : "secondary"}
            onClick={() => {
              setDemoRole("USER");
              window.location.reload();
            }}
          >
            View as User
          </Button>
          <Button
            size="sm"
            variant={user?.role === "ADMIN" ? "primary" : "secondary"}
            onClick={() => {
              setDemoRole("ADMIN");
              router.push("/admin");
            }}
          >
            View as Admin
          </Button>
        </div>
      </Card>

      <Card className="p-6">
        <p className="mb-1 text-sm font-semibold text-ink-900">Delete account</p>
        <p className="mb-4 text-xs text-ink-500">
          This permanently removes your account and any documents subject to the retention policy.
        </p>
        <Button variant="danger" size="sm">Delete account</Button>
      </Card>
    </div>
  );
}
