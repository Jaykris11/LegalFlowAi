"use client";

import * as React from "react";
import {
  Bot,
  Send,
  Sparkles,
  ShieldAlert,
  ShieldCheck,
  PhoneCall,
  Inbox,
  AlertTriangle,
  KeyRound,
  MessagesSquare,
  RotateCcw,
  CheckCircle2,
} from "lucide-react";
import { cn, formatDateTime, practiceAreaLabels } from "@/lib/utils";
import { useStore } from "@/lib/store/store-provider";
import { DashboardShell } from "@/components/dashboard/shell";
import {
  decide,
  startConversation,
  categoryLabel,
  type ReceptionistContext,
  type ReceptionistReply,
} from "@/lib/receptionist";
import type { Message, PracticeAreaSlug } from "@/lib/types";

interface ChatMessage extends Message {
  quickReplies?: string[];
}

const initialCtx: ReceptionistContext = { step: "start" };

const GUARDRAILS = [
  "Never claims to be a lawyer or provides legal advice.",
  "Never guarantees outcomes or invents laws or procedures.",
  "Never states that chat is automatically privileged.",
  "Collects only the minimum contact details, with explicit consent.",
  "Domestic-violence signals trigger emergency guidance and human escalation — no automated messages are sent.",
];

export default function AiReceptionistPage() {
  const { conversations, settings, inquiries, createInquiry } = useStore();

  const [ctx, setCtx] = React.useState<ReceptionistContext>(initialCtx);
  const [messages, setMessages] = React.useState<ChatMessage[]>([]);
  const [input, setInput] = React.useState("");
  const [typing, setTyping] = React.useState(false);
  const [reference, setReference] = React.useState<string | null>(null);
  const idRef = React.useRef(0);
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const initialized = React.useRef(false);

  const pushBot = React.useCallback((reply: ReceptionistReply) => {
    setMessages((m) => [
      ...m,
      {
        id: `bot_${++idRef.current}`,
        conversationId: "console",
        role: "receptionist",
        content: reply.content,
        createdAt: "",
        quickReplies: reply.quickReplies,
      },
    ]);
  }, []);

  React.useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;
    const reply = startConversation();
    setCtx({ ...initialCtx, step: reply.nextStep });
    pushBot(reply);
  }, [pushBot]);

  React.useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  const handleAction = React.useCallback(
    (reply: ReceptionistReply, userText: string) => {
      if (reply.action !== "create_inquiry") return;
      const category = (reply.patch?.category ?? ctx.category ?? "general") as
        | PracticeAreaSlug
        | "general";
      const inquiry = createInquiry({
        name: reply.patch?.name ?? ctx.name ?? "Website Visitor",
        email: reply.patch?.email ?? ctx.email ?? "",
        phone: reply.patch?.phone ?? ctx.phone ?? "",
        preferredContact: reply.patch?.email ? "email" : "phone",
        category,
        description: `Captured via AI receptionist (console). Visitor message: "${userText.slice(0, 240)}"`,
        consent: reply.patch?.consent ?? true,
        source: "ai_receptionist",
      });
      setReference(inquiry.reference);
    },
    [ctx, createInquiry],
  );

  const send = React.useCallback(
    (raw: string) => {
      const text = raw.trim();
      if (!text || typing) return;
      setMessages((m) => [
        ...m,
        { id: `usr_${++idRef.current}`, conversationId: "console", role: "visitor", content: text, createdAt: "" },
      ]);
      setInput("");
      setTyping(true);
      window.setTimeout(() => {
        const reply = decide(text, ctx);
        setCtx((prev) => ({ ...prev, ...reply.patch, step: reply.nextStep }));
        pushBot(reply);
        setTyping(false);
        handleAction(reply, text);
      }, 520);
    },
    [ctx, typing, pushBot, handleAction],
  );

  const reset = () => {
    setMessages([]);
    setCtx(initialCtx);
    setReference(null);
    const reply = startConversation();
    setCtx({ ...initialCtx, step: reply.nextStep });
    pushBot(reply);
  };

  const lastQuickReplies =
    [...messages].reverse().find((m) => m.quickReplies && m.quickReplies.length > 0)?.quickReplies ?? [];

  const aiCaptured = inquiries.filter((i) => i.source === "ai_receptionist").length;
  const escalations = conversations.filter((c) => c.status === "escalated").length;

  const stats = [
    { label: "Conversations", value: conversations.length, icon: MessagesSquare },
    { label: "Inquiries captured", value: aiCaptured, icon: Inbox },
    { label: "Escalated to staff", value: escalations, icon: AlertTriangle },
  ];

  return (
    <DashboardShell>
      <div className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display text-2xl font-semibold text-navy">AI Receptionist</h1>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/15 px-2 py-0.5 text-[11px] font-medium text-navy">
                <Sparkles className="h-3 w-3 text-gold" /> Demo mode
              </span>
            </div>
            <p className="mt-1 max-w-2xl text-sm text-slate-light">
              Test the firm&apos;s virtual receptionist, review its safety guardrails, and watch
              captured inquiries land in the pipeline — no API keys required.
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.5 text-[11px] text-slate">
            <KeyRound className="h-3.5 w-3.5 text-gold" />
            Provider-independent · scripted engine
          </div>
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
          {/* Live console */}
          <div className="lg:col-span-2 overflow-hidden rounded-xl border border-border bg-card">
            <div className="flex items-center justify-between border-b border-border bg-navy px-4 py-3 text-ivory">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-gold/15">
                  <Bot className="h-5 w-5 text-gold" />
                  <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-navy bg-success" />
                </span>
                <div className="leading-tight">
                  <p className="text-sm font-semibold">Sterling Assistant</p>
                  <p className="text-[11px] text-ivory/60">Live test console</p>
                </div>
              </div>
              <button
                onClick={reset}
                className="flex items-center gap-1.5 rounded-md px-2 py-1.5 text-[11px] text-ivory/70 hover:bg-ivory/10 hover:text-ivory"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Restart
              </button>
            </div>

            <div className="flex items-start gap-2 border-b border-border bg-warning/10 px-4 py-2 text-[11px] leading-snug text-[#7a5a1f]">
              <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              <span>
                Not a lawyer and cannot give legal advice. If someone is in danger, it shows 911 and
                the DV hotline and escalates to a human.
              </span>
            </div>

            <div ref={scrollRef} className="h-[420px] space-y-3 overflow-y-auto px-4 py-4">
              {messages.map((m) => (
                <div key={m.id} className={cn("flex", m.role === "visitor" ? "justify-end" : "justify-start")}>
                  <div
                    className={cn(
                      "max-w-[80%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
                      m.role === "visitor"
                        ? "rounded-br-sm bg-navy text-ivory"
                        : "rounded-bl-sm bg-ivory-dim text-navy",
                    )}
                  >
                    {m.content}
                  </div>
                </div>
              ))}
              {typing && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-1 rounded-2xl rounded-bl-sm bg-ivory-dim px-3.5 py-3">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className="h-1.5 w-1.5 rounded-full bg-slate-light animate-pulse-soft"
                        style={{ animationDelay: `${i * 0.15}s` }}
                      />
                    ))}
                  </div>
                </div>
              )}
              {reference && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-1.5 rounded-lg border border-success/30 bg-success/10 px-3 py-2 text-xs text-success">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Inquiry recorded · Ref {reference}
                  </div>
                </div>
              )}
            </div>

            {lastQuickReplies.length > 0 && !typing && (
              <div className="flex flex-wrap gap-1.5 border-t border-border px-4 py-2.5">
                {lastQuickReplies.map((q) => (
                  <button
                    key={q}
                    onClick={() => send(q)}
                    className="rounded-full border border-gold/40 bg-gold/10 px-3 py-1.5 text-xs font-medium text-navy transition-colors hover:bg-gold/20"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-center gap-2 border-t border-border p-3"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a message to test the receptionist…"
                className="h-10 flex-1 rounded-md border border-border bg-white px-3 text-sm text-navy placeholder:text-slate-light/70 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/25"
              />
              <button
                type="submit"
                disabled={!input.trim() || typing}
                className="flex h-10 w-10 items-center justify-center rounded-md bg-gold text-navy transition-colors hover:bg-gold-soft disabled:opacity-40"
                aria-label="Send"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>

          {/* Safety + escalation */}
          <div className="space-y-4">
            <div className="rounded-xl border border-border bg-card p-5">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-success" />
                <h2 className="font-display text-base font-semibold text-navy">Safety guardrails</h2>
              </div>
              <ul className="mt-3 space-y-2">
                {GUARDRAILS.map((g) => (
                  <li key={g} className="flex items-start gap-2 text-xs leading-snug text-slate">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" />
                    <span>{g}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-border bg-card p-5">
              <div className="flex items-center gap-2">
                <PhoneCall className="h-4 w-4 text-gold" />
                <h2 className="font-display text-base font-semibold text-navy">Escalation</h2>
              </div>
              <p className="mt-2 text-xs text-slate">
                Sensitive matters are routed to a human rather than answered by the bot.
              </p>
              <div className="mt-3 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-light">AI enabled</span>
                  <span className={cn("font-medium", settings.aiEnabled ? "text-success" : "text-slate")}>
                    {settings.aiEnabled ? "On" : "Off"}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-slate-light">Escalation inbox</span>
                  <span className="truncate font-medium text-navy">{settings.aiEscalationEmail}</span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card p-5">
              <h2 className="font-display text-base font-semibold text-navy">What it handles</h2>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {Object.entries(practiceAreaLabels)
                  .filter(([slug]) => slug !== "general")
                  .map(([slug, label]) => (
                    <span
                      key={slug}
                      className="rounded-full border border-border bg-ivory/60 px-2.5 py-1 text-[11px] text-slate"
                    >
                      {label}
                    </span>
                  ))}
              </div>
            </div>
          </div>
        </div>

        {/* Recent conversations */}
        <div className="rounded-xl border border-border bg-card">
          <div className="border-b border-border px-5 py-3.5">
            <h2 className="font-display text-base font-semibold text-navy">Recent conversations</h2>
            <p className="text-xs text-slate-light">Sample receptionist sessions, including escalations.</p>
          </div>
          <div className="divide-y divide-border">
            {conversations.length === 0 && (
              <p className="px-5 py-10 text-center text-sm text-slate-light">No conversations yet.</p>
            )}
            {conversations.map((c) => {
              const last = c.messages[c.messages.length - 1];
              const badge =
                c.status === "escalated"
                  ? "border-danger/30 bg-danger/10 text-danger"
                  : c.status === "resolved"
                    ? "border-success/30 bg-success/10 text-success"
                    : "border-border bg-ivory text-slate";
              return (
                <div key={c.id} className="flex items-start justify-between gap-4 px-5 py-3.5">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-medium text-navy">{categoryLabel(c.category)}</p>
                      <span className={cn("rounded-full border px-2 py-0.5 text-[10px] font-medium capitalize", badge)}>
                        {c.status}
                      </span>
                      <span className="text-[10px] uppercase tracking-wider text-slate-light">
                        {c.channel}
                      </span>
                    </div>
                    <p className="mt-1 truncate text-xs text-slate">
                      {last ? `${last.role === "receptionist" ? "Assistant" : "Visitor"}: ${last.content}` : "No messages"}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-light">
                      {c.messages.length} messages · {c.consent ? "consent given" : "no consent"}
                    </p>
                  </div>
                  <span className="shrink-0 text-[11px] text-slate-light">{formatDateTime(c.updatedAt)}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
