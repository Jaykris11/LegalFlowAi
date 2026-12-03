"use client";

import * as React from "react";
import Link from "next/link";
import {
  MessageCircle,
  X,
  Send,
  Sparkles,
  ShieldAlert,
  Bot,
  CalendarCheck2,
  ArrowRight,
  RotateCcw,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useStore } from "@/lib/store/store-provider";
import { capturePublicLead } from "@/app/actions";
import {
  decide,
  startConversation,
  type ReceptionistContext,
  type ReceptionistReply,
} from "@/lib/receptionist";
import type { Message, PracticeAreaSlug } from "@/lib/types";

interface ChatMessage extends Message {
  quickReplies?: string[];
}

const initialCtx: ReceptionistContext = { step: "start" };

export function ReceptionistWidget() {
  const { createInquiry } = useStore();
  const [open, setOpen] = React.useState(false);
  const [ctx, setCtx] = React.useState<ReceptionistContext>(initialCtx);
  const [messages, setMessages] = React.useState<ChatMessage[]>([]);
  const [input, setInput] = React.useState("");
  const [typing, setTyping] = React.useState(false);
  const [reference, setReference] = React.useState<string | null>(null);

  const scrollRef = React.useRef<HTMLDivElement>(null);
  const initialized = React.useRef(false);

  const pushBot = React.useCallback((reply: ReceptionistReply) => {
    const msg: ChatMessage = {
      id: `bot_${Date.now()}_${Math.random()}`,
      conversationId: "local",
      role: "receptionist",
      content: reply.content,
      createdAt: new Date().toISOString(),
      quickReplies: reply.quickReplies,
    };
    setMessages((m) => [...m, msg]);
  }, []);

  React.useEffect(() => {
    if (open && !initialized.current) {
      initialized.current = true;
      const reply = startConversation();
      setCtx({ ...initialCtx, step: reply.nextStep });
      pushBot(reply);
    }
  }, [open, pushBot]);

  React.useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, typing, open, reference]);

  const handleAction = React.useCallback(
    (reply: ReceptionistReply, userText: string) => {
      if (reply.action === "create_inquiry") {
        const category = (reply.patch?.category ?? ctx.category ?? "general") as
          | PracticeAreaSlug
          | "general";
        const inquiry = createInquiry({
          name: reply.patch?.name ?? ctx.name ?? "Website Visitor",
          email: reply.patch?.email ?? ctx.email ?? "",
          phone: reply.patch?.phone ?? ctx.phone ?? "",
          preferredContact: reply.patch?.email ? "email" : "phone",
          category,
          description: `Captured via text intake assistant. Visitor message: "${userText.slice(0, 240)}"`,
          consent: reply.patch?.consent ?? true,
          source: "ai_receptionist",
        });
        setReference(inquiry.reference);
        void capturePublicLead({
          name: reply.patch?.name ?? ctx.name ?? "Website Visitor",
          email: reply.patch?.email ?? ctx.email ?? "",
          phone: reply.patch?.phone ?? ctx.phone ?? "",
          preferredContact: reply.patch?.email ? "email" : "phone",
          category,
          description: `Captured via text intake assistant. Visitor message: "${userText.slice(0, 240)}"`,
          consent: reply.patch?.consent ?? true,
          source: "ai_receptionist",
        }).catch(() => {});
      }
    },
    [ctx, createInquiry],
  );

  const respondTo = React.useCallback(
    (raw: string) => {
      const text = raw.trim();
      if (!text || typing) return;
      const userMsg: ChatMessage = {
        id: `usr_${Date.now()}`,
        conversationId: "local",
        role: "visitor",
        content: text,
        createdAt: new Date().toISOString(),
      };
      setMessages((m) => [...m, userMsg]);
      setInput("");
      setTyping(true);

      window.setTimeout(() => {
        const reply = decide(text, ctx);
        setCtx((prev) => ({
          ...prev,
          ...reply.patch,
          step: reply.nextStep,
        }));
        pushBot(reply);
        setTyping(false);
        handleAction(reply, text);
      }, 480);
    },
    [ctx, typing, pushBot, handleAction],
  );

  const reset = () => {
    setMessages([]);
    setCtx(initialCtx);
    setReference(null);
    initialized.current = false;
    window.setTimeout(() => {
      initialized.current = true;
      const reply = startConversation();
      setCtx({ ...initialCtx, step: reply.nextStep });
      pushBot(reply);
    }, 10);
  };

  const lastQuickReplies =
    [...messages].reverse().find((m) => m.quickReplies && m.quickReplies.length > 0)
      ?.quickReplies ?? [];

  return (
    <>
      {/* Launcher */}
      <button
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "fixed bottom-5 right-5 z-40 flex h-14 items-center gap-2.5 rounded-full bg-navy px-5 text-ivory shadow-xl transition-all duration-300 hover:scale-105 hover:bg-navy-800",
          open && "scale-0 opacity-0 pointer-events-none",
        )}
        aria-label="Open intake chat"
      >
        <MessageCircle className="h-5 w-5 text-gold" />
        <span className="text-xs font-semibold tracking-wide">Intake Chat</span>
      </button>

      {/* Text-Only Panel */}
      {open && (
        <div className="fixed bottom-5 right-5 z-50 flex h-[560px] w-[385px] max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl animate-scale-in">
          <div className="flex items-center justify-between bg-navy px-4 py-3.5 text-ivory">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-gold/15">
                <Bot className="h-5 w-5 text-gold" />
                <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-navy bg-success" />
              </span>
              <div className="leading-tight">
                <p className="text-sm font-semibold">Sterling Intake Assistant</p>
                <p className="flex items-center gap-1 text-[11px] text-ivory/65">
                  <Sparkles className="h-3 w-3 text-gold" /> Text Consultation Guide
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={reset}
                className="rounded-md p-1.5 text-ivory/60 hover:bg-ivory/10 hover:text-ivory"
                aria-label="Restart conversation"
                title="Restart"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <button
                onClick={() => setOpen(false)}
                className="rounded-md p-1.5 text-ivory/60 hover:bg-ivory/10 hover:text-ivory"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Safety banner */}
          <div className="flex items-start gap-2 border-b border-border bg-warning/8 px-4 py-2 text-[11px] leading-snug text-[#7a5a1f]">
            <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            <span>
              I&apos;m not a lawyer and can&apos;t give legal advice. If you&apos;re
              in danger, call 911.
            </span>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {messages.map((m) => (
              <div
                key={m.id}
                className={cn(
                  "flex",
                  m.role === "visitor" ? "justify-end" : "justify-start",
                )}
              >
                <div
                  className={cn(
                    "max-w-[84%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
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

            {/* Post-confirmation Consultation Ready Card */}
            {reference && (
              <div className="rounded-2xl border border-gold/40 bg-ivory p-4 shadow-xs">
                <div className="flex items-center gap-2 text-xs font-semibold text-success">
                  <CalendarCheck2 className="h-4 w-4" />
                  Information Confirmed · Ref {reference}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate">
                  Your details have been recorded. Whenever you&apos;re ready,
                  schedule your private consultation with an attorney.
                </p>
                <Link
                  href="/consult"
                  onClick={() => setOpen(false)}
                  className="mt-3 inline-flex h-9 w-full items-center justify-center gap-2 rounded-full bg-navy px-4 text-xs font-semibold text-ivory transition-colors hover:bg-navy-800"
                >
                  Book Your Consultation
                  <ArrowRight className="h-3.5 w-3.5 text-gold" />
                </Link>
              </div>
            )}
          </div>

          {/* Quick replies */}
          {lastQuickReplies.length > 0 && !typing && !reference && (
            <div className="flex flex-wrap gap-1.5 border-t border-border px-4 py-2.5">
              {lastQuickReplies.map((q) => (
                <button
                  key={q}
                  onClick={() => respondTo(q)}
                  className="rounded-full border border-gold/40 bg-gold/8 px-3 py-1.5 text-xs font-medium text-navy transition-colors hover:bg-gold/20"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Text-only input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              respondTo(input);
            }}
            className="flex items-center gap-2 border-t border-border p-3"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message…"
              className="h-10 flex-1 rounded-full border border-border bg-white px-4 text-sm text-navy placeholder:text-slate-light/70 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/25"
            />
            <button
              type="submit"
              disabled={!input.trim() || typing}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-navy text-gold transition-colors hover:bg-navy-800 disabled:opacity-40"
              aria-label="Send"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
