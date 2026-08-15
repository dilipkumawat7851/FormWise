"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import {
  LayoutGrid,
  Boxes,
  FileText,
  ClipboardList,
  MessagesSquare,
  ShieldCheck,
  Settings,
  X,
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutGrid },
  { href: "/dashboard/services", label: "Services", icon: Boxes },
  { href: "/dashboard/documents", label: "My Documents", icon: FileText },
  { href: "/dashboard/applications", label: "Applications", icon: ClipboardList },
  { href: "/dashboard/assistant", label: "AI Assistant", icon: MessagesSquare },
  { href: "/dashboard/security", label: "Security", icon: ShieldCheck },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

export default function Sidebar({
  onNavigate,
  showClose,
}: {
  onNavigate?: () => void;
  showClose?: boolean;
}) {
  const pathname = usePathname();

  return (
    <div className="flex h-full w-64 shrink-0 flex-col bg-ink-950 px-4 py-6 text-white">
      <div className="mb-8 flex items-center justify-between px-2">
        <Link href="/dashboard" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-400 to-accent-lime font-display text-sm font-bold text-ink-950">
            F
          </span>
          <span className="font-display text-base font-semibold tracking-tight">
            FormWise
          </span>
        </Link>
        {showClose && (
          <button
            onClick={onNavigate}
            aria-label="Close menu"
            className="focus-ring rounded-lg p-1 text-white/70 hover:bg-white/10"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      <nav className="flex flex-1 flex-col gap-1" aria-label="Primary">
        {NAV_ITEMS.map((item) => {
          const active =
            item.href === "/dashboard"
              ? pathname === "/dashboard"
              : pathname?.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={clsx(
                "focus-ring group flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-white text-ink-950"
                  : "text-white/65 hover:bg-white/8 hover:text-white"
              )}
            >
              <Icon className="h-[18px] w-[18px]" strokeWidth={2} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-3.5">
        <p className="text-xs font-medium text-white/80">Role: USER</p>
        <p className="mt-1 text-[11px] leading-relaxed text-white/45">
          Access is scoped to your own documents and applications.
        </p>
      </div>
    </div>
  );
}
