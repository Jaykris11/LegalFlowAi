"use client";

import * as React from "react";
import {
  MessageCircle,
  X,
  Send,
  Sparkles,
  ShieldAlert,
  Bot,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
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
import {
  createRecognition,
  isListeningSupported,
  isSpeakingSupported,
  stopSpeaking,
} from "@/lib/voice";
import { speakOrFallback, stopElevenLabs } from "@/lib/eleven";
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

  const micSupported = isListeningSupported();
  const speakSupported = isSpeakingSupported();
  const [recording, setRecording] = React.useState(false);
  const [muted, setMuted] = React.useState(false);
  const micRef = React.useRef<{ start: () => void; stop: () => void } | null>(null);
  const listeningRef = React.useRef(false);

  React.useEffect(() => () => {
    try { micRef.current?.stop(); } catch {}
    stopSpeaking();
    stopElevenLabs();
  }, []);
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
    if (!muted) void speakOrFallback(reply.content);
  }, [muted]);

  // Initialize greeting on first open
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
  }, [messages, typing, open]);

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
          description: `Captured via AI receptionist. Visitor message: "${userText.slice(0, 240)}"`,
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
          description: `Captured via AI receptionist. Visitor message: "${userText.slice(0, 240)}"`,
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

      // Simulate a brief "thinking" delay for realism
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
      }, 550);
    },
    [ctx, typing, pushBot, handleAction],
  );

  const toggleMic = React.useCallback(() => {
    if (!micSupported) return;
    if (listeningRef.current) {
      try { micRef.current?.stop(); } catch {}
      listeningRef.current = false;
      setRecording(false);
      return;
    }
    const rec = createRecognition({
      onFinal: (text) => {
        listeningRef.current = false;
        setRecording(false);
        respondTo(text);
      },
      onError: () => {
        listeningRef.current = false;
        setRecording(false);
      },
      onEnd: () => {
        listeningRef.current = false;
        setRecording(false);
      },
    });
    if (!rec) return;
    micRef.current = rec;
    listeningRef.current = true;
    setRecording(true);
    try {
      rec.start();
    } catch {
      listeningRef.current = false;
      setRecording(false);
    }
  }, [micSupported, respondTo]);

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
          "fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-navy text-gold shadow-lg transition-all duration-300 hover:scale-105 hover:bg-navy-700",
          open && "scale-0 opacity-0 pointer-events-none",
        )}
        aria-label="Open AI receptionist"
      >
        <MessageCircle className="h-6 w-6" />
        <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-success text-[9px] font-bold text-white">
          AI
        </span>
      </button>

      {/* Panel */}
      {open && (
        <div className="fixed bottom-5 right-5 z-50 flex h-[560px] w-[380px] max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl animate-scale-in">
          {/* Header */}
          <div className="flex items-center justify-between bg-navy px-4 py-3.5 text-ivory">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-gold/15">
                <Bot className="h-5 w-5 text-gold" />
                <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-navy bg-success" />
              </span>
              <div className="leading-tight">
                <p className="text-sm font-semibold">Sterling Assistant</p>
                <p className="flex items-center gap-1 text-[11px] text-ivory/60">
                  <Sparkles className="h-3 w-3 text-gold" />                 AI Receptionist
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
                <Sparkles className="h-4 w-4" />
              </button>
              {speakSupported && (
                <button
                  onClick={() => {
                    setMuted((v) => {
                      const next = !v;
                      if (next) { stopSpeaking(); stopElevenLabs(); }
                      return next;
                    });
                  }}
                  className={cn(
                    "rounded-md p-1.5 hover:bg-ivory/10",
                    muted ? "text-ivory/40" : "text-ivory/60 hover:text-ivory",
                  )}
                  aria-label={muted ? "Unmute voice" : "Mute voice"}
                  title={muted ? "Mute voice" : "Unmute voice"}
                >
                  {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                </button>
              )}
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
                    "max-w-[82%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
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
                <div className="rounded-lg border border-success/30 bg-success/8 px-3 py-2 text-xs text-success">
                  Inquiry recorded · Ref {reference}
                </div>
              </div>
            )}
          </div>

          {/* Quick replies */}
          {lastQuickReplies.length > 0 && !typing && (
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

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              respondTo(input);
            }}
            className="flex items-center gap-2 border-t border-border p-3"
          >
            {micSupported && (
              <button
                type="button"
                onClick={toggleMic}
                aria-label={recording ? "Stop listening" : "Talk to the receptionist"}
                aria-pressed={recording}
                className={cn(
                  "flex h-10 w-10 shrink-0 items-center justify-center rounded-md border transition-colors",
                  recording
                    ? "border-red-300 bg-red-50 text-red-600"
                    : "border-border bg-white text-navy hover:bg-ivory",
                )}
              >
                {recording ? <MicOff className="h-4 w-4 animate-pulse" /> : <Mic className="h-4 w-4" />}
              </button>
            )}
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type or tap the mic and speak…"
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
      )}
    </>
  );
}