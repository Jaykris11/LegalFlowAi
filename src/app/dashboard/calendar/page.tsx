"use client";

import * as React from "react";
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Clock3,
} from "lucide-react";
import { useStore } from "@/lib/store/store-provider";
import { DashboardShell } from "@/components/dashboard/shell";
import { Button } from "@/components/ui/button";
import { Input, Field, Select } from "@/components/ui/input";
import { Avatar } from "@/components/ui/misc";
import { cn, formatDate, formatTime, practiceAreaLabels } from "@/lib/utils";
import { staffProfiles } from "@/lib/data/seed";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function CalendarPage() {
  const { consultations, rescheduleConsultation, updateConsultationStatus, createConsultation } =
    useStore();
  const [view, setView] = React.useState<"month" | "week" | "day">("month");
  const [cursor, setCursor] = React.useState<Date>(() => new Date(0));
  const [selected, setSelected] = React.useState<string | null>(null);
  const [modalOpen, setModalOpen] = React.useState(false);
  const [draft, setDraft] = React.useState({
    clientName: "",
    clientEmail: "",
    practiceArea: "divorce-separation",
    date: "",
    time: "09:00",
    location: "Video Call",
    durationMinutes: 45,
    attorneyId: "stf_victoria",
  });

  // Initialise the calendar to "today" on the client only, so the prerender
  // stays pure (no current-time read during render).
  React.useEffect(() => {
    const today = new Date();
    // Client-only hydration of the calendar to "today" (prerender must stay pure).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCursor(today);
    const iso = today.toISOString().slice(0, 10);
    setDraft((d) => (d.date ? d : { ...d, date: iso }));
  }, []);

  const monthStart = new Date(cursor.getFullYear(), cursor.getMonth(), 1);
  const gridStart = new Date(monthStart);
  gridStart.setDate(gridStart.getDate() - gridStart.getDay());

  const eventsFor = (d: Date) =>
    consultations
      .filter((c) => {
        const cd = new Date(c.scheduledAt);
        return (
          cd.getDate() === d.getDate() &&
          cd.getMonth() === d.getMonth() &&
          cd.getFullYear() === d.getFullYear()
        );
      })
      .sort((a, b) => new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime());

  const selectedConsultation = consultations.find((c) => c.id === selected) || null;

  const shift = (delta: number) => {
    const d = new Date(cursor);
    if (view === "month") d.setMonth(d.getMonth() + delta);
    else if (view === "week") d.setDate(d.getDate() + delta * 7);
    else d.setDate(d.getDate() + delta);
    setCursor(d);
  };

  const openDay = (day: number) => {
    const d = new Date(cursor);
    d.setDate(day);
    setCursor(d);
    setView("day");
  };

  return (
    <DashboardShell>
      <div className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-semibold text-navy">Calendar</h1>
            <p className="mt-1 text-sm text-slate-light">
              {formatDate(monthStart.toISOString())} — consultations & availability
            </p>
          </div>
          <Button onClick={() => setModalOpen(true)}>
            <Plus className="h-4 w-4" /> New consultation
          </Button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-1.5">
            {([
              ["month", "Month"],
              ["week", "Week"],
              ["day", "Day"],
            ] as const).map(([v, l]) => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={cn(
                  "rounded-md border px-3 py-1.5 text-xs font-medium transition-colors",
                  view === v
                    ? "border-navy bg-navy text-ivory"
                    : "border-border text-slate hover:bg-navy/5",
                )}
              >
                {l}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => shift(-1)} aria-label="Previous" className="rounded border border-border p-1.5 text-slate hover:bg-navy/5">
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => setCursor(new Date())}
              className="px-3 py-1.5 text-xs font-medium text-navy hover:underline"
            >
              Today
            </button>
            <button onClick={() => shift(1)} aria-label="Next" className="rounded border border-border p-1.5 text-slate hover:bg-navy/5">
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card">
          {view === "month" && (
            <MonthView
              gridStart={gridStart}
              eventsFor={eventsFor}
              onOpenDay={openDay}
              onOpenEvent={setSelected}
            />
          )}
          {view === "week" && (
            <WeekView
              cursor={cursor}
              eventsFor={eventsFor}
              onOpenEvent={setSelected}
            />
          )}
          {view === "day" && (
            <DayView
              cursor={cursor}
              eventsFor={eventsFor}
              onOpenEvent={setSelected}
            />
          )}
        </div>

        {selectedConsultation && (
          <EventDialog
            consultation={selectedConsultation}
            onClose={() => setSelected(null)}
            onReschedule={(iso) => {
              rescheduleConsultation(selectedConsultation.id, iso);
              setSelected(null);
            }}
            onCancel={() => {
              updateConsultationStatus(selectedConsultation.id, "cancelled");
              setSelected(null);
            }}
          />
        )}

        {modalOpen && (
          <NewConsultationModal
            draft={draft}
            setDraft={setDraft}
            onClose={() => setModalOpen(false)}
            onCreate={(input) => {
              createConsultation(input as Parameters<typeof createConsultation>[0]);
              setModalOpen(false);
            }}
          />
        )}
      </div>
    </DashboardShell>
  );
}

function MonthView({
  gridStart,
  eventsFor,
  onOpenDay,
  onOpenEvent,
}: {
  gridStart: Date;
  eventsFor: (d: Date) => import("@/lib/types").Consultation[];
  onOpenDay: (day: number) => void;
  onOpenEvent: (id: string) => void;
}) {
  const cells: Date[] = [];
  for (let i = 0; i < 42; i++) {
    const d = new Date(gridStart);
    d.setDate(d.getDate() + i);
    cells.push(d);
  }
  // Month being displayed (gridStart is the Sunday on/before the 1st; +7 days
  // always lands inside the displayed month).
  const displayMonth = new Date(gridStart.getTime() + 7 * 86400000).getMonth();
  return (
    <div>
      <div className="grid grid-cols-7 border-b border-border">
        {DAYS.map((d) => (
          <div key={d} className="px-3 py-2 text-[11px] font-medium uppercase tracking-wide text-slate-light">
            {d}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7">
        {cells.map((d, i) => {
          const evs = eventsFor(d);
          const inMonth = d.getMonth() === displayMonth;
          return (
            <button
              key={i}
              onClick={() => onOpenDay(d.getDate())}
              className={cn(
                "min-h-[86px] border-r border-b border-border p-1.5 text-left align-top transition-colors hover:bg-ivory/50",
                !inMonth && "bg-ivory/20",
              )}
            >
              <span
                className={cn(
                  "inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-medium",
                  inMonth ? "text-navy" : "text-slate-light",
                )}
              >
                {d.getDate()}
              </span>
              {evs.slice(0, 3).map((e) => (
                <button
                  key={e.id}
                  onClick={(x) => {
                    x.stopPropagation();
                    onOpenEvent(e.id);
                  }}
                  className="mt-1 block w-full truncate rounded bg-gold/20 px-1 py-0.5 text-[10px] font-medium text-[#8a6d2f] hover:bg-gold/30"
                >
                  {e.clientName}
                </button>
              ))}
              {evs.length > 3 && (
                <div className="mt-0.5 px-1 text-[10px] text-slate-light">+{evs.length - 3} more</div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function WeekView({
  cursor,
  eventsFor,
  onOpenEvent,
}: {
  cursor: Date;
  eventsFor: (d: Date) => import("@/lib/types").Consultation[];
  onOpenEvent: (id: string) => void;
}) {
  const days: Date[] = [];
  const start = new Date(cursor);
  start.setDate(start.getDate() - start.getDay());
  for (let i = 0; i < 7; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    days.push(d);
  }
  return (
    <div className="overflow-x-auto">
      <div className="grid min-w-[760px] grid-cols-7">
        {days.map((d) => {
          const evs = eventsFor(d);
          return (
            <div key={d.toISOString()} className="min-h-[320px] border-r border-border last:border-r-0">
              <div className="border-b border-border px-3 py-2 text-center">
                <p className="text-[11px] uppercase tracking-wide text-slate-light">{DAYS[d.getDay()]}</p>
                <p className="font-display text-base font-semibold text-navy">{d.getDate()}</p>
              </div>
              <div className="space-y-1.5 p-1.5">
                {evs.length === 0 && <p className="px-1 py-4 text-[11px] text-slate-light/60">No bookings</p>}
                {evs.map((e) => (
                  <button
                    key={e.id}
                    onClick={() => onOpenEvent(e.id)}
                    className="block w-full rounded-md border border-border bg-ivory/50 p-1.5 text-left transition-colors hover:border-gold/40 hover:bg-gold/5"
                  >
                    <p className="text-[10px] font-medium text-slate-light">
                      {formatTime(e.scheduledAt)}
                    </p>
                    <p className="mt-0.5 truncate text-xs font-medium text-navy">{e.clientName}</p>
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function DayView({
  cursor,
  eventsFor,
  onOpenEvent,
}: {
  cursor: Date;
  eventsFor: (d: Date) => import("@/lib/types").Consultation[];
  onOpenEvent: (id: string) => void;
}) {
  const evs = eventsFor(cursor);
  return (
    <div className="p-5">
      <h2 className="font-display text-lg font-semibold text-navy">
        {formatDate(cursor.toISOString())}
      </h2>
      <div className="mt-4 space-y-3">
        {evs.length === 0 && (
          <p className="rounded-lg border border-dashed border-border py-10 text-center text-sm text-slate-light">
            No consultations scheduled for this day.
          </p>
        )}
        {evs.map((e) => {
          const attorney = staffProfiles.find((s) => s.id === e.attorneyId);
          return (
            <button
              key={e.id}
              onClick={() => onOpenEvent(e.id)}
              className="flex w-full items-center gap-4 rounded-lg border border-border bg-ivory/40 p-3 text-left transition-colors hover:border-gold/40 hover:bg-gold/5"
            >
              <span className="w-24 shrink-0 font-mono text-xs text-slate-light">
                {formatTime(e.scheduledAt)}
              </span>
              <Avatar name={e.clientName} color="#1b3a63" size={36} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-navy">{e.clientName}</p>
                <p className="truncate text-xs text-slate-light">
                  {practiceAreaLabels[e.practiceArea as "divorce-separation"] ?? e.practiceArea} · {attorney?.name}
                </p>
              </div>
              <Clock3 className="h-4 w-4 shrink-0 text-slate-light" />
            </button>
          );
        })}
      </div>
    </div>
  );
}

function EventDialog({
  consultation,
  onClose,
  onReschedule,
  onCancel,
}: {
  consultation: import("@/lib/types").Consultation;
  onClose: () => void;
  onReschedule: (iso: string) => void;
  onCancel: () => void;
}) {
  const [date, setDate] = React.useState(consultation.scheduledAt.slice(0, 10));
  const [time, setTime] = React.useState(
    new Date(consultation.scheduledAt).toTimeString().slice(0, 5),
  );
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-navy/45" onClick={onClose} />
      <div className="relative z-10 w-full max-w-sm rounded-xl border border-border bg-card p-5 shadow-2xl">
        <h3 className="font-display text-lg font-semibold text-navy">Reschedule consultation</h3>
        <div className="mt-4 space-y-3">
          <Field label="Date">
            <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </Field>
          <Field label="Time">
            <Input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
          </Field>
        </div>
        <div className="mt-5 flex justify-end gap-2">
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button
            onClick={() => {
              if (date && time) onReschedule(new Date(`${date}T${time}:00`).toISOString());
            }}
          >
            Save
          </Button>
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
          <span className="text-xs text-danger">Rescheduling will cancel existing notifications.</span>
          <Button variant="danger" size="sm" onClick={onCancel}>
            Cancel consultation
          </Button>
        </div>
      </div>
    </div>
  );
}

function NewConsultationModal({
  draft,
  setDraft,
  onClose,
  onCreate,
}: {
  draft: {
    clientName: string;
    clientEmail: string;
    practiceArea: string;
    date: string;
    time: string;
    location: string;
    durationMinutes: number;
    attorneyId: string;
  };
  setDraft: React.Dispatch<React.SetStateAction<typeof draft>>;
  onClose: () => void;
  onCreate: (input: import("@/lib/store/store-provider").NewConsultationInput) => void;
}) {
  const set = (k: keyof typeof draft) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setDraft((d) => ({ ...d, [k]: e.target.value }));
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-navy/45" onClick={onClose} />
      <div className="relative z-10 w-full max-w-md rounded-xl border border-border bg-card p-5 shadow-2xl">
        <h3 className="font-display text-lg font-semibold text-navy">New consultation</h3>
        <div className="mt-4 space-y-3">
          <Field label="Client name">
            <Input value={draft.clientName} onChange={set("clientName")} placeholder="Client name" />
          </Field>
          <Field label="Client email">
            <Input type="email" value={draft.clientEmail} onChange={set("clientEmail")} placeholder="client@example.com" />
          </Field>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Practice area">
              <Select value={draft.practiceArea} onChange={set("practiceArea")}>
                {Object.entries(practiceAreaLabels).map(([k, v]) => (
                  <option key={k} value={k}>{v}</option>
                ))}
              </Select>
            </Field>
            <Field label="Attorney">
              <Select value={draft.attorneyId} onChange={set("attorneyId")}>
                {staffProfiles.filter((s) => s.role === "attorney" || s.role === "owner").map((s) => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </Select>
            </Field>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <Field label="Date">
              <Input type="date" value={draft.date} onChange={set("date")} />
            </Field>
            <Field label="Time">
              <Input type="time" value={draft.time} onChange={set("time")} />
            </Field>
            <Field label="Location">
              <Select value={draft.location} onChange={set("location")}>
                <option>Video Call</option>
                <option>Phone Call</option>
                <option>In Person</option>
              </Select>
            </Field>
          </div>
        </div>
        <div className="mt-5 flex justify-end gap-2">
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button
            disabled={!draft.clientName || !draft.clientEmail || !draft.date || !draft.time}
            onClick={() =>
              onCreate({
                clientName: draft.clientName,
                clientEmail: draft.clientEmail,
                practiceArea: draft.practiceArea as "divorce-separation",
                attorneyId: draft.attorneyId,
                scheduledAt: new Date(`${draft.date}T${draft.time}:00`).toISOString(),
                durationMinutes: draft.durationMinutes,
                location: draft.location,
              })
            }
          >
            Create
          </Button>
        </div>
      </div>
    </div>
  );
}