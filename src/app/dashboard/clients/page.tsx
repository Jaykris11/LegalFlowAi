"use client";

import * as React from "react";
import { Mail, Phone, Search, FileText, CalendarDays, Clock3 } from "lucide-react";
import { useStore } from "@/lib/store/store-provider";
import { DashboardShell } from "@/components/dashboard/shell";
import { formatDate } from "@/lib/utils";
import type { ContactMethod } from "@/lib/types";
import { practiceAreaLabels } from "@/lib/utils";
import { Avatar } from "@/components/ui/misc";

export default function ClientsPage() {
  const { clients, inquiries, consultations } = useStore();
  const [query, setQuery] = React.useState("");
  const [selected, setSelected] = React.useState<string | null>(null);

  const filtered = clients.filter((c) => {
    const q = query.toLowerCase();
    return (
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q) ||
      c.phone.includes(q)
    );
  });

  const selectedClient = clients.find((c) => c.id === selected) || null;
  const linkedInquiries = inquiries.filter((i) => i.clientId === selected);
  const clientConsults = consultations.filter((c) => c.clientId === selected);

  return (
    <DashboardShell>
      <div className="space-y-5">
        <div>
          <h1 className="font-display text-2xl font-semibold text-navy">Clients</h1>
          <p className="mt-1 text-sm text-slate-light">Client directory with linked matters</p>
        </div>

        <div className="relative max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-light" />
          <input
            placeholder="Search clients…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="h-10 w-full rounded-md border border-border bg-white pl-9 pr-3 text-sm text-navy placeholder:text-slate-light/70 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/25"
            aria-label="Search clients"
          />
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          <div className="overflow-hidden rounded-xl border border-border bg-card lg:col-span-2">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-ivory/40 text-xs uppercase tracking-wide text-slate-light">
                  <th className="px-4 py-3 font-medium">Client</th>
                  <th className="px-4 py-3 font-medium">Contact</th>
                  <th className="px-4 py-3 font-medium">Portal</th>
                  <th className="px-4 py-3 font-medium">Matters</th>
                  <th className="px-4 py-3 font-medium">Added</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((c) => (
                  <tr
                    key={c.id}
                    className={`cursor-pointer hover:bg-ivory/40 ${selected === c.id ? "bg-gold/5" : ""}`}
                    onClick={() => setSelected(c.id)}
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <Avatar name={c.name} color="#0b1f3a" size={32} />
                        <span className="font-medium text-navy">{c.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate">
                      <p>{c.email}</p>
                      <p className="text-slate-light">{c.phone}</p>
                    </td>
                    <td className="px-4 py-3">
                      {c.portalAccess ? (
                        <span className="rounded-full bg-success/10 px-2 py-0.5 text-[11px] font-medium text-success">
                          Enabled
                        </span>
                      ) : (
                        <span className="rounded-full bg-slate/10 px-2 py-0.5 text-[11px] font-medium text-slate">
                          None
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-xs text-navy">
                      {inquiries.filter((i) => i.clientId === c.id).length} linked
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-light">{formatDate(c.createdAt)}</td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-4 py-12 text-center text-sm text-slate-light">
                      No clients found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="lg:col-span-1">
            {selectedClient ? (
              <div className="rounded-xl border border-border bg-card p-5">
                <div className="flex items-center gap-3">
                  <Avatar name={selectedClient.name} color="#0b1f3a" size={48} />
                  <div>
                    <h2 className="font-display text-lg font-semibold text-navy">
                      {selectedClient.name}
                    </h2>
                    <p className="text-xs text-slate-light">
                      Added {formatDate(selectedClient.createdAt)}
                    </p>
                  </div>
                </div>

                <div className="mt-4 space-y-2 text-sm">
                  <p className="flex items-center gap-2 text-slate">
                    <Mail className="h-4 w-4 text-slate-light" />
                    <span className="break-all">{selectedClient.email}</span>
                  </p>
                  <p className="flex items-center gap-2 text-slate">
                    <Phone className="h-4 w-4 text-slate-light" />
                    {selectedClient.phone}
                  </p>
                  <p className="flex items-center gap-2 text-slate">
                    <ContactMethodIcon method={selectedClient.preferredContact} />
                    Prefers {selectedClient.preferredContact}
                  </p>
                </div>

                {selectedClient.notes && (
                  <div className="mt-4 rounded-lg bg-warning/10 p-3 text-xs leading-relaxed text-[#7a5a1f]">
                    {selectedClient.notes}
                  </div>
                )}

                <div className="mt-5">
                  <h3 className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-slate-light">
                    <Clock3 className="h-3.5 w-3.5" /> Linked inquiries
                  </h3>
                  <ul className="mt-2 space-y-2">
                    {linkedInquiries.length === 0 && (
                      <li className="text-xs text-slate-light">No linked inquiries.</li>
                    )}
                    {linkedInquiries.map((i) => (
                      <li key={i.id} className="rounded border border-border bg-ivory/40 p-2.5 text-xs">
                        <p className="font-medium text-navy">{i.reference}</p>
                        <p className="text-slate-light">{practiceAreaLabels[i.category as "divorce-separation"] ?? i.category}</p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5">
                  <h3 className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-slate-light">
                    <CalendarDays className="h-3.5 w-3.5" /> Consultations
                  </h3>
                  <ul className="mt-2 space-y-2">
                    {clientConsults.length === 0 && (
                      <li className="text-xs text-slate-light">No consultations.</li>
                    )}
                    {clientConsults.map((c) => (
                      <li key={c.id} className="rounded border border-border bg-ivory/40 p-2.5 text-xs">
                        <p className="font-medium text-navy">
                          {new Date(c.scheduledAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                        </p>
                        <p className="text-slate-light">
                          {c.status} · {new Date(c.scheduledAt).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5">
                  <h3 className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-slate-light">
                    <FileText className="h-3.5 w-3.5" /> Documents
                  </h3>
                  <p className="mt-2 text-xs text-slate-light">
                    Available in the Documents section of the console.
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex h-full flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card p-8 text-center">
                <p className="text-sm font-medium text-navy">Select a client</p>
                <p className="mt-1 text-xs text-slate-light">View details, matters, and history.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}

function ContactMethodIcon({ method }: { method: ContactMethod }) {
  return method === "email" ? <Mail className="h-4 w-4 text-slate-light" /> : <Phone className="h-4 w-4 text-slate-light" />;
}