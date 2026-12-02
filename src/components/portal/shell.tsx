"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ShieldCheck,
  LayoutDashboard,
  CalendarDays,
  FileText,
  MessagesSquare,
  Settings,
  LogOut,
  ArrowLeft,
  Lock,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useStore } from "@/lib/store/store-provider";

const NAV = [
  { href: "/portal", label: "Overview", icon: LayoutDashboard },
  { href: "/portal/consultations", label: "Consultations", icon: CalendarDays },
  { href: "/portal/documents", label: "Documents", icon: FileText },
  { href: "/portal/messages", label: "Messages", icon: MessagesSquare },
  { href: "/portal/settings", label: "Account", icon: Settings },
];

export function PortalShell({ children }: { children: React.ReactNode }) {
  const { session, signIn, signOut } = useStore();
  const pathname = usePathname();
  const router = useRouter();
  const [email, setEmail] = React.useState("jordan.whitfield@example.com");

  if (!session || !session.portal) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ivory px-4">
        <div className="w-full max-w-sm rounded-[2rem] border border-border bg-card p-8 shadow-[0_20px_50px_rgba(14,28,43,0.06)]">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy text-gold">
              <Lock className="h-4 w-4" />
            </span>
            <div className="leading-none">
              <h1 className="font-display text-xl font-semibold text-navy">Client Portal</h1>
              <p className="mt-0.5 text-[10px] uppercase tracking-[0.2em] text-slate-light">
                Sterling &amp; Associates
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm text-slate">
            Secure access to your consultations, documents, and secure messages.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (signIn(email, "owner", true)) router.push("/portal");
            }}
            className="mt-5 space-y-3.5"
          >
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate">Email address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-11 w-full rounded-xl border border-border bg-white px-3.5 text-sm text-navy focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/25"
              />
            </div>
            <button
              type="submit"
              className="h-11 w-full rounded-full bg-navy px-5 text-sm font-semibold text-ivory transition-colors hover:bg-navy-800"
            >
              Sign in securely
            </button>
          </form>
          <div className="mt-5 rounded-lg bg-ivory-dim px-3 py-2 text-[11px] leading-snug text-slate">
            Demo client: <span className="font-medium text-navy">jordan.whitfield@example.com</span>
            {" "}— any password. Fictional data only.
          </div>
          <Link
            href="/"
            className="mt-4 flex items-center justify-center gap-1 text-[11px] text-slate hover:text-navy"
          >
            <ArrowLeft className="h-3 w-3" /> Back to website
          </Link>
        </div>
      </div>
    );
  }

  const initials = session.name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");

  return (
    <div className="min-h-screen bg-ivory">
      <header className="sticky top-0 z-20 border-b border-border/80 bg-ivory/85 backdrop-blur-xl">
        <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-4 lg:px-8">
          <Link href="/portal" className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy text-gold">
              <ShieldCheck className="h-4 w-4" />
            </span>
            <div className="leading-none">
              <p className="font-display text-base font-semibold text-navy">
                Sterling <span className="font-display-italic font-normal text-gold">&amp;</span> Associates
              </p>
              <p className="mt-0.5 text-[9px] uppercase tracking-[0.22em] text-slate-light">Client Portal</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 rounded-full border border-border/90 bg-white/70 p-1 md:flex">
            {NAV.map((n) => {
              const active = pathname === n.href;
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  className={cn(
                    "flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all",
                    active ? "bg-navy text-ivory shadow-xs" : "text-slate hover:text-navy",
                  )}
                >
                  <n.icon className="h-3.5 w-3.5" />
                  {n.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <span className="hidden text-right sm:block">
              <span className="block text-xs font-medium text-navy">{session.name}</span>
              <span className="block text-[10px] uppercase tracking-wider text-slate-light">Client</span>
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-navy text-xs font-semibold text-gold">
              {initials}
            </span>
            <button
              onClick={() => {
                signOut();
                router.push("/portal");
              }}
              title="Sign out"
              aria-label="Sign out"
              className="rounded p-1.5 text-slate hover:bg-navy/5 hover:text-navy"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        <nav className="flex gap-1 overflow-x-auto border-t border-border px-3 py-2 md:hidden">
          {NAV.map((n) => {
            const active = pathname === n.href;
            return (
              <Link
                key={n.href}
                href={n.href}
                className={cn(
                  "flex shrink-0 items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium",
                  active ? "bg-navy text-ivory" : "text-slate hover:bg-navy/5",
                )}
              >
                <n.icon className="h-3.5 w-3.5" />
                {n.label}
              </Link>
            );
          })}
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 lg:px-8 lg:py-8">{children}</main>

      <footer className="mx-auto max-w-6xl px-4 pb-8 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4 text-[11px] text-slate-light">
          <span>© 2026 Sterling &amp; Associates Family Law · Fictional demonstration.</span>
          <Link href="/" className="hover:text-navy">
            Back to website
          </Link>
        </div>
      </footer>
    </div>
  );
}