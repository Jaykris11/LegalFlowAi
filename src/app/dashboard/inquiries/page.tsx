"use client";

import * as React from "react";
import {
  Search,
  MoreVertical,
  Phone,
  Mail,
  UserRound,
  Clock3,
  FileText,
  Send,
} from "lucide-react";
import { useStore } from "@/lib/store/store-provider";
import { useNow } from "@/lib/use-now";
import { DashboardShell } from "@/components/dashboard/shell";
import {
  inquiryStatusOrder,
  relativeTime,
  formatDateTime,
  inquiryStatusMeta as sm,
  leadSourceLabels,
  practiceAreaLabels as pal,
} from "@/lib/utils";
import type { Inquiry, InquiryStatus } from "@/lib/types";
import { staffProfiles } from "@/lib/data/seed";
import { Button } from "@/components/ui/button";
import { Input, Textarea, Select } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const statusColors: Record<InquiryStatus, string> = {
  new: "bg-info/10 text-info border-info/20",
  awaiting_review: "bg-warning/10 text-warning border-warning/20",
  contacted: "bg-navy/10 text-navy border-navy/20",
  consultation_scheduled: "bg-gold/15 text-[#8a6d2f] border-gold/30",
  converted: "bg-success/10 text-success border-success/20",
  closed: "bg-slate/10 text-slate border-slate/20",
};

export default function InquiriesPage() {
  const { inquiries, updateInquiryStatus, assignInquiry, addInquiryNote } =
    useStore();
  const [query, setQuery] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState<InquiryStatus | "all">("all");
  const [sort, setSort] = React.useState<"newest" | "oldest" | "name">("newest");
  const [selected, setSelected] = React.useState<string | null>(null);
  const [note, setNote] = React.useState("");
  const [assign, setAssign] = React.useState("");

  const now = useNow();

  const filtered = React.useMemo(() => {
    const list = inquiries.filter((i) => {
      const matchQ =
        !query ||
        i.name.toLowerCase().includes(query.toLowerCase()) ||
        i.reference.toLowerCase().includes(query.toLowerCase()) ||
        i.email.toLowerCase().includes(query.toLowerCase());
      const matchS = statusFilter === "all" || i.status === statusFilter;
      return matchQ && matchS;
    });
    return [...list].sort((a, b) => {
      if (sort === "name") return a.name.localeCompare(b.name);
      return sort === "newest"
        ? new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
        : new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime();
    });
  }, [inquiries, query, statusFilter, sort]);

  const selectedInq = inquiries.find((i) => i.id === selected) || null;

  return (
    <DashboardShell>
      <div className="space-y-5">
        <div>
          <h1 className="font-display text-2xl font-semibold text-navy">Inquiries</h1>
          <p className="mt-1 text-sm text-slate-light">
            {filtered.length} of {inquiries.length} inquiries
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-light" />
            <Input
              placeholder="Search name, ref, email…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-64 pl-9"
              aria-label="Search inquiries"
            />
          </div>
          <Select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as InquiryStatus | "all")}
            className="w-40"
            aria-label="Filter by status"
          >
            <option value="all">All statuses</option>
            {inquiryStatusOrder.map((s) => (
              <option key={s} value={s}>
                {sm[s].label}
              </option>
            ))}
          </Select>
          <Select
            value={sort}
            onChange={(e) => setSort(e.target.value as typeof sort)}
            className="w-36"
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="name">Name A–Z</option>
          </Select>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          <div className="overflow-hidden rounded-xl border border-border bg-card lg:col-span-2">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-ivory/40 text-xs uppercase tracking-wide text-slate-light">
                  <th className="px-4 py-3 font-medium">Reference</th>
                  <th className="px-4 py-3 font-medium">Client</th>
                  <th className="px-4 py-3 font-medium">Category</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">Source</th>
                  <th className="px-4 py-3 font-medium">Age</th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((inq) => {
                  const meta = sm[inq.status];
                  return (
                    <tr
                      key={inq.id}
                      onClick={() => {
                        setSelected(inq.id);
                        setAssign(inq.assignedStaffId ?? "");
                      }}
                      className={cn(
                        "cursor-pointer transition-colors hover:bg-ivory/40",
                        selected === inq.id && "bg-gold/5",
                      )}
                    >
                      <td className="px-4 py-3 font-mono text-xs text-slate">{inq.reference}</td>
                      <td className="px-4 py-3">
                        <p className="font-medium text-navy">{inq.name}</p>
                        <p className="text-xs text-slate-light">{inquiryEmail(inq)}</p>
                      </td>
                      <td className="px-4 py-3 text-slate">{pal[inq.category] ?? inq.category}</td>
                      <td className="px-4 py-3">
                        <span className={cn("rounded-full border px-2 py-0.5 text-[11px] font-medium", meta.className)}>
                          {meta.label}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-light">{leadSourceLabels[inq.source]}</td>
                      <td className="px-4 py-3 text-xs text-slate-light">{relativeTime(inq.updatedAt, now)}</td>
                      <td className="px-4 py-3 text-right">
                        <button
                          onClick={() => setSelected(inq.id)}
                          aria-label="Open inquiry"
                          className="rounded p-1 text-slate-light hover:bg-navy/5 hover:text-navy"
                        >
                          <MoreVertical className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-4 py-12 text-center text-sm text-slate-light">
                      No inquiries match your filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="lg:col-span-1">
            {selectedInq ? (
              <InquiryDetail
                key={selectedInq.id}
                inquiry={selectedInq}
                assign={assign}
                setAssign={setAssign}
                note={note}
                setNote={setNote}
                now={now}
                onStatus={updateInquiryStatus}
                onAssign={() => assignInquiry(selectedInq.id, assign)}
                onAddNote={() => {
                  if (note.trim()) {
                    addInquiryNote(selectedInq.id, note.trim());
                    setNote("");
                  }
                }}
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card p-8 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-ivory-dim text-slate-light">
                  <FileText className="h-5 w-5" />
                </div>
                <p className="mt-3 text-sm font-medium text-navy">Select an inquiry</p>
                <p className="mt-1 text-xs text-slate-light">
                  View details, status, notes, and assignment.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}

function inquiryEmail(i: Inquiry) {
  return i.email;
}

function InquiryDetail({
  inquiry,
  assign,
  setAssign,
  note,
  setNote,
  now,
  onStatus,
  onAssign,
  onAddNote,
}: {
  inquiry: Inquiry;
  assign: string;
  setAssign: (v: string) => void;
  note: string;
  setNote: (v: string) => void;
  now: number;
  onStatus: (id: string, s: InquiryStatus) => void;
  onAssign: () => void;
  onAddNote: () => void;
}) {
  const meta = sm[inquiry.status];

  return (
    <div className="max-h-[calc(100vh-13rem)] overflow-y-auto rounded-xl border border-border bg-card p-5">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="font-mono text-xs text-slate-light">{inquiry.reference}</p>
          <h2 className="mt-1 font-display text-lg font-semibold text-navy">
            {inquiry.name}
          </h2>
        </div>
        <span className={cn("rounded-full border px-2 py-0.5 text-[11px] font-medium", meta.className)}>
          {meta.label}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
        <div className="flex items-center gap-2 text-slate">
          <Mail className="h-3.5 w-3.5 shrink-0 text-slate-light" />
          <span className="break-all">{inquiryEmail(inquiry)}</span>
        </div>
        <div className="flex items-center gap-2 text-slate">
          <Phone className="h-3.5 w-3.5 shrink-0 text-slate-light" />
          <span className="truncate">{inquiry.phone}</span>
        </div>
        <div className="flex items-center gap-2 text-slate">
          <UserRound className="h-3.5 w-3.5 shrink-0 text-slate-light" />
          {pal[inquiry.category] ?? inquiry.category}
        </div>
        <div className="flex items-center gap-2 text-slate">
          <Clock3 className="h-3.5 w-3.5 shrink-0 text-slate-light" />
          {leadSourceLabels[inquiry.source]}
        </div>
        <div className="flex items-center gap-2 text-slate">
          <FileText className="h-3.5 w-3.5 shrink-0 text-slate-light" />
          {inquiry.preferredContact}
        </div>
        <div className="flex items-center gap-2 text-slate">
          <UserRound className="h-3.5 w-3.5 shrink-0 text-slate-light" />
          Created {formatDateTime(inquiry.createdAt)}
        </div>
      </div>

      <div className="mt-4 rounded-lg bg-ivory/50 p-3">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-light">Description</p>
        <p className="mt-1 text-sm leading-relaxed text-navy">{inquiry.description}</p>
      </div>

      <div className="mt-4">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-light">Status</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {inquiryStatusOrder.map((s) => (
            <button
              key={s}
              onClick={() => onStatus(inquiry.id, s)}
              className={cn(
                "rounded-full border px-2 py-0.5 text-[11px] font-medium transition-colors",
                inquiry.status === s
                  ? statusColors[s]
                  : "border-border text-slate-light hover:bg-navy/5",
              )}
            >
              {sm[s].label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-light">Assign</p>
        <div className="mt-2 flex gap-2">
          <Select value={assign} onChange={(e) => setAssign(e.target.value)} className="flex-1">
            <option value="">Unassigned</option>
            {staffProfiles.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </Select>
          <Button size="sm" variant="outline" onClick={onAssign}>
            Assign
          </Button>
        </div>
      </div>

      <div className="mt-4">
        <div className="flex items-center gap-2">
          <FileText className="h-3.5 w-3.5 text-slate-light" />
          <p className="text-xs font-medium uppercase tracking-wide text-slate-light">Internal notes</p>
        </div>
        <div className="mt-2 space-y-2">
          {inquiry.notes.length === 0 && (
            <p className="text-xs text-slate-light">No internal notes yet.</p>
          )}
          {inquiry.notes.map((n) => (
            <div key={n.id} className="rounded-lg border border-border bg-ivory/40 p-3">
              <p className="text-[11px] font-medium text-navy">{n.authorName}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-slate">{n.body}</p>
            </div>
          ))}
        </div>
        <Textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Add an internal note…"
          className="mt-2 min-h-[60px]"
        />
        <Button size="sm" className="mt-2" onClick={onAddNote}>
          <Send className="h-3.5 w-3.5" /> Add note
        </Button>
      </div>

      <div className="mt-4 border-t border-border pt-3">
        <p className="text-[10px] uppercase tracking-wider text-slate-light">History</p>
        <ul className="mt-2 space-y-1.5">
          {[...inquiry.history]
            .reverse()
            .map((h) => (
              <li key={h.id} className="flex items-center justify-between text-[11px] text-slate">
                <span>{sm[h.status].label}</span>
                <span className="text-slate-light">
                  {h.changedBy} · {relativeTime(h.changedAt, now)}
                </span>
              </li>
            ))}
        </ul>
      </div>
    </div>
  );
}