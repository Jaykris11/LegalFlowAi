"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Save, CheckCircle2, LogOut, ShieldCheck } from "lucide-react";
import { useStore } from "@/lib/store/store-provider";
import { cn } from "@/lib/utils";

export default function PortalSettings() {
  const { session, clients, updateClient, signOut } = useStore();
  const router = useRouter();
  const clientId = session?.clientId ?? "";
  const me = clients.find((c) => c.id === clientId);

  const [form, setForm] = React.useState({
    name: me?.name ?? session?.name ?? "",
    email: me?.email ?? "",
    phone: me?.phone ?? "",
    preferredContact: me?.preferredContact ?? ("email" as "email" | "phone"),
  });
  const [saved, setSaved] = React.useState(false);

  const set = (k: keyof typeof form, v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    setSaved(false);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-semibold text-navy">Account</h1>
        <p className="mt-1 text-sm text-slate-light">Manage your contact details and preferences.</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-xl border border-border bg-card p-5">
          <h2 className="font-display text-base font-semibold text-navy">Contact details</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Field label="Full name">
              <input value={form.name} onChange={(e) => set("name", e.target.value)} className={inputCls} />
            </Field>
            <Field label="Email">
              <input type="email" value={form.email} onChange={(e) => set("email", e.target.value)} className={inputCls} />
            </Field>
            <Field label="Phone">
              <input value={form.phone} onChange={(e) => set("phone", e.target.value)} className={inputCls} />
            </Field>
            <Field label="Preferred contact">
              <select
                value={form.preferredContact}
                onChange={(e) => set("preferredContact", e.target.value)}
                className={inputCls}
              >
                <option value="email">Email</option>
                <option value="phone">Phone</option>
              </select>
            </Field>
          </div>
          <div className="mt-5 flex items-center gap-3">
            <button
              onClick={() => {
                updateClient(clientId, {
                  name: form.name,
                  email: form.email,
                  phone: form.phone,
                  preferredContact: form.preferredContact,
                });
                setSaved(true);
              }}
              className="flex items-center gap-1.5 rounded-md bg-navy px-4 py-2.5 text-sm font-semibold text-ivory hover:bg-navy-700"
            >
              <Save className="h-4 w-4" /> Save changes
            </button>
            {saved && (
              <span className="flex items-center gap-1 text-sm text-success">
                <CheckCircle2 className="h-4 w-4" /> Saved
              </span>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border border-border bg-card p-5">
            <h2 className="font-display text-base font-semibold text-navy">Account</h2>
            <div className="mt-3 space-y-2 text-xs">
              <Row label="Portal access" value={me?.portalAccess ? "Enabled" : "Disabled"} good={me?.portalAccess} />
              <Row label="Client since" value={me ? new Date(me.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "short" }) : "—"} />
              <Row label="Sign-in" value={form.email} />
            </div>
            <button
              onClick={() => { signOut(); router.push("/portal"); }}
              className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-md border border-border px-3 py-2 text-sm font-medium text-slate hover:bg-ivory"
            >
              <LogOut className="h-3.5 w-3.5" /> Sign out
            </button>
          </div>
          <div className="flex items-start gap-2 rounded-xl border border-border bg-card p-4 text-[11px] leading-snug text-slate">
            <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" />
            <span>Authentication here is a demo. In production, the portal uses Supabase Auth with row-level security so clients can only access their own records.</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const inputCls =
  "h-10 w-full rounded-md border border-border bg-white px-3 text-sm text-navy focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/25";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-medium text-slate">{label}</span>
      {children}
    </label>
  );
}

function Row({ label, value, good }: { label: string; value: string; good?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-slate-light">{label}</span>
      <span className={cn("truncate font-medium", good ? "text-success" : "text-navy")}>{value}</span>
    </div>
  );
}