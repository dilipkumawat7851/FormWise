import Link from "next/link";
import { LayoutGrid, Users, ScrollText, Boxes } from "lucide-react";
import Header from "@/components/layout/Header";
import AdminGuard from "@/components/layout/AdminGuard";

const ADMIN_NAV = [
  { href: "/admin", label: "Admin Dashboard", icon: LayoutGrid },
  { href: "/admin/users", label: "Users", icon: Users },
  { href: "/admin/services", label: "Services", icon: Boxes },
  { href: "/admin/audit-logs", label: "Audit Logs", icon: ScrollText },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AdminGuard>
    <div className="flex h-screen overflow-hidden bg-surface-muted">
      <div className="hidden w-64 shrink-0 flex-col bg-ink-950 px-4 py-6 text-white md:flex">
        <div className="mb-8 flex items-center gap-2.5 px-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-400 to-accent-lime font-display text-sm font-bold text-ink-950">
            F
          </span>
          <div>
            <p className="font-display text-base font-semibold leading-tight">FormWise</p>
            <p className="text-[11px] text-white/50">Admin console</p>
          </div>
        </div>
        <nav className="flex flex-col gap-1">
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="focus-ring flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-white/65 hover:bg-white/8 hover:text-white"
              >
                <Icon className="h-[18px] w-[18px]" />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="mt-auto rounded-xl border border-white/10 bg-white/5 p-3.5">
          <p className="text-xs font-medium text-white/80">Role: ADMIN</p>
          <p className="mt-1 text-[11px] leading-relaxed text-white/45">
            This console is restricted and not reachable from the standard user navigation.
          </p>
        </div>
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <Header userName="Admin User" />
        <main className="flex-1 overflow-y-auto px-4 py-6 md:px-8 md:py-8">
          <div className="mx-auto max-w-6xl">{children}</div>
        </main>
      </div>
    </div>
    </AdminGuard>
  );
}
