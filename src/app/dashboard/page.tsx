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
  Scale,
  Columns3,
  LayoutGrid,
  Table2,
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
import { inquiryStatusMeta as sm, inquiryStatusOrder, relativeTime, cn } from "@/lib/utils";
import { monthlyInquiries, practiceAreaDistribution } from "@/lib/data/analytics";

function KpiCard({
  label,
  value,
  delta,
  icon: Icon,
  positive = true,
  hint,
  delay = 0,
}: {
  label: string;
  value: string;
  delta?: string;
  icon: React.ComponentType<{ className?: string }>;
  positive?: boolean;
  hint?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-xl border border-[#EAE7E0] bg-white p-5 transition-all hover:border-gold/50 hover:shadow-[0_4px_20px_rgba(14,28,43,0.04)]"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-light">
            {label}
          </p>
          <p className="mt-1.5 font-display text-3xl font-semibold text-navy">
            {value}
          </p>
        </div>
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F7F6F3] text-navy">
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
  const [view, setView] = React.useState<"overview" | "board" | "table">("overview");

  const total = inquiries.length;
  const newCount = inquiries.filter((i) => i.status === "new").length;
  const pendingCons = consultations.filter(
    (c) => c.status === "scheduled",
  ).length;
  const converted = inquiries.filter((i) => i.status === "converted").length;
  const conversionRate = total ? Math.round((converted / total) * 100) : 0;

  const openTasks = tasks.filter((t) => !t.completed).length;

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
        {/* Notion-style Page Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#EAE7E0] pb-6">
          <div className="flex items-start gap-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E5E1D8] bg-[#F7F6F3] text-navy">
              <Scale className="h-5 w-5 text-gold" />
            </span>
            <div>
              <h1 className="font-display text-3xl font-semibold text-navy sm:text-4xl">
                Firm Workspace
              </h1>
              <p className="mt-1 text-sm text-slate-light">
                Real-time intake pipeline, consultations, and client operations.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Notion-style View Switcher */}
            <div className="flex items-center rounded-lg border border-[#E5E1D8] bg-[#F7F6F3] p-0.5 text-xs">
              {[
                { id: "overview", label: "Overview", icon: LayoutGrid },
                { id: "board", label: "Board", icon: Columns3 },
                { id: "table", label: "Table", icon: Table2 },
              ].map((t) => {
                const Icon = t.icon;
                const active = view === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setView(t.id as typeof view)}
                    className={cn(
                      "flex items-center gap-1.5 rounded-md px-3 py-1.5 font-medium transition-all",
                      active
                        ? "bg-white text-navy shadow-2xs"
                        : "text-slate hover:text-navy",
                    )}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {t.label}
                  </button>
                );
              })}
            </div>

            <Link
              href="/dashboard/inquiries?status=new"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-navy px-4 text-xs font-semibold text-ivory transition-colors hover:bg-navy-800"
            >
              Review new inquiries
              <ArrowUpRight className="h-3.5 w-3.5 text-gold" />
            </Link>
          </div>
        </div>

        {/* Notion Callout Banner */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E5E1D8] bg-[#F7F6F3] px-4 py-3 text-xs text-slate">
          <div className="flex items-center gap-2.5">
            <Sparkles className="h-4 w-4 text-gold" />
            <span>
              <strong className="font-semibold text-navy">{newCount} new inquiries</strong> awaiting review,{" "}
              <strong className="font-semibold text-navy">{pendingCons} scheduled consultations</strong>, and{" "}
              <strong className="font-semibold text-navy">{openTasks} open follow-up tasks</strong>.
            </span>
          </div>
          <Link href="/dashboard/consultations" className="font-semibold text-navy underline-offset-4 hover:underline">
            Open consultations →
          </Link>
        </div>

        {/* Animated KPI Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <KpiCard label="Total inquiries" value={String(total)} delta="+12%" positive hint="vs. last month" icon={Inbox} delay={0} />
          <KpiCard label="New today" value={String(newCount)} delta="+3" positive hint="awaiting review" icon={Sparkles} delay={0.05} />
          <KpiCard label="Pending consultations" value={String(pendingCons)} delta={`${openTasks} open tasks`} positive={true} icon={CalendarDays} delay={0.1} />
          <KpiCard label="Conversion rate" value={`${conversionRate}%`} delta="+" positive={true} hint="new → converted" icon={Target} delay={0.15} />
        </div>

        {view === "board" ? (
          /* Notion Kanban Board View */
          <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
            {inquiryStatusOrder.map((status) => {
              const meta = sm[status];
              const colItems = inquiries.filter((i) => i.status === status);
              return (
                <div key={status} className="rounded-xl border border-[#EAE7E0] bg-[#FAF9F6] p-3">
                  <div className="mb-3 flex items-center justify-between">
                    <span className={`rounded-md border px-2 py-0.5 text-[10.5px] font-semibold ${meta.className}`}>
                      {meta.label}
                    </span>
                    <span className="text-xs font-medium text-slate-light">{colItems.length}</span>
                  </div>
                  <div className="space-y-2">
                    {colItems.map((inq) => (
                      <Link
                        key={inq.id}
                        href="/dashboard/inquiries"
                        className="block rounded-lg border border-[#EAE7E0] bg-white p-3 transition-all hover:border-gold/60 hover:shadow-xs"
                      >
                        <p className="text-xs font-semibold text-navy">{inq.name}</p>
                        <p className="mt-1 line-clamp-2 text-[11px] text-slate-light">
                          {inq.description}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        ) : view === "table" ? (
          /* Notion Database Table View */
          <div className="overflow-hidden rounded-xl border border-[#EAE7E0] bg-white">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#EAE7E0] bg-[#F7F6F3] text-[11px] font-semibold uppercase tracking-wider text-slate">
                <tr>
                  <th className="px-4 py-3">Client</th>
                  <th className="px-4 py-3">Reference</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Updated</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE7E0]">
                {recentActivity.map((inq) => {
                  const meta = sm[inq.status];
                  return (
                    <tr key={inq.id} className="hover:bg-[#FAF9F6]">
                      <td className="px-4 py-3 font-medium text-navy">{inq.name}</td>
                      <td className="px-4 py-3 font-mono text-xs text-slate">{inq.reference}</td>
                      <td className="px-4 py-3">
                        <span className={`rounded-md border px-2 py-0.5 text-[11px] font-medium ${meta.className}`}>
                          {meta.label}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-light">{inq.age}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          /* Full Notion Overview (Charts + Activity + Pipeline) */
          <>
            <div className="grid gap-4 lg:grid-cols-3">
              <div className="rounded-xl border border-[#EAE7E0] bg-white p-5 lg:col-span-2">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="font-display text-xl font-semibold text-navy">Inquiry trend</h2>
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

              <div className="rounded-xl border border-[#EAE7E0] bg-white p-5">
                <h2 className="font-display text-xl font-semibold text-navy">Practice mix</h2>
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
              <div className="rounded-xl border border-[#EAE7E0] bg-white lg:col-span-2">
                <div className="flex items-center justify-between border-b border-[#EAE7E0] px-5 py-4">
                  <div>
                    <h2 className="font-display text-xl font-semibold text-navy">Recent activity</h2>
                    <p className="text-xs text-slate-light">Latest inquiries across the firm</p>
                  </div>
                  <Link href="/dashboard/inquiries" className="text-xs font-semibold text-navy hover:text-gold">
                    View all →
                  </Link>
                </div>
                <div className="divide-y divide-[#EAE7E0]">
                  {recentActivity.map((inq) => {
                    const meta = sm[inq.status];
                    return (
                      <Link
                        key={inq.id}
                        href="/dashboard/inquiries"
                        className="flex items-center justify-between gap-3 px-5 py-3.5 transition-colors hover:bg-[#FAF9F6]"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-navy">{inq.name}</p>
                          <p className="text-xs text-slate-light">{inq.reference} · {inq.description.slice(0, 42)}…</p>
                        </div>
                        <div className="flex shrink-0 items-center gap-2">
                          <span className="hidden text-[11px] text-slate-light sm:block">{inq.age}</span>
                          <span className={`rounded-md border px-2 py-0.5 text-[11px] font-medium ${meta.className}`}>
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
                <div className="rounded-xl border border-[#EAE7E0] bg-white p-5">
                  <h2 className="font-display text-xl font-semibold text-navy">Pipeline</h2>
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
                          <div className="h-1.5 overflow-hidden rounded-full bg-[#F2EFE9]">
                            <div className="h-full rounded-full bg-gold" style={{ width: `${pct}%` }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div className="rounded-xl border border-[#EAE7E0] bg-white p-5">
                  <h2 className="font-display text-xl font-semibold text-navy">Clients</h2>
                  <p className="mt-2 font-display text-3xl font-semibold text-navy">{clients.length}</p>
                  <p className="text-xs text-slate-light">Active client directory</p>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </DashboardShell>
  );
}
