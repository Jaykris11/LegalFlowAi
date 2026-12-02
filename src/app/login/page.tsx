"use client";

import * as React from "react";
import Link from "next/link";
import { ShieldCheck, KeyRound, ArrowLeft, Loader2 } from "lucide-react";
import { createBrowserSupabase } from "@/lib/supabase/browser";
import { resolveLoginDestination } from "@/app/actions";

const DEMO = [
  { label: "Owner", email: "demo@legalflow.ai" },
  { label: "Attorney", email: "attorney@legalflow.ai" },
  { label: "Receptionist", email: "reception@legalflow.ai" },
  { label: "Portal client", email: "jordan.whitfield@example.com" },
];

export default function LoginPage() {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const supabase = createBrowserSupabase();
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (signInError) {
        setError(signInError.message);
        return;
      }
      const dest = await resolveLoginDestination();
      window.location.href = dest === "/login" ? "/dashboard" : dest;
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-ivory px-4 py-12">
      <div className="w-full max-w-md">
        <div className="rounded-[2rem] border border-border bg-card p-8 shadow-[0_20px_50px_rgba(14,28,43,0.06)]">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy text-gold">
              <ShieldCheck className="h-4.5 w-4.5" />
            </span>
            <div className="leading-none">
              <h1 className="font-display text-xl font-semibold text-navy">LegalFlow AI</h1>
              <p className="mt-0.5 text-[10px] uppercase tracking-[0.2em] text-slate-light">
                Sterling &amp; Associates
              </p>
            </div>
          </div>

          <p className="mt-4 text-sm text-slate">
            Sign in to the admin console or your client portal.
          </p>

          <form onSubmit={onSubmit} className="mt-6 space-y-3.5">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate">Email address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@firm.com"
                className="h-11 w-full rounded-xl border border-border bg-white px-3.5 text-sm text-navy focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/25"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="h-11 w-full rounded-xl border border-border bg-white px-3.5 text-sm text-navy focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/25"
              />
            </div>

            {error && (
              <p className="rounded-xl bg-red-50 px-3.5 py-2 text-xs text-red-700">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-full bg-navy px-5 text-sm font-semibold text-ivory transition-colors hover:bg-navy-800 disabled:opacity-60"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <KeyRound className="h-4 w-4" />}
              Sign in
            </button>
          </form>

          <div className="mt-6 border-t border-border pt-4">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-light">
              Demo accounts · password Demo123!
            </p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {DEMO.map((d) => (
                <button
                  key={d.email}
                  type="button"
                  onClick={() => {
                    setEmail(d.email);
                    setPassword("Demo123!");
                    setError(null);
                  }}
                  className="rounded-md border border-border px-2.5 py-1.5 text-[11px] font-medium text-navy hover:bg-ivory"
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>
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
