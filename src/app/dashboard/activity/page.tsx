"use client";

import * as React from "react";
import {
  Activity,
  Inbox,
  CalendarDays,
  FileText,
  UserRound,
  ArrowRight,
} from "lucide-react";
import { useStore } from "@/lib/store/store-provider";
import { DashboardShell } from "@/components/dashboard/shell";
import { formatDateTime } from "@/lib/utils";

const actionIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  "inquiry.created": Inbox,
  "inquiry.status_changed": ArrowRight,
  "inquiry.assigned": UserRound,
  "inquiry.note_added": FileText,
  "consultation.created": CalendarDays,
  "consultation.rescheduled": CalendarDays,
  "consultation.status_changed": CalendarDays,
  "document.uploaded": FileText,
  "document.removed": FileText,
  system: Activity,
};

function actionMeta(action: string) {
  const Icon = actionIcons[action] ?? Activity;
  return { Icon };
}

type Filter = "all" | "inquiries" | "consultations" | "documents" | "ai";

export default function ActivityPage() {
  const { auditLogs, inquiries, consultations } = useStore();
  const [filter, setFilter] = React.useState<Filter>("all");
  const [autoScroll, setAutoScroll] = React.useState(true);
  const scrollRef = React.useRef<HTMLDivElement>(null);

  const filtered = auditLogs.filter((log) => {
    if (filter === "all") return true;
    if (filter === "ai") return log.action.includes("ai") || inquiries.some((i) => i.notes.some((n) => n.authorName.includes("AI")));
    if (filter === "inquiries") return log.targetType === "inquiry";
    if (filter === "consultations") return log.targetType === "consultation";
    if (filter === "documents") return log.targetType === "document";
    return true;
  });

  React.useEffect(() => {
    if (!autoScroll) return;
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [auditLogs.length, autoScroll]);

  const handleFilter = (f: Filter) => {
    setFilter(f);
  };

  return (
    <DashboardShell>
      <div className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display text-2xl font-semibold text-navy">Activity</h1>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-success/10 px-2 py-0.5 text-[11px] font-medium text-success">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-success" />
                </span>
                Live
              </span>
            </div>
            <p className="mt-1 text-sm text-slate-light">
              Every intake, status change, and booking — in order, with the staff member who acted.
            </p>
          </div>
          <label className="flex items-center gap-2 text-xs text-slate">
            <input
              type="checkbox"
              checked={autoScroll}
              onChange={(e) => setAutoScroll(e.target.checked)}
              className="h-3.5 w-3.5 accent-navy"
            />
            Auto-scroll
          </label>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {([
            ["all", "All"],
            ["inquiries", "Inquiries"],
            ["consultations", "Consultations"],
            ["documents", "Documents"],
            ["ai", "AI intake"],
          ] as const).map(([v, l]) => (
            <button
              key={v}
              onClick={() => handleFilter(v)}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                filter === v
                  ? "border-navy bg-navy text-ivory"
                  : "border-border text-slate hover:bg-navy/5"
              }`}
            >
              {l}
            </button>
          ))}
        </div>

        <div
          ref={scrollRef}
          className="max-h-[calc(100vh-15rem)] overflow-y-auto rounded-xl border border-border bg-card"
        >
          <div className="divide-y divide-border">
            {filtered.length === 0 && (
              <div className="px-5 py-16 text-center text-sm text-slate-light">
                No activity yet. New actions will appear here in real time.
              </div>
            )}
            {filtered.map((log) => {
              const { Icon } = actionMeta(log.action);
              return (
                <div
                  key={log.id}
                  className="flex items-start gap-3 px-5 py-3.5 transition-colors hover:bg-ivory/40"
                >
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy/5 text-navy">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-2">
                      <p className="text-sm text-navy">
                        <span className="font-semibold">{log.actorName}</span>{" "}
                        {verb(log.action)}{" "}
                        <span className="text-slate">
                          {targetLabel(log)}
                        </span>
                      </p>
                      {log.metadata && Object.keys(log.metadata).length > 0 && (
                        <span className="text-[11px] text-slate-light">
                          · {Object.entries(log.metadata)
                            .map(([k, v]) => `${k}: ${v}`)
                            .join(", ")}
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-[11px] text-slate-light">
                      {formatDateTime(log.createdAt)} · {log.targetType} · {log.targetId}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-border bg-card p-5">
            <p className="text-xs uppercase tracking-wide text-slate-light">Events logged</p>
            <p className="mt-2 font-display text-3xl font-semibold text-navy">{auditLogs.length}</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-5">
            <p className="text-xs uppercase tracking-wide text-slate-light">Inquiries received</p>
            <p className="mt-2 font-display text-3xl font-semibold text-navy">{inquiries.length}</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-5">
            <p className="text-xs uppercase tracking-wide text-slate-light">Consultations booked</p>
            <p className="mt-2 font-display text-3xl font-semibold text-navy">{consultations.length}</p>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}

function verb(action: string) {
  if (action.includes("status_changed")) return "changed the status of";
  if (action.includes("assigned")) return "assigned";
  if (action.includes("note_added")) return "added a note to";
  if (action.includes("created")) return "created";
  if (action.includes("rescheduled")) return "rescheduled";
  if (action.includes("uploaded")) return "uploaded";
  if (action.includes("removed")) return "removed";
  return "acted on";
}

function targetLabel(log: { targetType: string; targetId: string }) {
  return log.targetId;
}