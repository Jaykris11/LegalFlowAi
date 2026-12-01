"use client";

import * as React from "react";
import {
  Phone,
  PhoneOff,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  ShieldAlert,
  Bot,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useStore } from "@/lib/store/store-provider";
import { DashboardShell } from "@/components/dashboard/shell";
import {
  decide,
  startConversation,
  type ReceptionistContext,
  type ReceptionistReply,
} from "@/lib/receptionist";
import {
  createRecognition,
  isListeningSupported,
  stopSpeaking,
} from "@/lib/voice";
import { speakOrFallback, stopElevenLabs } from "@/lib/eleven";
import type { PracticeAreaSlug } from "@/lib/types";

type CallState = "idle" | "connecting" | "speaking" | "listening" | "thinking" | "ended";

const initialCtx: ReceptionistContext = { step: "start" };

function fmtDuration(total: number) {
  const m = Math.floor(total / 60).toString().padStart(2, "0");
  const s = (total % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

export default function AiReceptionistPage() {
  const { createInquiry } = useStore();
  const [callState, setCallState] = React.useState<CallState>("idle");
  const [ctx, setCtx] = React.useState<ReceptionistContext>(initialCtx);
  const [muted, setMuted] = React.useState(false);
  const [micOn, setMicOn] = React.useState(true);
  const [seconds, setSeconds] = React.useState(0);
  const [error, setError] = React.useState<string | null>(null);

  const ctxRef = React.useRef(ctx);
  const callStateRef = React.useRef(callState);
  const mutedRef = React.useRef(muted);
  const micOnRef = React.useRef(micOn);
  const recRef = React.useRef<{ start: () => void; stop: () => void } | null>(null);
  const timerRef = React.useRef<number | null>(null);
  const mountedRef = React.useRef(true);
  const processingRef = React.useRef(false);

  React.useEffect(() => { ctxRef.current = ctx; }, [ctx]);
  React.useEffect(() => { callStateRef.current = callState; }, [callState]);
  React.useEffect(() => { mutedRef.current = muted; }, [muted]);
  React.useEffect(() => { micOnRef.current = micOn; }, [micOn]);

  const micSupported = isListeningSupported();

  const clearTimer = React.useCallback(() => {
    if (timerRef.current) window.clearInterval(timerRef.current);
    timerRef.current = null;
  }, []);

  const stopAllAudio = React.useCallback(() => {
    try { recRef.current?.stop(); } catch {}
    recRef.current = null;
    stopSpeaking();
    stopElevenLabs();
  }, []);

  React.useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      clearTimer();
      stopAllAudio();
    };
  }, [clearTimer, stopAllAudio]);

  const setSafeState = React.useCallback((s: CallState) => {
    if (mountedRef.current) setCallState(s);
  }, []);

  const handleUserSpeechRef = React.useRef<(text: string) => Promise<void>>(async () => {});
  const startListeningRef = React.useRef<() => void>(() => {});

  const startListening = React.useCallback(() => {
    if (!mountedRef.current) return;
    if (callStateRef.current === "ended" || callStateRef.current === "idle") return;
    if (!micOnRef.current || !micSupported) {
      setSafeState("listening");
      return;
    }
    const rec = createRecognition({
      onFinal: (text) => {
        recRef.current = null;
        void handleUserSpeechRef.current(text);
      },
      onError: () => {
        recRef.current = null;
        if (callStateRef.current !== "ended" && callStateRef.current !== "idle") setSafeState("listening");
      },
      onEnd: () => {
        recRef.current = null;
        if (callStateRef.current === "listening" && micOnRef.current) {
          window.setTimeout(() => {
            if (mountedRef.current && callStateRef.current === "listening" && micOnRef.current) startListeningRef.current();
          }, 350);
        }
      },
    });
    if (!rec) { setSafeState("listening"); return; }
    try { recRef.current?.stop(); } catch {}
    recRef.current = rec;
    setSafeState("listening");
    try { rec.start(); } catch { setSafeState("listening"); }
  }, [micSupported, setSafeState]);

  React.useEffect(() => { startListeningRef.current = startListening; }, [startListening]);

  const speakReply = React.useCallback(async (text: string) => {
    if (!mountedRef.current) return;
    if (mutedRef.current) {
      setSafeState("listening");
      if (micOnRef.current) startListening();
      return;
    }
    setSafeState("speaking");
    await speakOrFallback(text, {
      onStart: () => { if (mountedRef.current) setSafeState("speaking"); },
      onEnd: () => {
        if (!mountedRef.current) return;
        if (callStateRef.current === "ended" || callStateRef.current === "idle") return;
        if (micOnRef.current) startListening();
        else setSafeState("speaking");
      },
    });
  }, [setSafeState, startListening]);

  const handleAction = React.useCallback((reply: ReceptionistReply, userText: string) => {
    if (reply.action !== "create_inquiry") return;
    const c = ctxRef.current;
    const category = (reply.patch?.category ?? c.category ?? "general") as PracticeAreaSlug | "general";
    createInquiry({
      name: reply.patch?.name ?? c.name ?? "Voice Caller",
      email: reply.patch?.email ?? c.email ?? "",
      phone: reply.patch?.phone ?? c.phone ?? "",
      preferredContact: reply.patch?.email ? "email" : "phone",
      category,
      description: `Captured via dashboard voice receptionist. Caller said: "${userText.slice(0, 240)}"`,
      consent: reply.patch?.consent ?? true,
      source: "ai_receptionist",
    });
  }, [createInquiry]);

  const handleUserSpeech = React.useCallback(async (text: string) => {
    const clean = text.trim();
    if (!clean || !mountedRef.current) return;
    if (callStateRef.current === "ended" || callStateRef.current === "idle") return;
    if (processingRef.current) return;
    processingRef.current = true;
    setSafeState("thinking");
    try {
      const reply = decide(clean, ctxRef.current);
      const next = { ...ctxRef.current, ...reply.patch, step: reply.nextStep };
      ctxRef.current = next;
      if (mountedRef.current) setCtx(next);
      handleAction(reply, clean);
      await speakReply(reply.content);
    } finally {
      processingRef.current = false;
    }
  }, [handleAction, setSafeState, speakReply]);

  React.useEffect(() => { handleUserSpeechRef.current = handleUserSpeech; }, [handleUserSpeech]);

  const endCall = React.useCallback(() => {
    clearTimer();
    stopAllAudio();
    processingRef.current = false;
    setSafeState("ended");
  }, [clearTimer, stopAllAudio, setSafeState]);

  const startCall = React.useCallback(async () => {
    setError(null);
    setCtx(initialCtx);
    ctxRef.current = initialCtx;
    setSeconds(0);
    setSafeState("connecting");
    stopAllAudio();
    clearTimer();

    window.setTimeout(async () => {
      if (!mountedRef.current) return;
      timerRef.current = window.setInterval(() => {
        setSeconds((s) => s + 1);
      }, 1000);
      const reply = startConversation();
      const next = { ...initialCtx, step: reply.nextStep };
      ctxRef.current = next;
      setCtx(next);
      await speakReply(reply.content);
    }, 700);
  }, [clearTimer, setSafeState, speakReply, stopAllAudio]);

  const toggleMic = React.useCallback(() => {
    if (callStateRef.current === "idle" || callStateRef.current === "ended" || callStateRef.current === "connecting") return;
    const next = !micOnRef.current;
    micOnRef.current = next;
    setMicOn(next);
    if (!next) {
      try { recRef.current?.stop(); } catch {}
      recRef.current = null;
      if (callStateRef.current === "listening") setSafeState("speaking");
    } else if (callStateRef.current !== "speaking" && callStateRef.current !== "thinking") {
      startListening();
    }
  }, [setSafeState, startListening]);

  const toggleMute = React.useCallback(() => {
    const next = !mutedRef.current;
    mutedRef.current = next;
    setMuted(next);
    if (next) { stopSpeaking(); stopElevenLabs(); }
  }, []);

  const statusLabel: Record<CallState, string> = {
    idle: "Ready to call",
    connecting: "Connecting…",
    speaking: "Receptionist speaking",
    listening: micOn ? "Listening…" : "Mic muted",
    thinking: "Thinking…",
    ended: "Call ended",
  };

  const pulse = callState === "speaking" || callState === "listening" || callState === "connecting";

  return (
    <DashboardShell>
      <div className="mx-auto max-w-5xl space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display text-2xl font-semibold text-navy">AI Receptionist</h1>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/15 px-2 py-0.5 text-[11px] font-medium text-navy">
                <Sparkles className="h-3 w-3 text-gold" /> Voice call
              </span>
            </div>
            <p className="mt-1 max-w-2xl text-sm text-slate-light">
              Live phone-call simulation. Tap call, speak naturally, and the receptionist responds with voice.
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.5 text-[11px] text-slate">
            <ShieldAlert className="h-3.5 w-3.5 text-gold" />
            Not legal advice · emergency escalates to 911
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl border border-[#c9a96a]/20 bg-[radial-gradient(ellipse_at_top,_#163a66_0%,_#0b1f3a_55%,_#071427_100%)] shadow-2xl">
          <div className="px-6 py-10 sm:px-10 sm:py-14">
            <div className="mx-auto flex max-w-md flex-col items-center text-center">
              <div className="relative mb-8 flex h-44 w-44 items-center justify-center">
                {pulse && (
                  <>
                    <span className="absolute inset-0 rounded-full border border-gold/30 animate-ping" style={{ animationDuration: "2.4s" }} />
                    <span className="absolute -inset-4 rounded-full border border-gold/15 animate-ping" style={{ animationDuration: "3s" }} />
                  </>
                )}
                <div className={cn(
                  "relative flex h-32 w-32 items-center justify-center rounded-full border border-gold/30 bg-gold/10 shadow-[0_0_80px_rgba(201,169,106,.18)] transition-transform duration-500",
                  callState === "speaking" && "scale-105",
                  callState === "listening" && "scale-100",
                )}>
                  <Bot className="h-14 w-14 text-gold" />
                  <span className={cn(
                    "absolute bottom-2 right-2 h-4 w-4 rounded-full border-2 border-navy",
                    callState === "idle" || callState === "ended" ? "bg-slate-400" : "bg-emerald-400",
                  )} />
                </div>
              </div>

              <p className="font-display text-3xl font-semibold text-ivory">Sterling Assistant</p>
              <p className="mt-2 text-sm tracking-wide text-ivory/60">AI Receptionist · Sterling &amp; Associates</p>

              <div className="mt-6 flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2">
                <span className={cn(
                  "h-2 w-2 rounded-full",
                  callState === "listening" ? "bg-emerald-400 animate-pulse" :
                  callState === "speaking" ? "bg-gold animate-pulse" :
                  callState === "thinking" ? "bg-amber-300 animate-pulse" :
                  callState === "connecting" ? "bg-gold/70 animate-pulse" : "bg-white/30",
                )} />
                <span className="text-sm text-ivory/80">{statusLabel[callState]}</span>
                {(callState !== "idle" && callState !== "ended") && (
                  <span className="ml-2 font-mono text-xs text-ivory/50">{fmtDuration(seconds)}</span>
                )}
              </div>

              {!micSupported && (
                <p className="mt-4 max-w-sm text-xs text-amber-200/80">
                  Microphone speech recognition isn’t available in this browser. You can still hear the receptionist; use Chrome/Edge for voice input.
                </p>
              )}
              {error && <p className="mt-4 text-xs text-red-300">{error}</p>}

              <div className="mt-10 flex items-center gap-4">
                <button
                  onClick={toggleMute}
                  disabled={callState === "idle" || callState === "connecting"}
                  className={cn(
                    "flex h-14 w-14 items-center justify-center rounded-full border transition-all disabled:opacity-30",
                    muted ? "border-white/20 bg-white/10 text-ivory/50" : "border-white/15 bg-white/5 text-ivory hover:bg-white/10",
                  )}
                  aria-label={muted ? "Unmute" : "Mute"}
                  title={muted ? "Unmute" : "Mute"}
                >
                  {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                </button>

                {callState === "idle" || callState === "ended" ? (
                  <button
                    onClick={startCall}
                    className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500 text-white shadow-[0_12px_40px_rgba(16,185,129,.35)] transition-transform hover:scale-105 active:scale-95"
                    aria-label="Start call"
                  >
                    <Phone className="h-8 w-8" />
                  </button>
                ) : (
                  <button
                    onClick={endCall}
                    className="flex h-20 w-20 items-center justify-center rounded-full bg-red-500 text-white shadow-[0_12px_40px_rgba(239,68,68,.35)] transition-transform hover:scale-105 active:scale-95"
                    aria-label="End call"
                  >
                    <PhoneOff className="h-8 w-8" />
                  </button>
                )}

                <button
                  onClick={toggleMic}
                  disabled={!micSupported || callState === "idle" || callState === "ended" || callState === "connecting"}
                  className={cn(
                    "flex h-14 w-14 items-center justify-center rounded-full border transition-all disabled:opacity-30",
                    !micOn ? "border-red-400/40 bg-red-500/20 text-red-200" : "border-white/15 bg-white/5 text-ivory hover:bg-white/10",
                  )}
                  aria-label={micOn ? "Mute microphone" : "Unmute microphone"}
                  title={micOn ? "Mute microphone" : "Unmute microphone"}
                >
                  {micOn ? <Mic className="h-5 w-5" /> : <MicOff className="h-5 w-5" />}
                </button>
              </div>

              <p className="mt-8 max-w-sm text-xs leading-relaxed text-ivory/45">
                {callState === "idle" ? "Press the green button to start a voice call with the AI receptionist." :
                 callState === "ended" ? "Call ended. Press call to start again." :
                 micOn ? "Speak naturally. The receptionist will listen, respond, and guide you through intake." :
                 "Microphone is off. Turn it back on to speak."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}