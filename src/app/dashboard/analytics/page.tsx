"use client";

import * as React from "react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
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
import { DashboardShell } from "@/components/dashboard/shell";
import {
  monthlyInquiries,
  consultationTrend,
  leadSourceData,
  practiceAreaDistribution,
} from "@/lib/data/analytics";

const CHART_COLORS = ["#0b1f3a", "#c9a96a", "#8a9a8b", "#4a5568", "#3d6a99", "#b8863b"];

function Card({ title, subtitle, children, className }: {
  title: string; subtitle?: string; children: React.ReactNode; className?: string;
}) {
  return (
    <div className={`rounded-xl border border-border bg-card p-5 ${className ?? ""}`}>
      <h2 className="font-display text-lg font-semibold text-navy">{title}</h2>
      {subtitle && <p className="text-xs text-slate-light">{subtitle}</p>}
      <div className="mt-4 h-60">{children}</div>
    </div>
  );
}

export default function AnalyticsPage() {
  const { inquiries, consultations } = useStore();

  const converted = inquiries.filter((i) => i.status === "converted").length;
  const total = inquiries.length;
  const convRate = total ? Math.round((converted / total) * 100) : 0;

  const sources: Record<string, number> = {};
  inquiries.forEach((i) => {
    sources[i.source] = (sources[i.source] ?? 0) + 1;
  });

  return (
    <DashboardShell>
      <div className="space-y-5">
        <div>
          <h1 className="font-display text-2xl font-semibold text-navy">Analytics</h1>
          <p className="mt-1 text-sm text-slate-light">
            What the data tells you about intake and conversion.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-border bg-card p-5">
            <p className="text-xs uppercase tracking-wide text-slate-light">Conversion rate</p>
            <p className="mt-2 font-display text-3xl font-semibold text-navy">{convRate}%</p>
            <p className="text-xs text-slate-light">{converted} of {total} inquiries converted</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-5">
            <p className="text-xs uppercase tracking-wide text-slate-light">Consultations booked</p>
            <p className="mt-2 font-display text-3xl font-semibold text-navy">{consultations.length}</p>
            <p className="text-xs text-slate-light">Across {new Set(consultations.map((c) => c.clientName)).size} clients</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-5">
            <p className="text-xs uppercase tracking-wide text-slate-light">Avg. inquiry value</p>
            <p className="mt-2 font-display text-3xl font-semibold text-navy">$1,840</p>
            <p className="text-xs text-slate-light">Median retainer (demo data)</p>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <Card title="Inquiries vs. conversions" subtitle="Monthly volume">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyInquiries}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5ded2" />
                <XAxis dataKey="month" stroke="#718096" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#718096" fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
                <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid #e5ded2", fontSize: 12 }} />
                <Bar dataKey="inquiries" name="Inquiries" fill="#0b1f3a" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          <Card title="Consultation trend" subtitle="Scheduled vs. completed">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={consultationTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5ded2" />
                <XAxis dataKey="month" stroke="#718096" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#718096" fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
                <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid #e5ded2", fontSize: 12 }} />
                <Line type="monotone" dataKey="scheduled" name="Scheduled" stroke="#0b1f3a" strokeWidth={2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="completed" name="Completed" stroke="#c9a96a" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          <Card title="Practice area distribution" subtitle="Share of inquiries">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={practiceAreaDistribution} dataKey="value" nameKey="name" innerRadius="55%" outerRadius="100%" paddingAngle={2}>
                  {practiceAreaDistribution.map((_, i) => (
                    <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                  ))}
                </Pie>
                <Legend iconSize={8} wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          </Card>

          <Card title="Lead sources" subtitle="Where inquiries come from">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={leadSourceData} layout="vertical" margin={{ left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5ded2" />
                <XAxis type="number" stroke="#718096" fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
                <YAxis type="category" dataKey="name" stroke="#718096" fontSize={12} tickLine={false} axisLine={false} width={80} />
                <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid #e5ded2", fontSize: 12 }} />
                <Bar dataKey="value" fill="#c9a96a" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <h2 className="font-display text-lg font-semibold text-navy">Inquiry mix by source</h2>
          <p className="text-xs text-slate-light">Computed from live records</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {Object.entries(sources).map(([src, count]) => (
              <div key={src} className="rounded-lg border border-border bg-ivory/40 p-3">
                <p className="text-xs uppercase tracking-wide text-slate-light">{src.replace("_", " ")}</p>
                <p className="mt-1 font-display text-2xl font-semibold text-navy">{count}</p>
              </div>
            ))}
            {Object.keys(sources).length === 0 && (
              <p className="text-sm text-slate-light">No inquiries yet.</p>
            )}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}