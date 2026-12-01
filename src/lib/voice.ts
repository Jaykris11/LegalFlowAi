/* eslint-disable @typescript-eslint/no-explicit-any */
// Free-forever voice for the receptionist, using the browser's Web Speech API.
// No keys, no vendor. Chrome/Edge support both directions; Safari/partial others.

type Ctx = {
  onFinal?: (text: string) => void;
  onError?: (err: string) => void;
  onEnd?: () => void;
};

function recognitionCtor(): any {
  if (typeof window === "undefined") return null;
  const w = window as any;
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export function isListeningSupported(): boolean {
  return typeof recognitionCtor() === "function";
}

export function isSpeakingSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

export function createRecognition(ctx: Ctx) {
  const Ctor = recognitionCtor();
  if (!Ctor) return null;
  const rec: any = new Ctor();
  rec.continuous = false;
  rec.interimResults = false;
  rec.lang = "en-US";
  rec.onresult = (e: any) => {
    const text = String(e.results?.[0]?.[0]?.transcript ?? "").trim();
    if (text) ctx.onFinal?.(text);
  };
  rec.onerror = (e: any) => ctx.onError?.(String(e?.error ?? "error"));
  rec.onend = () => ctx.onEnd?.();
  return rec;
}

export function stopSpeaking() {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  try {
    window.speechSynthesis.cancel();
  } catch {}
}

export function speak(text: string, rate = 1) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  const u = new SpeechSynthesisUtterance(text);
  u.rate = rate;
  u.pitch = 1;
  u.lang = "en-US";
  // Prefer a local English voice; fall back to whatever the browser has.
  const voices = window.speechSynthesis.getVoices?.() ?? [];
  const voice =
    voices.find((v) => v.lang?.toLowerCase().startsWith("en")) ?? voices[0];
  if (voice) u.voice = voice;
  window.speechSynthesis.speak(u);
}
