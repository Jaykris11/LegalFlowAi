"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowDownRight,
  Inbox,
  CalendarDays,
  Target,
  TrendingUp,
  Sparkles,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { useStore } from "@/lib/store/store-provider";
import { useNow } from "@/lib/use-now";
import { DashboardShell } from "@/components/dashboard/shell";
import { inquiryStatusMeta as sm, inquiryStatusOrder, relativeTime } from "@/lib/utils";
import { monthlyInquiries, practiceAreaDistribution } from "@/lib/data/analytics";

function KpiCard({
  label,
  value,
  delta,
  icon: Icon,
  positive = true,
  hint,
}: {
  label: string;
  value: string;
  delta?: string;
  icon: React.ComponentType<{ className?: string }>;
  positive?: boolean;
  hint?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-2xl border border-border bg-card p-6 shadow-[0_2px_12px_rgba(14,28,43,0.03)] transition-colors hover:border-gold/40"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-light">
            {label}
          </p>
          <p className="mt-2 font-display text-4xl font-medium text-navy">
            {value}
          </p>
        </div>
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ivory text-navy">
          <Icon className="h-4 w-4 text-gold" />
        </span>
      </div>
      <div className="mt-3 flex items-center gap-2">
        {delta && (
          <span
            className={`inline-flex items-center gap-0.5 text-xs font-semibold ${
              positive ? "text-success" : "text-danger"
            }`}
          >
            {positive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
            {delta}
          </span>
        )}
        {hint && <span className="text-[11px] text-slate-light">{hint}</span>}
      </div>
    </motion.div>
  );
}

export default function OverviewPage() {
  const { inquiries, consultations, clients, tasks } = useStore();

  const total = inquiries.length;
  const newCount = inquiries.filter((i) => i.status === "new").length;
  const pendingCons = consultations.filter(
    (c) => c.status === "scheduled",
  ).length;
  const converted = inquiries.filter((i) => i.status === "converted").length;
  const conversionRate = total ? Math.round((converted / total) * 100) : 0;

  const openTasks = tasks.filter((t) => !t.completed).length;

  // Capture a stable clock so render stays pure; relative labels update on the clock interval.
  const now = useNow();

  const recentActivity = React.useMemo(
    () =>
      [...inquiries]
        .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
        .slice(0, 6)
        .map((inq) => ({ ...inq, age: relativeTime(inq.createdAt, now) })),
    [inquiries, now],
  );

  return (
    <DashboardShell>
      <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="eyebrow">Practice Intelligence</span>
          <h1 className="mt-1 font-display text-3xl font-normal text-navy sm:text-4xl">
            Firm <span className="font-display-italic text-gold">Overview</span>
          </h1>
          <p className="mt-1 text-sm text-slate-light">
            A real-time view of your intake pipeline and studio health.
          </p>
        </div>
        <Link
          href="/dashboard/inquiries?status=new"
          className="inline-flex h-10 items-center gap-2 rounded-full bg-navy px-5 text-xs font-semibold uppercase tracking-[0.12em] text-ivory transition-colors hover:bg-navy-800"
        >
          Review new inquiries
          <ArrowUpRight className="h-3.5 w-3.5 text-gold" />
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard label="Total inquiries" value={String(total)} delta="+12%" positive hint="vs. last month" icon={Inbox} />
        <KpiCard label="New today" value={String(newCount)} delta="+3" positive hint="awaiting review" icon={Sparkles} />
        <KpiCard label="Pending consultations" value={String(pendingCons)} delta={`${openTasks} open tasks`} positive={true} icon={CalendarDays} />
        <KpiCard label="Conversion rate" value={`${conversionRate}%`} delta="+" positive={true} hint="new → converted" icon={Target} />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-xl border border-border bg-card p-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-lg font-semibold text-navy">Inquiry trend</h2>
              <p className="text-xs text-slate-light">Monthly intake volume</p>
            </div>
            <TrendingUp className="h-4 w-4 text-gold" />
          </div>
          <div className="mt-5 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyInquiries}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5ded2" />
                <XAxis dataKey="month" stroke="#718096" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#718096" fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
                <Tooltip
                  contentStyle={{ borderRadius: 8, border: "1px solid #e5ded2", fontSize: 12 }}
                />
                <Bar dataKey="inquiries" fill="#0b1f3a" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <h2 className="font-display text-lg font-semibold text-navy">Practice mix</h2>
          <p className="text-xs text-slate-light">Share of active inquiries</p>
          <div className="mt-4 h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={practiceAreaDistribution} dataKey="value" nameKey="name" innerRadius="55%" outerRadius="100%" paddingAngle={2}>
                  {practiceAreaDistribution.map((_, i) => (
                    <Cell key={i} fill={["#0b1f3a", "#c9a96a", "#8a9a8b", "#4a5568", "#3d6a99", "#b8863b"][i % 6]} />
                  ))}
                </Pie>
                <Legend iconSize={8} wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-xl border border-border bg-card">
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <div>
              <h2 className="font-display text-lg font-semibold text-navy">Recent activity</h2>
              <p className="text-xs text-slate-light">Latest inquiries across the firm</p>
            </div>
            <Link href="/dashboard/inquiries" className="text-xs font-medium text-gold hover:underline">
              View all
            </Link>
          </div>
          <div className="divide-y divide-border">
            {recentActivity.map((inq) => {
              const meta = sm[inq.status];
              return (
                <Link
                  key={inq.id}
                  href="/dashboard/inquiries"
                  className="flex items-center justify-between gap-3 px-5 py-3.5 transition-colors hover:bg-ivory/40"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-navy">{inq.name}</p>
                    <p className="text-xs text-slate-light">{inq.reference} · {inq.description.slice(0, 42)}…</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <span className="hidden text-[11px] text-slate-light sm:block">{inq.age}</span>
                    <span className={`rounded-full border px-2 py-0.5 text-[11px] font-medium ${meta.className}`}>
                      {meta.label}
                    </span>
                  </div>
                </Link>
              );
            })}
            {recentActivity.length === 0 && (
              <p className="px-5 py-10 text-center text-sm text-slate-light">No inquiries yet.</p>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border border-border bg-card p-5">
            <h2 className="font-display text-lg font-semibold text-navy">Pipeline</h2>
            <div className="mt-4 space-y-3">
              {inquiryStatusOrder.map((s) => {
                const count = inquiries.filter((i) => i.status === s).length;
                const pct = total ? Math.round((count / total) * 100) : 0;
                return (
                  <div key={s}>
                    <div className="mb-1 flex justify-between text-xs">
                      <span className="text-slate">{sm[s].label}</span>
                      <span className="font-medium text-navy">{count}</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-ivory-dim">
                      <div className="h-full rounded-full bg-gold" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="rounded-xl border border-border bg-card p-5">
            <h2 className="font-display text-lg font-semibold text-navy">Clients</h2>
            <p className="mt-2 font-display text-2xl font-semibold text-navy">{clients.length}</p>
            <p className="text-xs text-slate-light">Active client directory</p>
          </div>
        </div>
      </div>
      </div>
    </DashboardShell>
  );
}