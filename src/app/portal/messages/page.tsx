"use client";

import * as React from "react";
import { Send, ShieldCheck, Lock } from "lucide-react";
import { useStore } from "@/lib/store/store-provider";
import { cn } from "@/lib/utils";

interface PortalMessage {
  id: string;
  from: "client" | "firm";
  author: string;
  body: string;
  at: string;
}

const seedThread = (clientName: string): PortalMessage[] => [
  {
    id: "pm1",
    from: "firm",
    author: "Priya Nair · Intake Coordinator",
    body: `Welcome to your client portal, ${clientName.split(" ")[0]}. You can upload documents and message our team here. We'll respond during office hours.`,
    at: "2026-11-21T10:00:00.000Z",
  },
  {
    id: "pm2",
    from: "client",
    author: "You",
    body: "Thank you. I uploaded my marriage certificate and intake form.",
    at: "2026-11-21T10:35:00.000Z",
  },
  {
    id: "pm3",
    from: "firm",
    author: "Priya Nair · Intake Coordinator",
    body: "Received, thank you. We'll review everything before your consultation. Let us know if you have any questions in the meantime.",
    at: "2026-11-21T11:10:00.000Z",
  },
];

export default function PortalMessages() {
  const { session } = useStore();
  const clientId = session?.clientId ?? "cli_1";
  const key = `legalflow_portal_msgs_${clientId}`;

  const [messages, setMessages] = React.useState<PortalMessage[]>(() => {
    if (typeof window === "undefined") return seedThread(session?.name ?? "Client");
    try {
      const raw = window.localStorage.getItem(key);
      if (raw) return JSON.parse(raw) as PortalMessage[];
    } catch {
      // ignore
    }
    return seedThread(session?.name ?? "Client");
  });
  const [input, setInput] = React.useState("");

  React.useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(messages));
    } catch {
      // ignore
    }
  }, [key, messages]);

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const body = input.trim();
    if (!body) return;
    setMessages((m) => [
      ...m,
      { id: `pm_${Date.now()}`, from: "client", author: "You", body, at: new Date().toISOString() },
    ]);
    setInput("");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-semibold text-navy">Messages</h1>
          <p className="mt-1 text-sm text-slate-light">Secure communication with your legal team.</p>
        </div>
        <span className="flex items-center gap-1.5 rounded-full border border-success/30 bg-success/10 px-3 py-1 text-[11px] font-medium text-success">
          <Lock className="h-3 w-3" /> Encrypted session
        </span>
      </div>

      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="border-b border-border bg-ivory/60 px-5 py-3">
          <p className="text-sm font-medium text-navy">Sterling &amp; Associates · Intake Team</p>
          <p className="text-[11px] text-slate-light">We typically reply within one business day.</p>
        </div>

        <div className="max-h-[480px] space-y-4 overflow-y-auto px-5 py-5">
          {messages.map((m) => (
            <div key={m.id} className={cn("flex", m.from === "client" ? "justify-end" : "justify-start")}>
              <div className={cn("max-w-[80%]")}>
                <p className={cn("mb-1 text-[11px] text-slate-light", m.from === "client" && "text-right")}>
                  {m.author}
                </p>
                <div
                  className={cn(
                    "rounded-2xl px-4 py-3 text-sm leading-relaxed",
                    m.from === "client"
                      ? "rounded-br-sm bg-navy text-ivory"
                      : "rounded-bl-sm bg-ivory-dim text-navy",
                  )}
                >
                  {m.body}
                </div>
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={send} className="flex items-center gap-2 border-t border-border p-3">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Write a message to your legal team…"
            className="h-10 flex-1 rounded-md border border-border bg-white px-3 text-sm text-navy placeholder:text-slate-light/70 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/25"
          />
          <button
            type="submit"
            disabled={!input.trim()}
            className="flex h-10 w-10 items-center justify-center rounded-md bg-gold text-navy transition-colors hover:bg-gold-soft disabled:opacity-40"
            aria-label="Send message"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>

      <div className="flex items-start gap-2 rounded-xl border border-border bg-card p-4 text-[11px] leading-snug text-slate">
        <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" />
        <span>Messages here are private to you and your legal team. For urgent safety matters, call 911. This is a fictional demonstration.</span>
      </div>
    </div>
  );
}