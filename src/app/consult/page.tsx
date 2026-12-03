"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  CalendarDays,
  Clock3,
  CheckCircle2,
  Video,
  Phone,
  MapPin,
  ShieldCheck,
  ArrowRight,
  Star,
} from "lucide-react";
import { useStore } from "@/lib/store/store-provider";
import { bookPublicConsultation } from "@/app/actions";
import { SiteShell } from "@/components/site/site-shell";
import { Input, Textarea, Field } from "@/components/ui/input";
import { staffProfiles, practiceAreas } from "@/lib/data/seed";
import { attorneyPortraits, editorialImages } from "@/lib/data/site";
import { useNow } from "@/lib/use-now";
import { cn } from "@/lib/utils";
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
  return Array.from(new Set(slots));
}

const timeSlots = [
  { value: "09:00", label: "9:00 AM" },
  { value: "10:00", label: "10:00 AM" },
  { value: "11:00", label: "11:00 AM" },
  { value: "13:00", label: "1:00 PM" },
  { value: "14:00", label: "2:00 PM" },
  { value: "15:00", label: "3:00 PM" },
];

const locations = [
  { value: "Video Call", label: "Video Call", icon: Video },
  { value: "Phone Call", label: "Phone Call", icon: Phone },
  { value: "In Person — San Francisco", label: "San Francisco Office", icon: MapPin },
];

export default function ConsultPage() {
  const { createConsultation, consultations } = useStore();
  const [step, setStep] = React.useState<"form" | "review" | "done">("form");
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
  const set =
    (k: string) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  const attorneys = React.useMemo(
    () => staffProfiles.filter((s) => s.role === "attorney" || s.role === "owner"),
    [],
  );

  const selectedAttorney = React.useMemo(
    () => attorneys.find((a) => a.id === form.attorneyId) ?? attorneys[0],
    [attorneys, form.attorneyId],
  );

  const chosenConsultations = React.useMemo(() => {
    if (!form.date) return [];
    return (
      consultations?.filter(
        (c) =>
          new Date(c.scheduledAt).getDate() === new Date(form.date).getDate() &&
          new Date(c.scheduledAt).getMonth() === new Date(form.date).getMonth() &&
          new Date(c.scheduledAt).getFullYear() === new Date(form.date).getFullYear(),
      ) ?? []
    );
  }, [form.date, consultations]);

  const minDate = now ? toDate(new Date(now + 86400000)) : "";

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email.";
    if (
      !/^\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}$/.test(form.phone.replace(/[^\d]/g, "")) &&
      form.phone.replace(/\D/g, "").length !== 10
    )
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

  const handleReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStep("review");
  };

  const onConfirmBooking = async () => {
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
      {/* Editorial Top Header */}
      <section className="border-b border-border bg-ivory py-8 lg:py-10">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="eyebrow-pill">Private Booking · 45 Minutes</span>
              <h1 className="mt-3 font-display text-4xl font-normal leading-[1.02] text-navy sm:text-5xl">
                Reserve your{" "}
                <span className="font-display-italic text-gold">confidential</span>{" "}
                consultation.
              </h1>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-slate sm:text-sm">
              Select your matter, preferred counsel, and time below. This is a
              demonstration booking experience — no real calendar invitation is
              dispatched.
            </p>
          </div>
        </div>
      </section>

      <section className="py-8 lg:py-10">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          {step === "done" ? (
            <div className="mx-auto max-w-2xl rounded-[2rem] border border-border bg-card p-8 text-center shadow-[0_20px_50px_rgba(14,28,43,0.06)] sm:p-12">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success/10 text-success">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <span className="mt-5 inline-block text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
                Request Confirmed
              </span>
              <h2 className="mt-2 font-display text-4xl font-normal text-navy">
                Your session is{" "}
                <span className="font-display-italic">reserved.</span>
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate">
                Our intake team will confirm your private consultation with{" "}
                <span className="font-semibold text-navy">
                  {attorneyName || "our team"}
                </span>{" "}
                shortly.
              </p>

              {consultationId && (
                <p className="mt-3 inline-block rounded-full border border-border bg-ivory px-3.5 py-1 font-mono text-xs tracking-wider text-slate">
                  REF · {consultationId.slice(0, 8).toUpperCase()}
                </p>
              )}
              {submitError && (
                <p className="mt-3 text-xs text-warning">{submitError}</p>
              )}

              <div className="mt-7 flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-ivory/60 p-5 sm:flex-row sm:gap-6">
                <div className="flex items-center gap-2 text-sm font-medium text-navy">
                  <CalendarDays className="h-4 w-4 text-gold" />
                  {selectedDateObj?.toLocaleDateString("en-US", {
                    weekday: "long",
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </div>
                <div className="flex items-center gap-2 text-sm font-medium text-navy">
                  <Clock3 className="h-4 w-4 text-gold" />
                  {selectedDateObj?.toLocaleTimeString("en-US", {
                    hour: "numeric",
                    minute: "2-digit",
                  })}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link
                  href="/portal"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-navy px-6 text-sm font-semibold text-ivory transition-colors hover:bg-navy-800"
                >
                  Open Client Portal
                  <ArrowRight className="h-4 w-4 text-gold" />
                </Link>
                <button
                  type="button"
                  onClick={() => setStep("form")}
                  className="inline-flex h-11 items-center rounded-full border border-border bg-white px-6 text-sm font-semibold text-navy transition-colors hover:border-gold"
                >
                  Book Another Session
                </button>
              </div>
            </div>
          ) : step === "review" ? (
            <div className="mx-auto max-w-2xl rounded-[2rem] border border-border bg-card p-8 shadow-[0_20px_50px_rgba(14,28,43,0.06)] sm:p-10">
              <span className="eyebrow-pill">Step 2 · Confirm Details</span>
              <h2 className="mt-4 font-display text-3xl font-normal text-navy sm:text-4xl">
                Review &amp; confirm your{" "}
                <span className="font-display-italic text-gold">information.</span>
              </h2>
              <p className="mt-2 text-sm text-slate">
                Please verify your details below. Once confirmed, your
                consultation request is immediately queued for your session.
              </p>

              <div className="mt-6 divide-y divide-border rounded-2xl border border-border bg-ivory/50 px-5 text-sm">
                <div className="flex justify-between py-3.5">
                  <span className="text-slate-light">Client Name</span>
                  <span className="font-semibold text-navy">{form.name}</span>
                </div>
                <div className="flex justify-between py-3.5">
                  <span className="text-slate-light">Email &amp; Phone</span>
                  <span className="font-medium text-navy">{form.email} · {form.phone}</span>
                </div>
                <div className="flex justify-between py-3.5">
                  <span className="text-slate-light">Legal Matter</span>
                  <span className="font-medium text-navy">
                    {practiceAreas.find((p) => p.slug === form.practiceArea)?.name}
                  </span>
                </div>
                <div className="flex justify-between py-3.5">
                  <span className="text-slate-light">Counsel</span>
                  <span className="font-medium text-navy">{selectedAttorney?.name}</span>
                </div>
                <div className="flex justify-between py-3.5">
                  <span className="text-slate-light">Format &amp; Schedule</span>
                  <span className="font-medium text-navy">
                    {form.location} · {selectedDateObj?.toLocaleDateString("en-US", { month: "short", day: "numeric" })} at{" "}
                    {selectedDateObj?.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}
                  </span>
                </div>
              </div>

              <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
                <button
                  type="button"
                  onClick={() => setStep("form")}
                  className="inline-flex h-12 items-center justify-center rounded-full border border-border bg-white px-6 text-sm font-semibold text-navy transition-colors hover:border-gold"
                >
                  Edit Details
                </button>
                <button
                  type="button"
                  disabled={submitting}
                  onClick={onConfirmBooking}
                  className="group inline-flex h-12 items-center justify-center gap-3 rounded-full bg-navy pl-6 pr-2 text-sm font-semibold text-ivory shadow-md transition-all hover:bg-navy-800 disabled:opacity-50"
                >
                  <span>
                    {submitting ? "Confirming Consultation…" : "Confirm & Have Consultation"}
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold text-navy">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </button>
              </div>
            </div>
          ) : (
            <div className="grid items-start gap-8 lg:grid-cols-12">
              {/* Left Column: Sanctuary Visual + Selected Attorney */}
              <aside className="space-y-6 lg:sticky lg:top-28 lg:col-span-5">
                <div className="relative h-72 overflow-hidden rounded-[1.75rem] bg-navy shadow-md">
                  <Image
                    src={editorialImages.consultation}
                    alt="Sterling & Associates consultation suite"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/30 to-transparent" />
                  <div className="relative z-10 flex h-full flex-col justify-between p-6 text-ivory">
                    <span className="w-fit rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] backdrop-blur-md">
                      Sanctuary Experience
                    </span>
                    <div>
                      <p className="font-display text-2xl font-normal">
                        Unrushed, private{" "}
                        <span className="font-display-italic text-gold">
                          legal clarity.
                        </span>
                      </p>
                      <div className="mt-3 flex flex-wrap gap-3 text-xs text-ivory/80">
                        <span className="flex items-center gap-1.5">
                          <Clock3 className="h-3.5 w-3.5 text-gold" /> 45 Min
                        </span>
                        <span className="flex items-center gap-1.5">
                          <ShieldCheck className="h-3.5 w-3.5 text-gold" />{" "}
                          Strictly Confidential
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  {selectedAttorney && (
                    <motion.div
                      key={selectedAttorney.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="rounded-[1.75rem] border border-border bg-card p-6 shadow-xs"
                    >
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                        Selected Counsel
                      </p>
                      <div className="mt-4 flex items-center gap-4">
                        {attorneyPortraits[selectedAttorney.id] ? (
                          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-ivory-dim">
                            <Image
                              src={attorneyPortraits[selectedAttorney.id]}
                              alt={selectedAttorney.name}
                              fill
                              className="object-cover object-top"
                            />
                          </div>
                        ) : (
                          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-navy font-display text-xl text-gold">
                            {selectedAttorney.name[0]}
                          </div>
                        )}
                        <div>
                          <h3 className="font-display text-2xl font-medium text-navy">
                            {selectedAttorney.name}
                          </h3>
                          <p className="text-xs font-medium text-slate-light">
                            {selectedAttorney.title}
                          </p>
                          {selectedAttorney.barNumber && (
                            <p className="mt-1 flex items-center gap-1 text-[11px] text-slate">
                              <Star className="h-3 w-3 fill-gold text-gold" />
                              Bar No. {selectedAttorney.barNumber}
                            </p>
                          )}
                        </div>
                      </div>
                      <p className="mt-4 text-sm leading-relaxed text-slate">
                        {selectedAttorney.bio}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </aside>

              {/* Right Column: Interactive Booking Form */}
              <form
                onSubmit={handleReview}
                className="space-y-8 rounded-[2rem] border border-border bg-card p-6 shadow-[0_12px_40px_rgba(14,28,43,0.04)] sm:p-9 lg:col-span-7"
              >
                {/* 01 Practice Area */}
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                      01 · Legal Matter
                    </span>
                    <span className="text-xs text-slate-light">
                      Select one
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {practiceAreas.map((pa) => {
                      const active = form.practiceArea === pa.slug;
                      return (
                        <button
                          key={pa.slug}
                          type="button"
                          onClick={() =>
                            setForm((f) => ({ ...f, practiceArea: pa.slug }))
                          }
                          className={cn(
                            "rounded-full border px-4 py-2 text-xs font-medium transition-all",
                            active
                              ? "border-navy bg-navy text-ivory shadow-xs"
                              : "border-border bg-ivory/60 text-slate hover:border-gold/60 hover:text-navy",
                          )}
                        >
                          {pa.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 02 Select Attorney */}
                <div className="border-t border-border pt-6">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                    02 · Preferred Attorney
                  </span>
                  <div className="mt-3 grid gap-3 sm:grid-cols-3">
                    {attorneys.map((att) => {
                      const active = form.attorneyId === att.id;
                      const portrait = attorneyPortraits[att.id];
                      return (
                        <button
                          key={att.id}
                          type="button"
                          onClick={() =>
                            setForm((f) => ({ ...f, attorneyId: att.id }))
                          }
                          className={cn(
                            "flex items-center gap-3 rounded-2xl border p-3 text-left transition-all",
                            active
                              ? "border-navy bg-navy text-ivory shadow-sm"
                              : "border-border bg-ivory/40 text-navy hover:border-gold/60",
                          )}
                        >
                          {portrait ? (
                            <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full">
                              <Image
                                src={portrait}
                                alt={att.name}
                                fill
                                className="object-cover object-top"
                              />
                            </div>
                          ) : (
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold/20 text-xs font-semibold text-gold">
                              {att.name[0]}
                            </span>
                          )}
                          <div className="min-w-0">
                            <p className="truncate text-xs font-semibold">
                              {att.name}
                            </p>
                            <p
                              className={cn(
                                "truncate text-[11px]",
                                active ? "text-ivory/70" : "text-slate-light",
                              )}
                            >
                              {att.title}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 03 Format, Date & Time */}
                <div className="space-y-5 border-t border-border pt-6">
                  <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                    03 · Format, Date &amp; Time
                  </span>

                  <div className="grid gap-2.5 sm:grid-cols-3">
                    {locations.map((loc) => {
                      const active = form.location === loc.value;
                      const Icon = loc.icon;
                      return (
                        <button
                          key={loc.value}
                          type="button"
                          onClick={() =>
                            setForm((f) => ({ ...f, location: loc.value }))
                          }
                          className={cn(
                            "flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-medium transition-all",
                            active
                              ? "border-navy bg-navy text-ivory"
                              : "border-border bg-white text-slate hover:border-gold/60 hover:text-navy",
                          )}
                        >
                          <Icon className="h-3.5 w-3.5" />
                          {loc.label}
                        </button>
                      );
                    })}
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field
                      label="Preferred date"
                      htmlFor="date"
                      required
                      error={errors.date}
                    >
                      <input
                        id="date"
                        type="date"
                        min={minDate}
                        value={form.date}
                        onChange={set("date")}
                        className="h-11 w-full rounded-xl border border-border bg-white px-3.5 text-sm text-navy focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/25"
                      />
                    </Field>

                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-navy">
                        Preferred time
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {timeSlots.map((slot) => {
                          const active = form.time === slot.value;
                          return (
                            <button
                              key={slot.value}
                              type="button"
                              onClick={() =>
                                setForm((f) => ({ ...f, time: slot.value }))
                              }
                              className={cn(
                                "rounded-xl border py-2 text-xs font-medium transition-all",
                                active
                                  ? "border-navy bg-navy text-ivory"
                                  : "border-border bg-white text-slate hover:border-gold/60 hover:text-navy",
                              )}
                            >
                              {slot.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {form.date && chosenConsultations.length > 0 && (
                    <p className="flex items-center gap-2 rounded-xl bg-warning/10 px-3.5 py-2.5 text-xs text-warning">
                      <CalendarDays className="h-4 w-4 shrink-0" />
                      Some slots on this date may be limited. Our team will
                      confirm availability.
                    </p>
                  )}
                </div>

                {/* 04 Your Details */}
                <div className="space-y-4 border-t border-border pt-6">
                  <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                    04 · Your Contact Details
                  </span>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field
                      label="Full name"
                      htmlFor="name"
                      required
                      error={errors.name}
                    >
                      <Input
                        id="name"
                        value={form.name}
                        onChange={set("name")}
                        placeholder="Jordan Whitfield"
                      />
                    </Field>
                    <Field
                      label="Email"
                      htmlFor="email"
                      required
                      error={errors.email}
                    >
                      <Input
                        id="email"
                        type="email"
                        value={form.email}
                        onChange={set("email")}
                        placeholder="you@example.com"
                      />
                    </Field>
                  </div>

                  <Field
                    label="Phone number"
                    htmlFor="phone"
                    required
                    error={errors.phone}
                  >
                    <Input
                      id="phone"
                      value={form.phone}
                      onChange={set("phone")}
                      placeholder="(415) 555-0123"
                    />
                  </Field>

                  <Field label="Brief context (optional)">
                    <Textarea
                      value={form.notes}
                      onChange={set("notes")}
                      placeholder="Anything helpful for your attorney to know before your session?"
                    />
                  </Field>
                </div>

                <div className="flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <p className="flex items-center gap-2 text-xs text-slate-light">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-gold" />
                    Protected &amp; confidential · 45-minute session
                  </p>
                  <button
                    type="submit"
                    className="group inline-flex h-12 items-center justify-center gap-3 rounded-full bg-navy pl-6 pr-2 text-sm font-semibold text-ivory shadow-md transition-all hover:bg-navy-800"
                  >
                    <span>Review &amp; Confirm Details</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold text-navy transition-transform group-hover:scale-105">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </section>
    </SiteShell>
  );
}
