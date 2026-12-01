"use client";

import * as React from "react";
import { ShieldCheck, Mail, Star, BadgeCheck } from "lucide-react";
import { useStore } from "@/lib/store/store-provider";
import { DashboardShell } from "@/components/dashboard/shell";
import { staffProfiles } from "@/lib/data/seed";
import { roleLabels } from "@/lib/utils";
import { Avatar } from "@/components/ui/misc";
import type { Role } from "@/lib/types";

const roleOrder: Role[] = ["owner", "administrator", "attorney", "paralegal", "receptionist"];

export default function StaffPage() {
  const { session } = useStore();

  return (
    <DashboardShell>
      <div className="space-y-5">
        <div>
          <h1 className="font-display text-2xl font-semibold text-navy">Staff</h1>
          <p className="mt-1 text-sm text-slate-light">
            Roles, permissions, and access. Only Owner &amp; Administrator can manage access.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {staffProfiles.map((s) => {
            const isSelf = session?.name === s.name;
            return (
              <div key={s.id} className="rounded-xl border border-border bg-card p-5">
                <div className="flex items-start gap-3">
                  <Avatar name={s.name} color={s.avatarColor} size={48} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <h2 className="font-display text-base font-semibold text-navy">{s.name}</h2>
                      {isSelf && (
                        <span className="rounded-full bg-gold/20 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-[#8a6d2f]">
                          You
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-light">{s.title}</p>
                    <p className="mt-0.5 flex items-center gap-1 text-[11px] text-slate-light">
                      <BadgeCheck className="h-3 w-3 text-gold" /> {s.barNumber ?? "No bar number"}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-slate-light" />
                    <span className="text-xs text-slate">{roleLabels[s.role]}</span>
                    <span className="text-[10px] text-slate-light">· {roleOrder.indexOf(s.role) + 1} role</span>
                  </div>
                  {s.role === "attorney" && (
                    <span className="flex items-center gap-1 text-[11px] text-slate-light">
                      <Star className="h-3 w-3 fill-gold text-gold" /> Practice lead
                    </span>
                  )}
                </div>

                <div className="mt-3">
                  <p className="flex items-center gap-1.5 text-[11px] text-slate-light">
                    <Mail className="h-3 w-3" /> {s.email}
                  </p>
                </div>

                {s.practiceAreaSlugs && (
                  <div className="mt-3 flex flex-wrap gap-1">
                    {s.practiceAreaSlugs.map((slug) => (
                      <span key={slug} className="rounded-full bg-navy/5 px-2 py-0.5 text-[10px] capitalize text-slate">
                        {slug.replace(/-/g, " ")}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <h2 className="font-display text-base font-semibold text-navy">Permission matrix</h2>
          <p className="text-xs text-slate-light">What each role can access in the console.</p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-border text-slate-light">
                  <th className="py-2 pr-4 font-medium">Capability</th>
                  {roleOrder.map((r) => (
                    <th key={r} className="px-2 py-2 font-medium capitalize">{roleLabels[r]}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {[
                  ["View inquiries", ["owner", "administrator", "attorney", "paralegal", "receptionist"]],
                  ["Assign & update status", ["owner", "administrator", "attorney", "paralegal"]],
                  ["Add internal notes", ["owner", "administrator", "attorney", "paralegal", "receptionist"]],
                  ["Manage documents", ["owner", "administrator", "attorney", "paralegal"]],
                  ["View analytics", ["owner", "administrator", "attorney"]],
                  ["Manage staff", ["owner", "administrator"]],
                  ["Settings & integrations", ["owner", "administrator"]],
                ].map(([cap, roles]) => (
                  <tr key={cap as string}>
                    <td className="py-2 pr-4 text-slate">{cap as string}</td>
                    {roleOrder.map((r) => (
                      <td key={r} className="px-2 py-2">
                        {(roles as string[]).includes(r) ? (
                          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-success/15 text-success">✓</span>
                        ) : (
                          <span className="text-slate-light/40">—</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}