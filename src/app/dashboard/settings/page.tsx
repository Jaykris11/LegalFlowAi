"use client";

import * as React from "react";
import {
  Settings as SettingsIcon,
  Bell,
  CalendarDays,
  Mail,
  Workflow,
  ShieldCheck,
  Save,
} from "lucide-react";
import { useStore } from "@/lib/store/store-provider";
import { DashboardShell } from "@/components/dashboard/shell";
import { organizationSettings as seedSettings } from "@/lib/data/seed";
import { Button } from "@/components/ui/button";
import { Input, Field } from "@/components/ui/input";

const integrations = [
  { id: "calcom", name: "Cal.com", icon: CalendarDays, desc: "Scheduling links & intake routing.", connected: false },
  { id: "gcal", name: "Google Calendar", icon: CalendarDays, desc: "Two-way availability & reminders.", connected: false },
  { id: "email", name: "Email (SMTP)", icon: Mail, desc: "Confirmation & reminder delivery.", connected: true },
  { id: "n8n", name: "n8n automation", icon: Workflow, desc: "Workflow hooks & webhooks.", connected: false },
];

export default function SettingsPage() {
  const { updateSettings } = useStore();
  const [saved, setSaved] = React.useState(false);

  const save = () => {
    updateSettings({});
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1500);
  };

  return (
    <DashboardShell>
      <div className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-semibold text-navy">Settings</h1>
            <p className="mt-1 text-sm text-slate-light">
              Firm configuration, notifications, AI behavior, and integrations.
            </p>
          </div>
          <div className="flex items-center gap-3">
            {saved && <span className="text-xs text-success">Saved ✓</span>}
            <Button onClick={save}>
              <Save className="h-4 w-4" /> Save changes
            </Button>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            <section className="rounded-xl border border-border bg-card p-5">
              <h2 className="font-display text-base font-semibold text-navy">Firm details</h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <Field label="Firm name">
                  <Input defaultValue="Sterling & Associates Family Law" />
                </Field>
                <Field label="Intake email">
                  <Input defaultValue="intake@sterlingassociates.example" />
                </Field>
                <Field label="Phone">
                  <Input defaultValue="(415) 555-0142" />
                </Field>
                <Field label="Address">
                  <Input defaultValue="1200 Montgomery Street, Suite 400" />
                </Field>
              </div>
            </section>

            <section className="rounded-xl border border-border bg-card p-5">
              <h2 className="flex items-center gap-2 font-display text-base font-semibold text-navy">
                <Bell className="h-4 w-4 text-gold" /> Notifications
              </h2>
              <div className="mt-3 space-y-2">
                {([
                  ["email", "Email notifications"],
                  ["sms", "SMS notifications"],
                  ["push", "Push notifications"],
                ] as const).map(([key, label]) => (
                  <label key={key} className="flex items-center justify-between rounded-lg border border-border px-3 py-2.5">
                    <span className="text-sm text-navy">{label}</span>
                    <input
                      type="checkbox"
                      checked={seedSettings.notifications[key]}
                      onChange={(e) => updateSettings({ notifications: { ...seedSettings.notifications, [key]: e.target.checked } })}
                      className="h-4 w-4 accent-navy"
                    />
                  </label>
                ))}
              </div>
            </section>

            <section className="rounded-xl border border-border bg-card p-5">
              <h2 className="flex items-center gap-2 font-display text-base font-semibold text-navy">
                <ShieldCheck className="h-4 w-4 text-gold" /> AI Receptionist
              </h2>
              <div className="mt-3 space-y-3">
                <label className="flex items-center justify-between rounded-lg border border-border px-3 py-2.5">
                  <span className="text-sm text-navy">Enable AI intake</span>
                  <input type="checkbox" checked={seedSettings.aiEnabled} onChange={(e) => updateSettings({ aiEnabled: e.target.checked })} className="h-4 w-4 accent-navy" />
                </label>
                <Field label="Escalation email">
                  <Input defaultValue={seedSettings.aiEscalationEmail} />
                </Field>
                <Field label="Consultation duration (min)">
                  <Input type="number" defaultValue={seedSettings.consultationDuration} />
                </Field>
              </div>
            </section>
          </div>

          <div className="space-y-4">
            <section className="rounded-xl border border-border bg-card p-5">
              <h2 className="flex items-center gap-2 font-display text-base font-semibold text-navy">
                <Workflow className="h-4 w-4 text-gold" /> Integrations
              </h2>
              <p className="mt-1 text-xs text-slate-light">
                Prepared for production; demo runs locally without credentials.
              </p>
              <div className="mt-3 space-y-2">
                {integrations.map((i) => (
                  <div key={i.id} className="flex items-start gap-2 rounded-lg border border-border p-3">
                    <i.icon className="mt-0.5 h-4 w-4 shrink-0 text-slate" />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-navy">{i.name}</p>
                      <p className="text-[11px] leading-snug text-slate-light">{i.desc}</p>
                    </div>
                    <span className={`shrink-0 rounded-full px-1.5 py-0.5 text-[9px] font-medium ${i.connected ? "bg-success/10 text-success" : "bg-slate/10 text-slate"}`}>
                      {i.connected ? "Ready" : "Demo"}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-xl border border-border bg-ivory/50 p-5">
              <h2 className="flex items-center gap-2 font-display text-base font-semibold text-navy">
                <SettingsIcon className="h-4 w-4 text-slate" /> System
              </h2>
              <div className="mt-2 space-y-1.5 text-xs text-slate">
                <p>Time zone: America/Los_Angeles</p>
                <p>Store: local demo (localStorage)</p>
                <p>Data labeled fictional throughout</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}