"use client";

import * as React from "react";
import Link from "next/link";
import {
  CalendarDays,
  Clock3,
  CheckCircle2,
} from "lucide-react";
import { useStore } from "@/lib/store/store-provider";
import { bookPublicConsultation } from "@/app/actions";
import { SiteShell } from "@/components/site/site-shell";
import { Button } from "@/components/ui/button";
import { Input, Textarea, Field, Select } from "@/components/ui/input";
import { staffProfiles, practiceAreas } from "@/lib/data/seed";
import { useNow } from "@/lib/use-now";
import type { PracticeAreaSlug } from "@/lib/types";

const toDate = (d: Date) => d.toISOString().slice(0, 10);

function buildSlots(start: Date): string[] {
  const slots: string[] = [];
  for (let dayOffset = 1; dayOffset <= 14; dayOffset++) {
    const d = new Date(start);
    d.setDate(d.getDate() + dayOffset);
    const dow = d.getDay();
    if (dow === 0 || dow === 6) continue;
    const startHour = 9;
    const endHour = dow === 5 ? 15 : 17;
    let t = new Date(d);
    t.setHours(startHour, 0, 0, 0);
    while (t.getHours() < endHour) {
      const slot = new Date(t);
      if (slot.getHours() < endHour) {
        slots.push(toDate(slot));
      }
      t = new Date(t.getTime() + 60 * 60 * 1000);
    }
  }
  // Deduplicate by date
  return Array.from(new Set(slots));
}

export default function ConsultPage() {
  const { createConsultation, consultations } = useStore();
  const [step, setStep] = React.useState<"form" | "done">("form");
  const [consultationId, setConsultationId] = React.useState<string | null>(null);
  const [attorneyName, setAttorneyName] = React.useState<string>("");
  const [form, setForm] = React.useState({
    name: "",
    email: "",
    phone: "",
    practiceArea: "divorce-separation" as string,
    attorneyId: "stf_victoria",
    date: "",
    time: "09:00",
    location: "Video Call",
    notes: "",
  });
  const [errors, setErrors] = React.useState<Record<string, string>>({});

  const now = useNow();
  const dates = React.useMemo(
    () => (now ? buildSlots(new Date(now)) : []),
    [now],
  );
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  // Check whether the chosen date is already fully booked
  const chosenConsultations = React.useMemo(() => {
    if (!form.date) return [];
    return consultations?.filter((c) => new Date(c.scheduledAt).getDate() === new Date(form.date).getDate() &&
      new Date(c.scheduledAt).getMonth() === new Date(form.date).getMonth() &&
      new Date(c.scheduledAt).getFullYear() === new Date(form.date).getFullYear()) ?? [];
  }, [form.date, consultations]);

  // Minimum selectable date (tomorrow), derived from the client clock.
  const minDate = now ? toDate(new Date(now + 86400000)) : "";

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email.";
    if (!/^\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}$/.test(form.phone.replace(/[^\d]/g, "")) && form.phone.replace(/\D/g, "").length !== 10)
      e.phone = "Enter a valid phone number.";
    if (!form.date) {
      e.date = "Select a preferred date.";
    } else if (!dates.includes(form.date)) {
      e.date = "Choose an available business day.";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const [submitting, setSubmitting] = React.useState(false);
  const [submitError, setSubmitError] = React.useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setSubmitError(null);
    const attorney = staffProfiles.find((s) => s.id === form.attorneyId);
    setAttorneyName(attorney?.name ?? "our team");
    const datetime = new Date(`${form.date}T${form.time}:00`).toISOString();
    const payload = {
      clientName: form.name,
      clientEmail: form.email,
      practiceArea: form.practiceArea as PracticeAreaSlug,
      attorneyId: form.attorneyId,
      attorneyEmail: attorney?.email,
      scheduledAt: datetime,
      location: form.location,
      notes: form.notes,
      durationMinutes: 45,
    };
    const res = await bookPublicConsultation(payload);
    if (res.ok && res.id) {
      setConsultationId(res.id);
    } else {
      // fallback: local demo record so flow still completes in non-production/demo
      const con = createConsultation(payload);
      setConsultationId(con.id);
      if (!res.ok) setSubmitError("Saved locally. Live booking will sync when the server is reachable.");
    }
    setSubmitting(false);
    setStep("done");
  };

  const selectedDateObj = form.date ? new Date(`${form.date}T${form.time}:00`) : null;

  return (
    <SiteShell>
      <section className="border-b border-border bg-ivory py-14">
        <div className="container-lf max-w-3xl">
          <span className="eyebrow">Book a Consultation</span>
          <h1 className="mt-3 text-4xl font-semibold text-navy sm:text-5xl">
            Schedule your confidential consultation
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-slate">
            Choose a time that works for you. Our team will confirm and prepare.
            This is a demonstration form — no real appointment is created.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="container-lf max-w-3xl">
          {step === "done" ? (
            <div className="rounded-2xl border border-success/30 bg-success/5 p-10 text-center">
              <CheckCircle2 className="mx-auto h-14 w-14 text-success" />
              <h2 className="mt-4 font-display text-3xl font-semibold text-navy">
                Consultation requested
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-slate">
                Your request has been recorded. Our intake team will confirm
                your consultation with {attorneyName || "our team"} shortly. This is a demo — no calendar
                invitation or notification is sent.
              </p>
              {consultationId && (
                <p className="mt-1 font-mono text-xs tracking-wide text-slate-light">
                  Reference {consultationId.slice(0, 8).toUpperCase()}
                </p>
              )}
              {submitError && <p className="mt-3 text-xs text-amber-700">{submitError}</p>}
              <div className="mt-6 inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-3 text-sm text-navy">
                <CalendarDays className="h-4 w-4 text-gold" />
                {selectedDateObj?.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })}
                {" · "}
                {selectedDateObj?.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}
              </div>
              <div className="mt-8 flex justify-center gap-3">
                <Link
                  href="/consult"
                  className="inline-flex h-10 items-center rounded-md bg-navy px-5 text-sm font-semibold text-ivory"
                >
                  Book another
                </Link>
                <Link
                  href="/practice-areas"
                  className="inline-flex h-10 items-center rounded-md border border-border px-5 text-sm font-semibold text-navy hover:bg-ivory"
                >
                  Practice areas
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-6 rounded-2xl border border-border bg-card p-7 lg:p-9">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Full name" htmlFor="name" required error={errors.name}>
                  <Input id="name" value={form.name} onChange={set("name")} placeholder="Jordan Whitfield" />
                </Field>
                <Field label="Email" htmlFor="email" required error={errors.email}>
                  <Input id="email" type="email" value={form.email} onChange={set("email")} placeholder="you@example.com" />
                </Field>
                <Field label="Phone" htmlFor="phone" required error={errors.phone}>
                  <Input id="phone" value={form.phone} onChange={set("phone")} placeholder="(415) 555-0123" />
                </Field>
                <Field label="Location">
                  <Select value={form.location} onChange={set("location")}>
                    <option>Video Call</option>
                    <option>Phone Call</option>
                    <option>In Person — San Francisco</option>
                  </Select>
                </Field>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Practice area">
                  <Select value={form.practiceArea} onChange={set("practiceArea")}>
                    {practiceAreas.map((pa) => (
                      <option key={pa.slug} value={pa.slug}>
                        {pa.name}
                      </option>
                    ))}
                  </Select>
                </Field>
                <Field label="Attorney">
                  <Select value={form.attorneyId} onChange={set("attorneyId")}>
                    {staffProfiles.filter((s) => s.role === "attorney" || s.role === "owner").map((s) => (
                      <option key={s.id} value={s.id}>{s.name} — {s.title}</option>
                    ))}
                  </Select>
                </Field>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Preferred date" htmlFor="date" required error={errors.date}>
                  <input
                    id="date"
                    type="date"
                    min={minDate}
                    value={form.date}
                    onChange={set("date")}
                    className="h-10 w-full rounded-md border border-border bg-white px-3 text-sm text-navy"
                  />
                </Field>
                <Field label="Preferred time">
                  <Select value={form.time} onChange={set("time")}>
                    <option value="09:00">9:00 AM</option>
                    <option value="10:00">10:00 AM</option>
                    <option value="11:00">11:00 AM</option>
                    <option value="13:00">1:00 PM</option>
                    <option value="14:00">2:00 PM</option>
                    <option value="15:00">3:00 PM</option>
                  </Select>
                </Field>
              </div>

              {form.date && chosenConsultations.length > 0 && (
                <p className="flex items-center gap-2 rounded-lg bg-warning/10 px-3 py-2 text-xs text-warning">
                  <CalendarDays className="h-4 w-4" />
                  Some slots on this date may be limited. Our team will confirm availability.
                </p>
              )}

              <Field label="Notes (optional)">
                <Textarea value={form.notes} onChange={set("notes")} placeholder="Anything we should know before your consultation?" />
              </Field>

              <div className="flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="flex items-start gap-2 text-xs text-slate-light">
                  <Clock3 className="mt-0.5 h-4 w-4 shrink-0" />
                  Consultation typically lasts about 45 minutes.
                </p>
                <Button type="submit" size="lg" disabled={submitting}>
                  {submitting ? "Submitting…" : "Confirm Consultation Request"}
                </Button>
              </div>
            </form>
          )}
        </div>
      </section>
    </SiteShell>
  );
}