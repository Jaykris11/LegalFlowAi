"use client";

import * as React from "react";
import { CheckSquare, Clock3, AlertTriangle, CalendarDays } from "lucide-react";
import { useStore } from "@/lib/store/store-provider";
import { useNow } from "@/lib/use-now";
import { DashboardShell } from "@/components/dashboard/shell";
import { relativeTime, formatDateTime } from "@/lib/utils";
import { practiceAreaLabels } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input, Field, Select } from "@/components/ui/input";
import type { FollowUpTask } from "@/lib/types";

const priorityStyles: Record<string, string> = {
  high: "bg-danger/10 text-danger border-danger/20",
  medium: "bg-warning/10 text-warning border-warning/20",
  low: "bg-slate/10 text-slate border-slate/20",
};

export default function FollowUpsPage() {
  const { tasks, toggleTask, addTask, inquiries } = useStore();
  const [showForm, setShowForm] = React.useState(false);
  const [title, setTitle] = React.useState("");
  const [due, setDue] = React.useState("");
  const [priority, setPriority] = React.useState<FollowUpTask["priority"]>("medium");
  const [inquiryId, setInquiryId] = React.useState("");
  const now = useNow();

  const open = tasks.filter((t) => !t.completed).length;
  const today = tasks.filter(
    (t) => !t.completed && new Date(t.dueAt).getTime() <= now + 86400000,
  ).length;

  const sorted = [...tasks].sort((a, b) => {
    if (a.completed !== b.completed) return a.completed ? 1 : -1;
    return new Date(a.dueAt).getTime() - new Date(b.dueAt).getTime();
  });

  return (
    <DashboardShell>
      <div className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-semibold text-navy">Follow-ups</h1>
            <p className="mt-1 text-sm text-slate-light">
              {open} open · {today} due in the next 24 hours
            </p>
          </div>
          <Button onClick={() => setShowForm((v) => !v)}>
            <CheckSquare className="h-4 w-4" /> New follow-up
          </Button>
        </div>

        {showForm && (
          <div className="grid gap-4 rounded-xl border border-border bg-card p-5 lg:grid-cols-2">
            <Field label="Title">
              <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Call client re: documents" />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Due date">
                <Input type="date" value={due} onChange={(e) => setDue(e.target.value)} />
              </Field>
              <Field label="Priority">
                <Select value={priority} onChange={(e) => setPriority(e.target.value as FollowUpTask["priority"])}>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </Select>
              </Field>
            </div>
            <Field label="Related inquiry (optional)">
              <Select value={inquiryId} onChange={(e) => setInquiryId(e.target.value)}>
                <option value="">None</option>
                {inquiries.map((i) => (
                  <option key={i.id} value={i.id}>{i.reference} · {i.name}</option>
                ))}
              </Select>
            </Field>
            <div className="flex items-end gap-2">
              <Button
                disabled={!title || !due}
                onClick={() => {
                  addTask({ title, dueAt: new Date(`${due}T09:00:00`).toISOString(), priority, inquiryId: inquiryId || undefined });
                  setTitle("");
                  setDue("");
                  setPriority("medium");
                  setShowForm(false);
                }}
              >
                Create follow-up
              </Button>
            </div>
          </div>
        )}

        <div className="grid gap-4 md:grid-cols-2">
          {sorted.map((t) => {
            const overdue = !t.completed && new Date(t.dueAt).getTime() < now;
            return (
              <div
                key={t.id}
                className={`flex items-start gap-3 rounded-xl border bg-card p-4 transition-colors ${
                  t.completed ? "border-border opacity-60" : overdue ? "border-danger/40" : "border-border"
                }`}
              >
                <button
                  onClick={() => toggleTask(t.id)}
                  aria-label={t.completed ? "Mark incomplete" : "Mark complete"}
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 ${
                    t.completed ? "border-gold bg-gold text-navy" : "border-slate-light/40"
                  }`}
                >
                  {t.completed && <span className="text-xs font-bold">✓</span>}
                </button>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className={`text-sm font-medium ${t.completed ? "text-slate line-through" : "text-navy"}`}>
                      {t.title}
                    </p>
                    <span className={`rounded-full border px-2 py-0.5 text-[10px] font-medium capitalize ${priorityStyles[t.priority]}`}>
                      {t.priority}
                    </span>
                    {overdue && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-danger/10 px-2 py-0.5 text-[10px] font-medium text-danger">
                        <AlertTriangle className="h-2.5 w-2.5" /> Overdue
                      </span>
                    )}
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-x-3 text-xs text-slate-light">
                    <span className="inline-flex items-center gap-1">
                      <Clock3 className="h-3 w-3" />
                      {formatDateTime(t.dueAt)}
                    </span>
                    {t.inquiryId && (
                      <span className="inline-flex items-center gap-1">
                        <CalendarDays className="h-3 w-3" />
                        {practiceAreaLabels[inquiries.find((i) => i.id === t.inquiryId)?.category as "divorce-separation"] ?? ""}
                      </span>
                    )}
                    <span className="text-[11px]">{relativeTime(t.createdAt, now)}</span>
                  </div>
                </div>
              </div>
            );
          })}
          {sorted.length === 0 && (
            <p className="col-span-2 rounded-xl border border-dashed border-border bg-card py-16 text-center text-sm text-slate-light">
              No follow-ups yet.
            </p>
          )}
        </div>
      </div>
    </DashboardShell>
  );
}