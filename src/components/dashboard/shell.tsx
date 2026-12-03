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
  ChevronRight,
} from "lucide-react";
import { cn, roleLabels } from "@/lib/utils";
import { useStore } from "@/lib/store/store-provider";
import type { Role } from "@/lib/types";

type NavItem = {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  roles: Role[];
  group: "Workspace" | "Client Pipeline" | "Operations";
};

const items: NavItem[] = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard, roles: ["owner", "administrator", "attorney", "paralegal", "receptionist"], group: "Workspace" },
  { href: "/dashboard/analytics", label: "Analytics", icon: TrendingUp, roles: ["owner", "administrator", "attorney"], group: "Workspace" },
  { href: "/dashboard/activity", label: "Activity Log", icon: Activity, roles: ["owner", "administrator", "attorney", "paralegal", "receptionist"], group: "Workspace" },

  { href: "/dashboard/inquiries", label: "Inquiries", icon: Inbox, roles: ["owner", "administrator", "attorney", "paralegal", "receptionist"], group: "Client Pipeline" },
  { href: "/dashboard/consultations", label: "Consultations", icon: CalendarDays, roles: ["owner", "administrator", "attorney", "paralegal", "receptionist"], group: "Client Pipeline" },
  { href: "/dashboard/clients", label: "Clients CRM", icon: Users, roles: ["owner", "administrator", "attorney", "paralegal"], group: "Client Pipeline" },
  { href: "/dashboard/follow-ups", label: "Follow-ups", icon: CheckSquare, roles: ["owner", "administrator", "attorney", "paralegal", "receptionist"], group: "Client Pipeline" },

  { href: "/dashboard/calendar", label: "Calendar", icon: CalendarDays, roles: ["owner", "administrator", "attorney", "paralegal"], group: "Operations" },
  { href: "/dashboard/documents", label: "Documents", icon: FileText, roles: ["owner", "administrator", "attorney", "paralegal"], group: "Operations" },
  { href: "/dashboard/ai-receptionist", label: "Intake Assistant", icon: Sparkles, roles: ["owner", "administrator", "attorney", "paralegal", "receptionist"], group: "Operations" },
  { href: "/dashboard/staff", label: "Staff", icon: UserCog, roles: ["owner", "administrator"], group: "Operations" },
  { href: "/dashboard/settings", label: "Settings", icon: Settings, roles: ["owner", "administrator"], group: "Operations" },
];

const groups: NavItem["group"][] = ["Workspace", "Client Pipeline", "Operations"];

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
        <div className="fixed inset-0 z-30 bg-navy/30 backdrop-blur-xs lg:hidden" onClick={onClose} />
      )}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-[#E8E5DE] bg-[#F7F6F3] text-[#37352F] transition-transform duration-300 lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        {/* Notion-style Workspace Switcher Header */}
        <div className="flex h-14 items-center justify-between border-b border-[#E8E5DE] px-4">
          <Link href="/dashboard" className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-navy text-[11px] font-semibold text-gold shadow-2xs">
              S&amp;A
            </span>
            <div className="leading-tight">
              <p className="text-[13px] font-semibold text-navy">Sterling &amp; Co.</p>
              <p className="text-[10px] text-slate-light">LegalFlow Workspace</p>
            </div>
          </Link>
          <button className="rounded p-1 text-slate hover:bg-black/5 lg:hidden" onClick={onClose} aria-label="Close">
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Grouped Notion Navigation */}
        <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-4">
          {groups.map((group) => {
            const groupItems = allowed.filter((i) => i.group === group);
            if (groupItems.length === 0) return null;
            return (
              <div key={group}>
                <p className="mb-1.5 px-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-light">
                  {group}
                </p>
                <div className="space-y-0.5">
                  {groupItems.map((i) => {
                    const active = pathname === i.href;
                    return (
                      <Link
                        key={i.href}
                        href={i.href}
                        onClick={onClose}
                        className={cn(
                          "flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-[13px] transition-all",
                          active
                            ? "border border-[#E5E1D8] bg-white font-semibold text-navy shadow-[0_1px_2px_rgba(14,28,43,0.04)]"
                            : "font-medium text-[#5A5750] hover:bg-black/[0.04] hover:text-navy",
                        )}
                      >
                        <i.icon className={cn("h-4 w-4", active ? "text-gold" : "text-slate-light")} />
                        {i.label}
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </nav>

        {/* Bottom Profile & Back to Site */}
        <div className="border-t border-[#E8E5DE] p-3">
          <div className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 hover:bg-black/[0.03]">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy text-[11px] font-semibold text-gold">
              {(session?.name ?? "U")
                .split(" ")
                .map((p) => p[0])
                .slice(0, 2)
                .join("")}
            </span>
            <div className="min-w-0 flex-1 leading-tight">
              <p className="truncate text-xs font-semibold text-navy">
                {session?.name}
              </p>
              <p className="text-[10px] text-slate-light">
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
              className="rounded p-1.5 text-slate-light hover:bg-black/5 hover:text-navy"
            >
              <LogOut className="h-3.5 w-3.5" />
            </button>
          </div>
          <Link
            href="/"
            className="mt-2 flex items-center justify-center rounded-lg border border-[#E5E1D8] bg-white px-3 py-1.5 text-[11px] font-medium text-slate transition-colors hover:border-gold hover:text-navy"
          >
            ← Back to public website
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

  const pageLabel =
    items.find((i) => i.href === pathname)?.label ?? "Overview";

  const signInGate = (
    <div className="flex min-h-screen items-center justify-center bg-[#F7F6F3] px-4">
      <div className="w-full max-w-sm rounded-2xl border border-[#E8E5DE] bg-white p-8 shadow-[0_20px_50px_rgba(14,28,43,0.06)]">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-gold">
            <KeyRound className="h-4 w-4" />
          </span>
          <div>
            <h1 className="font-display text-2xl font-semibold text-navy">
              Firm Workspace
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
            className="h-10 w-full rounded-lg bg-navy px-4 text-sm font-semibold text-ivory transition-colors hover:bg-navy-800"
          >
            Sign in as Owner
          </button>
          <button
            onClick={() => signIn("attorney@legalflow.ai", "attorney")}
            className="h-10 w-full rounded-lg border border-border px-4 text-sm font-semibold text-navy transition-colors hover:bg-[#F7F6F3]"
          >
            Sign in as Attorney
          </button>
          <button
            onClick={() => signIn("reception@legalflow.ai", "receptionist")}
            className="h-10 w-full rounded-lg border border-border px-4 text-sm font-semibold text-navy transition-colors hover:bg-[#F7F6F3]"
          >
            Sign in as Receptionist
          </button>
        </div>

        <div className="mt-6 flex items-center gap-2 rounded-xl bg-warning/10 px-3.5 py-2.5 text-[11px] leading-snug text-[#7a5a1f]">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
          Demo access only. Never enter real credentials or confidential data.
        </div>
      </div>
    </div>
  );

  if (!session) return <>{signInGate}</>;

  return (
    <div className="min-h-screen bg-white">
      <DashboardSidebar open={open} onClose={() => setOpen(false)} />
      <div className="lg:pl-64">
        {/* Notion-style Breadcrumb Topbar */}
        <header className="sticky top-0 z-20 flex h-12 items-center justify-between border-b border-[#EAE7E0] bg-white/90 px-4 backdrop-blur-md lg:px-8">
          <div className="flex items-center gap-2 text-xs">
            <button
              className="rounded p-1.5 text-slate hover:bg-black/5 lg:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle sidebar"
            >
              <Menu className="h-4 w-4" />
            </button>
            <span className="hidden font-medium text-slate-light sm:inline">
              Sterling &amp; Associates
            </span>
            <ChevronRight className="hidden h-3.5 w-3.5 text-slate-light sm:inline" />
            <span className="font-semibold text-navy">{pageLabel}</span>
            <span className="ml-2 hidden rounded-md border border-[#E6E2D8] bg-[#F7F6F3] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate md:inline">
              Demo
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="hidden text-xs font-medium text-slate sm:inline">
              {session.name}
            </span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-navy text-[11px] font-semibold text-gold">
              {session.name
                .split(" ")
                .map((p) => p[0])
                .slice(0, 2)
                .join("")}
            </span>
          </div>
        </header>
        <main className="mx-auto max-w-7xl p-5 lg:p-10">{children}</main>
      </div>
    </div>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
