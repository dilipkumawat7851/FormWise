"use client";

import { Bell, Menu, Search } from "lucide-react";

export default function Header({
  userName = "Rahul Sharma",
  onMenuClick,
}: {
  userName?: string;
  onMenuClick?: () => void;
}) {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-line bg-white/90 px-4 backdrop-blur md:px-8">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="focus-ring rounded-lg p-2 text-ink-700 hover:bg-surface-sunken md:hidden"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="relative hidden sm:block">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500/60" />
          <input
            type="search"
            placeholder="Search documents, applications..."
            aria-label="Search"
            className="focus-ring w-72 rounded-full border border-line bg-surface-muted py-2 pl-9 pr-4 text-sm text-ink-800 placeholder:text-ink-500/50"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          aria-label="Notifications"
          className="focus-ring relative rounded-full p-2 text-ink-700 hover:bg-surface-sunken"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-accent-rose" />
        </button>
        <div className="flex items-center gap-2.5 rounded-full border border-line py-1 pl-1 pr-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-700">
            {userName
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </span>
          <div className="hidden leading-tight sm:block">
            <p className="text-xs font-semibold text-ink-900">{userName}</p>
            <p className="text-[11px] text-ink-500">Applicant</p>
          </div>
        </div>
      </div>
    </header>
  );
}
