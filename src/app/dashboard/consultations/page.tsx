"use client";

import * as React from "react";
import { CalendarDays, UserRound, Clock3, CheckCircle2, XCircle, AlertTriangle } from "lucide-react";
import { useStore } from "@/lib/store/store-provider";
import { DashboardShell } from "@/components/dashboard/shell";
import { formatDateTime, practiceAreaLabels } from "@/lib/utils";
import { staffProfiles } from "@/lib/data/seed";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/misc";

const statusStyles: Record<string, string> = {
  scheduled: "bg-gold/15 text-[#8a6d2f] border-gold/30",
  completed: "bg-success/10 text-success border-success/20",
  cancelled: "bg-danger/10 text-danger border-danger/20",
  no_show: "bg-slate/10 text-slate border-slate/20",
};

export default function ConsultationsPage() {
  const { consultations, rescheduleConsultation, updateConsultationStatus } = useStore();
  const [filter, setFilter] = React.useState<string>("all");

  const list = consultations
    .filter((c) => filter === "all" || c.status === filter)
    .sort((a, b) => new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime());

  return (
    <DashboardShell>
      <div className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-semibold text-navy">Consultations</h1>
            <p className="mt-1 text-sm text-slate-light">{consultations.length} appointments recorded</p>
          </div>
          <div className="flex gap-1.5">
            {["all", "scheduled", "completed", "cancelled"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`rounded-full border px-3 py-1 text-xs font-medium capitalize transition-colors ${
                  filter === f ? "bg-navy text-ivory border-navy" : "border-border text-slate hover:bg-navy/5"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {list.map((c) => {
            const attorney = staffProfiles.find((s) => s.id === c.attorneyId);
            return (
              <div key={c.id} className="rounded-xl border border-border bg-card p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <Avatar name={c.clientName} color="#1b3a63" size={44} />
                    <div>
                      <h2 className="font-display text-base font-semibold text-navy">{c.clientName}</h2>
                      <p className="text-xs text-slate-light">{practiceAreaLabels[c.practiceArea] ?? c.practiceArea}</p>
                    </div>
                  </div>
                  <span className={`rounded-full border px-2 py-0.5 text-[11px] font-medium capitalize ${statusStyles[c.status]}`}>
                    {c.status.replace("_", " ")}
                  </span>
                </div>

                <div className="mt-4 space-y-1.5 text-xs text-slate">
                  <p className="flex items-center gap-2">
                    <CalendarDays className="h-3.5 w-3.5 text-slate-light" />
                    {formatDateTime(c.scheduledAt)}
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock3 className="h-3.5 w-3.5 text-slate-light" />
                    {c.durationMinutes} min · {c.location}
                  </p>
                  <p className="flex items-center gap-2">
                    <UserRound className="h-3.5 w-3.5 text-slate-light" />
                    {attorney?.name ?? "TBD"}
                  </p>
                </div>

                {c.notes && (
                  <p className="mt-3 rounded-lg bg-ivory/50 p-2.5 text-xs leading-relaxed text-slate">
                    {c.notes}
                  </p>
                )}

                {c.reminderSent === false && c.status === "scheduled" && (
                  <div className="mt-3 flex items-center gap-2 rounded-lg bg-warning/10 p-2 text-[11px] text-warning">
                    <AlertTriangle className="h-3.5 w-3.5" />
                    Reminder not yet sent (&lt; 24h policy)
                  </div>
                )}

                <div className="mt-4 flex flex-wrap gap-2 border-t border-border pt-3">
                  {c.status === "scheduled" && (
                    <>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          const d = new Date(Date.now() + 3 * 86400000);
                          rescheduleConsultation(c.id, d.toISOString());
                        }}
                      >
                        Reschedule
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => updateConsultationStatus(c.id, "completed")}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" /> Complete
                      </Button>
                      <Button
                        size="sm"
                        variant="danger"
                        onClick={() => updateConsultationStatus(c.id, "cancelled")}
                      >
                        <XCircle className="h-3.5 w-3.5" /> Cancel
                      </Button>
                    </>
                  )}
                  {c.status === "completed" && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => updateConsultationStatus(c.id, "scheduled")}
                    >
                      Restore
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
          {list.length === 0 && (
            <p className="col-span-2 rounded-xl border border-dashed border-border bg-card py-16 text-center text-sm text-slate-light">
              No consultations match this filter.
            </p>
          )}
        </div>
      </div>
    </DashboardShell>
  );
}