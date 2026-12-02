"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Inbox,
  Users,
  CalendarDays,
  Sparkles,
  Activity,
  CheckSquare,
  FileText,
  TrendingUp,
  UserCog,
  Settings,
  LogOut,
  Menu,
  X,
  KeyRound,
  ShieldCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useStore } from "@/lib/store/store-provider";
import { roleLabels } from "@/lib/utils";
import type { Role } from "@/lib/types";

const items: { href: string; label: string; icon: React.ComponentType<{ className?: string }>; roles: Role[] }[] = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard, roles: ["owner", "administrator", "attorney", "paralegal", "receptionist"] },
  { href: "/dashboard/inquiries", label: "Inquiries", icon: Inbox, roles: ["owner", "administrator", "attorney", "paralegal", "receptionist"] },
  { href: "/dashboard/clients", label: "Clients", icon: Users, roles: ["owner", "administrator", "attorney", "paralegal"] },
  { href: "/dashboard/consultations", label: "Consultations", icon: CalendarDays, roles: ["owner", "administrator", "attorney", "paralegal", "receptionist"] },
  { href: "/dashboard/calendar", label: "Calendar", icon: CalendarDays, roles: ["owner", "administrator", "attorney", "paralegal"] },
  { href: "/dashboard/ai-receptionist", label: "AI Receptionist", icon: Sparkles, roles: ["owner", "administrator", "attorney", "paralegal", "receptionist"] },
  { href: "/dashboard/activity", label: "Activity Log", icon: Activity, roles: ["owner", "administrator", "attorney", "paralegal", "receptionist"] },
  { href: "/dashboard/follow-ups", label: "Follow-ups", icon: CheckSquare, roles: ["owner", "administrator", "attorney", "paralegal", "receptionist"] },
  { href: "/dashboard/documents", label: "Documents", icon: FileText, roles: ["owner", "administrator", "attorney", "paralegal"] },
  { href: "/dashboard/analytics", label: "Analytics", icon: TrendingUp, roles: ["owner", "administrator", "attorney"] },
  { href: "/dashboard/staff", label: "Staff", icon: UserCog, roles: ["owner", "administrator"] },
  { href: "/dashboard/settings", label: "Settings", icon: Settings, roles: ["owner", "administrator"] },
];

export function DashboardSidebar({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { session, signOut } = useStore();

  const allowed = items.filter((i) => session && i.roles.includes(session.role));

  return (
    <>
      {open && (
        <div className="fixed inset-0 z-30 bg-navy/40 lg:hidden" onClick={onClose} />
      )}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-border bg-navy text-ivory transition-transform duration-300 lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-ivory/10 px-5">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold text-navy shadow-sm">
              <ShieldCheck className="h-4 w-4" />
            </span>
            <div className="leading-none">
              <p className="font-display text-base font-semibold tracking-tight">
                Sterling <span className="font-display-italic font-normal text-gold">&amp;</span> Co.
              </p>
              <p className="mt-0.5 text-[9px] uppercase tracking-[0.22em] text-ivory/50">
                Admin Console
              </p>
            </div>
          </div>
          <button className="lg:hidden" onClick={onClose} aria-label="Close">
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3.5 py-4">
          {allowed.map((i) => {
            const active = pathname === i.href;
            return (
              <Link
                key={i.href}
                href={i.href}
                onClick={onClose}
                className={cn(
                  "flex items-center gap-2.5 rounded-full px-3.5 py-2 text-[13px] font-medium transition-all",
                  active
                    ? "bg-gold/15 text-gold shadow-xs ring-1 ring-gold/25"
                    : "text-ivory/70 hover:bg-ivory/5 hover:text-ivory",
                )}
              >
                <i.icon className="h-4 w-4" />
                {i.label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-ivory/10 p-3">
          <div className="flex items-center gap-2.5 rounded-md px-2 py-2">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ivory/10 text-xs font-semibold text-gold">
              {(session?.name ?? "U")
                .split(" ")
                .map((p) => p[0])
                .slice(0, 2)
                .join("")}
            </span>
            <div className="min-w-0 flex-1 leading-tight">
              <p className="truncate text-xs font-medium text-ivory">
                {session?.name}
              </p>
              <p className="text-[10px] text-ivory/50">
                {session ? roleLabels[session.role] : ""}
              </p>
            </div>
            <button
              onClick={() => {
                signOut();
                router.push("/");
              }}
              title="Sign out"
              aria-label="Sign out"
              className="rounded p-1.5 text-ivory/50 hover:bg-ivory/10 hover:text-gold"
            >
              <LogOut className="h-3.5 w-3.5" />
            </button>
          </div>
          <Link
            href="/"
            className="mt-2 flex items-center justify-center rounded-full border border-ivory/15 px-3 py-1.5 text-[11px] font-medium text-ivory/70 transition-colors hover:bg-ivory/5 hover:text-gold"
          >
            ← Back to site
          </Link>
        </div>
      </aside>
    </>
  );
}

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const { session, signIn } = useStore();
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);

  const signInGate = (
    <div className="flex min-h-screen items-center justify-center bg-ivory px-4">
      <div className="w-full max-w-sm rounded-[2rem] border border-border bg-card p-8 shadow-[0_20px_50px_rgba(14,28,43,0.06)]">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy text-gold">
            <KeyRound className="h-4 w-4" />
          </span>
          <div>
            <h1 className="font-display text-xl font-semibold text-navy">
              Admin Console
            </h1>
            <p className="text-[10px] uppercase tracking-[0.2em] text-slate-light">
              Sterling &amp; Associates
            </p>
          </div>
        </div>
        <p className="mt-4 text-sm text-slate">
          Sign in to manage inquiries, consultations, and clients. This is a
          demo — no real credentials are required.
        </p>

        <div className="mt-6 space-y-2.5">
          <button
            onClick={() => signIn("demo@legalflow.ai", "owner")}
            className="h-10 w-full rounded-full bg-navy px-4 text-sm font-semibold text-ivory transition-colors hover:bg-navy-800"
          >
            Sign in as Owner
          </button>
          <button
            onClick={() => signIn("attorney@legalflow.ai", "attorney")}
            className="h-10 w-full rounded-full border border-border px-4 text-sm font-semibold text-navy transition-colors hover:border-gold/60 hover:bg-ivory"
          >
            Sign in as Attorney
          </button>
          <button
            onClick={() => signIn("reception@legalflow.ai", "receptionist")}
            className="h-10 w-full rounded-full border border-border px-4 text-sm font-semibold text-navy transition-colors hover:border-gold/60 hover:bg-ivory"
          >
            Sign in as Receptionist
          </button>
        </div>

        <div className="mt-6 flex items-center gap-2 rounded-2xl bg-warning/10 px-3.5 py-2.5 text-[11px] leading-snug text-[#7a5a1f]">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
          Demo access only. Never enter real credentials or confidential data.
        </div>
      </div>
    </div>
  );

  if (!session) return <>{signInGate}</>;

  return (
    <div className="min-h-screen bg-ivory">
      <DashboardSidebar open={open} onClose={() => setOpen(false)} />
      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-border/80 bg-ivory/85 px-4 backdrop-blur-xl lg:px-8">
          <div className="flex items-center gap-3">
            <button
              className="rounded p-1.5 text-slate hover:bg-navy/5 lg:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle sidebar"
            >
              <Menu className="h-5 w-5" />
            </button>
            <span className="eyebrow hidden sm:inline">
              {pathname.split("/dashboard")[1]?.replace(/\//g, " · ") || "Overview"}
            </span>
            <span className="hidden rounded-full border border-gold/40 bg-gold/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-navy md:inline">
              Demo
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-xs font-medium text-navy">{session.name}</p>
              <p className="text-[10px] uppercase tracking-wider text-slate-light">
                {roleLabels[session.role]}
              </p>
            </div>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-navy text-xs font-semibold text-gold">
              {session.name
                .split(" ")
                .map((p) => p[0])
                .slice(0, 2)
                .join("")}
            </span>
          </div>
        </header>
        <main className="p-4 lg:p-8">{children}</main>
      </div>
    </div>
  );
}

// Next.js requires a default export from layout files. The actual shell is
// exported as `DashboardShell` for use inside child pages.
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}