"use client";

import Link from "next/link";
import {
  CalendarDays,
  FileText,
  MessagesSquare,
  ArrowRight,
  Clock3,
  MapPin,
  UserRound,
  ShieldCheck,
  Inbox,
} from "lucide-react";
import { useStore } from "@/lib/store/store-provider";
import { staffProfiles } from "@/lib/data/seed";
import { cn, formatDate, formatTime, formatBytes, inquiryStatusMeta, practiceAreaLabels } from "@/lib/utils";

export default function PortalOverview() {
  const { session, consultations, documents, inquiries, clients } = useStore();
  const clientId = session?.clientId ?? "";
  const firstName = (session?.name ?? "there").split(" ")[0];
  const me = clients.find((c) => c.id === clientId);

  const myConsults = consultations
    .filter((c) => c.clientId === clientId)
    .sort((a, b) => new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime());
  const upcoming = myConsults.find((c) => c.status === "scheduled");
  const myDocs = documents.filter((d) => d.clientId === clientId);
  const myInquiries = inquiries.filter(
    (i) =>
      i.clientId === clientId ||
      (me ? i.email.toLowerCase() === me.email.toLowerCase() : false),
  );

  const attorney = upcoming
    ? staffProfiles.find((s) => s.id === upcoming.attorneyId)
    : undefined;

  const stats = [
    { label: "Upcoming consultations", value: myConsults.filter((c) => c.status === "scheduled").length, icon: CalendarDays },
    { label: "Documents on file", value: myDocs.length, icon: FileText },
    { label: "Active matters", value: myInquiries.length, icon: Inbox },
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-border bg-navy p-6 text-ivory lg:p-8">
        <p className="text-[11px] uppercase tracking-[0.2em] text-gold">Client Portal</p>
        <h1 className="mt-1 font-display text-2xl font-semibold lg:text-3xl">Welcome back, {firstName}</h1>
        <p className="mt-2 max-w-xl text-sm text-ivory/70">
          This is your private space to view consultations, upload documents, and message your legal
          team. Everyone here sees only their own information.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center justify-between">
              <p className="text-xs uppercase tracking-wide text-slate-light">{s.label}</p>
              <s.icon className="h-4 w-4 text-gold" />
            </div>
            <p className="mt-2 font-display text-3xl font-semibold text-navy">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-xl border border-border bg-card p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-navy">Next consultation</h2>
            <CalendarDays className="h-4 w-4 text-gold" />
          </div>
          {upcoming ? (
            <div className="mt-4">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex flex-col items-center justify-center rounded-lg bg-navy px-4 py-3 text-ivory">
                  <span className="text-[10px] uppercase tracking-wider text-ivory/60">
                    {new Date(upcoming.scheduledAt).toLocaleString("en-US", { month: "short" })}
                  </span>
                  <span className="font-display text-2xl font-semibold">
                    {new Date(upcoming.scheduledAt).getDate()}
                  </span>
                </div>
                <div className="space-y-1 text-sm">
                  <p className="font-medium text-navy">{practiceAreaLabels[upcoming.practiceArea]}</p>
                  <p className="flex items-center gap-1.5 text-slate">
                    <Clock3 className="h-3.5 w-3.5" /> {formatTime(upcoming.scheduledAt)} · {upcoming.durationMinutes} min
                  </p>
                  <p className="flex items-center gap-1.5 text-slate">
                    <MapPin className="h-3.5 w-3.5" /> {upcoming.location}
                  </p>
                  {attorney && (
                    <p className="flex items-center gap-1.5 text-slate">
                      <UserRound className="h-3.5 w-3.5" /> {attorney.name} · {attorney.title}
                    </p>
                  )}
                </div>
              </div>
              {upcoming.notes && (
                <p className="mt-4 rounded-lg bg-ivory-dim px-3 py-2 text-xs text-slate">{upcoming.notes}</p>
              )}
              <Link
                href="/portal/consultations"
                className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-navy hover:text-gold"
              >
                View all consultations <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : (
            <div className="mt-4 rounded-lg border border-dashed border-border p-8 text-center">
              <p className="text-sm text-slate">No upcoming consultations.</p>
              <Link href="/consult" className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-navy hover:text-gold">
                Request a consultation <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border border-border bg-card p-5">
            <h2 className="font-display text-base font-semibold text-navy">Quick actions</h2>
            <div className="mt-3 space-y-2">
              <Link href="/portal/documents" className="flex items-center justify-between rounded-lg border border-border px-3 py-2.5 text-sm text-slate transition-colors hover:bg-ivory/60 hover:text-navy">
                <span className="flex items-center gap-2"><FileText className="h-4 w-4 text-gold" /> Upload a document</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/portal/messages" className="flex items-center justify-between rounded-lg border border-border px-3 py-2.5 text-sm text-slate transition-colors hover:bg-ivory/60 hover:text-navy">
                <span className="flex items-center gap-2"><MessagesSquare className="h-4 w-4 text-gold" /> Message your team</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/portal/consultations" className="flex items-center justify-between rounded-lg border border-border px-3 py-2.5 text-sm text-slate transition-colors hover:bg-ivory/60 hover:text-navy">
                <span className="flex items-center gap-2"><CalendarDays className="h-4 w-4 text-gold" /> Consultation details</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
          <div className="flex items-start gap-2 rounded-xl border border-border bg-card p-4 text-[11px] leading-snug text-slate">
            <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" />
            <span>Your documents are private to you and your legal team. This is a fictional demo — do not upload real confidential material.</span>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card">
        <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
          <h2 className="font-display text-base font-semibold text-navy">Recent documents</h2>
          <Link href="/portal/documents" className="text-xs font-medium text-navy hover:text-gold">View all</Link>
        </div>
        <div className="divide-y divide-border">
          {myDocs.length === 0 && (
            <p className="px-5 py-10 text-center text-sm text-slate-light">No documents yet.</p>
          )}
          {myDocs.slice(0, 4).map((d) => (
            <div key={d.id} className="flex items-center justify-between gap-3 px-5 py-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-md bg-navy/5 text-navy">
                  <FileText className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-navy">{d.name}</p>
                  <p className="text-[11px] text-slate-light">{formatDate(d.uploadedAt)} · {formatBytes(d.sizeBytes)}</p>
                </div>
              </div>
              <span className="shrink-0 rounded-full border border-border bg-ivory px-2 py-0.5 text-[10px] text-slate">
                {d.category}
              </span>
            </div>
          ))}
        </div>
      </div>

      {myInquiries.length > 0 && (
        <div className="rounded-xl border border-border bg-card p-5">
          <h2 className="font-display text-base font-semibold text-navy">Your matters</h2>
          <div className="mt-3 space-y-2">
            {myInquiries.map((i) => {
              const meta = inquiryStatusMeta[i.status];
              return (
                <div key={i.id} className="flex items-center justify-between gap-3 rounded-lg border border-border px-3 py-2.5">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-navy">{i.reference} · {practiceAreaLabels[i.category]}</p>
                    <p className="truncate text-[11px] text-slate-light">{i.description}</p>
                  </div>
                  <span className={cn("shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-medium", meta.className)}>
                    {meta.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}