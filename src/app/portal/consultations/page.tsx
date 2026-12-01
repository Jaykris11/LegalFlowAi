"use client";

import * as React from "react";
import { CalendarDays, Clock3, MapPin, UserRound, CheckCircle2, XCircle } from "lucide-react";
import { useStore } from "@/lib/store/store-provider";
import { staffProfiles } from "@/lib/data/seed";
import { cn, formatTime, practiceAreaLabels } from "@/lib/utils";
import type { Consultation } from "@/lib/types";

const statusMeta: Record<Consultation["status"], { label: string; className: string }> = {
  scheduled: { label: "Scheduled", className: "border-gold/40 bg-gold/10 text-navy" },
  completed: { label: "Completed", className: "border-success/30 bg-success/10 text-success" },
  cancelled: { label: "Cancelled", className: "border-danger/30 bg-danger/10 text-danger" },
  no_show: { label: "No-show", className: "border-border bg-ivory text-slate" },
};

export default function PortalConsultations() {
  const { session, consultations, rescheduleConsultation, updateConsultationStatus } = useStore();
  const clientId = session?.clientId ?? "";
  const mine = consultations
    .filter((c) => c.clientId === clientId)
    .sort((a, b) => new Date(b.scheduledAt).getTime() - new Date(a.scheduledAt).getTime());

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-semibold text-navy">Consultations</h1>
        <p className="mt-1 text-sm text-slate-light">Your appointments and their details.</p>
      </div>

      {mine.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border bg-card p-12 text-center">
          <CalendarDays className="mx-auto h-6 w-6 text-slate-light" />
          <p className="mt-2 text-sm text-slate">You have no consultations yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {mine.map((c) => (
            <ConsultationCard
              key={c.id}
              consult={c}
              onReschedule={(iso) => rescheduleConsultation(c.id, iso)}
              onCancel={() => updateConsultationStatus(c.id, "cancelled")}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function ConsultationCard({
  consult,
  onReschedule,
  onCancel,
}: {
  consult: Consultation;
  onReschedule: (iso: string) => void;
  onCancel: () => void;
}) {
  const attorney = staffProfiles.find((s) => s.id === consult.attorneyId);
  const meta = statusMeta[consult.status];
  const d = new Date(consult.scheduledAt);
  const dateValue = d.toISOString().slice(0, 10);
  const timeValue = d.toTimeString().slice(0, 5);
  const [date, setDate] = React.useState(dateValue);
  const [time, setTime] = React.useState(timeValue);
  const [saved, setSaved] = React.useState(false);

  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex gap-4">
          <div className="flex flex-col items-center justify-center rounded-lg bg-navy px-4 py-3 text-ivory">
            <span className="text-[10px] uppercase tracking-wider text-ivory/60">
              {d.toLocaleString("en-US", { month: "short" })}
            </span>
            <span className="font-display text-2xl font-semibold">{d.getDate()}</span>
          </div>
          <div className="space-y-1 text-sm">
            <p className="font-medium text-navy">{practiceAreaLabels[consult.practiceArea]}</p>
            <p className="flex items-center gap-1.5 text-slate"><Clock3 className="h-3.5 w-3.5" /> {formatTime(consult.scheduledAt)} · {consult.durationMinutes} min</p>
            <p className="flex items-center gap-1.5 text-slate"><MapPin className="h-3.5 w-3.5" /> {consult.location}</p>
            {attorney && <p className="flex items-center gap-1.5 text-slate"><UserRound className="h-3.5 w-3.5" /> {attorney.name} · {attorney.title}</p>}
          </div>
        </div>
        <span className={cn("rounded-full border px-2.5 py-1 text-[11px] font-medium", meta.className)}>
          {meta.label}
        </span>
      </div>

      {consult.notes && (
        <p className="mt-3 rounded-lg bg-ivory-dim px-3 py-2 text-xs text-slate">{consult.notes}</p>
      )}

      {consult.status === "scheduled" && (
        <div className="mt-4 flex flex-wrap items-end gap-2 border-t border-border pt-3">
          <label className="text-[11px] text-slate-light">
            <span className="mb-1 block">New date</span>
            <input type="date" value={date} onChange={(e) => { setDate(e.target.value); setSaved(false); }} className="h-9 rounded-md border border-border bg-white px-2 text-sm text-navy focus:border-gold focus:outline-none" />
          </label>
          <label className="text-[11px] text-slate-light">
            <span className="mb-1 block">New time</span>
            <input type="time" value={time} onChange={(e) => { setTime(e.target.value); setSaved(false); }} className="h-9 rounded-md border border-border bg-white px-2 text-sm text-navy focus:border-gold focus:outline-none" />
          </label>
          <button
            onClick={() => {
              onReschedule(new Date(`${date}T${time}:00`).toISOString());
              setSaved(true);
            }}
            className="h-9 rounded-md bg-navy px-3 text-sm font-medium text-ivory hover:bg-navy-700"
          >
            Request change
          </button>
          <button
            onClick={onCancel}
            className="flex h-9 items-center gap-1.5 rounded-md border border-danger/30 px-3 text-sm font-medium text-danger hover:bg-danger/10"
          >
            <XCircle className="h-3.5 w-3.5" /> Cancel
          </button>
          {saved && (
            <span className="flex items-center gap-1 text-xs text-success">
              <CheckCircle2 className="h-3.5 w-3.5" /> Updated — the firm will confirm.
            </span>
          )}
        </div>
      )}
    </div>
  );
}