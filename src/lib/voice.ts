/* eslint-disable @typescript-eslint/no-explicit-any */
// Free-forever voice for the receptionist, using the browser's Web Speech API.
// The tone is set to sound like a professional female receptionist: a warm,
// slightly-forward-pitched female English voice at a calm pace. No keys, no vendor.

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

// Names that (in Chrome/Edge/macOS/Windows) are the female English voices we
// prefer. Ordered so the most "professional receptionist" sounding ones win.
const FEMALE_HINTS = [
  "samantha",        // macOS default female; very natural
  "serena",          // macOS
  "karen",           // macOS (British female)
  "moira",           // macOS
  "fiona",           // macOS
  "hazel",           // macOS
  "libby",           // macOS
  "amelia",          // Windows/Edge female
  "jennifer",        // Windows/Edge female
  "zira",            // Windows/Edge female
  "aria",            // Windows/Edge female
  "sonia",           // Windows/Edge female
  "tessa",           // Windows/Edge female
  "allison",         // Windows/Edge female
  "susan",           // Windows/Edge female
  "google uk english female",
  "google us english",       // Google's female US voice
  "microsoft aria",
  "microsoft zira",
  "microsoft jenny",
];

function norm(s: string): string {
  return (s || "").toLowerCase();
}

export function pickFemaleVoice(): SpeechSynthesisVoice | null {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return null;
  const voices = window.speechSynthesis.getVoices?.() ?? [];
  if (!voices.length) return null;
  const en = voices.filter((v) => norm(v.lang).startsWith("en"));
  if (!en.length) return null;
  for (const hint of FEMALE_HINTS) {
    const hit = en.find((v) => norm(v.name).includes(hint));
    if (hit) return hit;
  }
  const polished = en.filter((v) =>
    /google|microsoft|samantha|victoria|aria|zira/i.test(v.name),
  );
  return polished[0] ?? en[0];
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

// Professional receptionist delivery: calm pace, warm tone, clear projection.
const RECEPTIONIST_RATE = 0.96;
const RECEPTIONIST_PITCH = 1.06;

let pending: { text: string; onend?: () => void } | null = null;

export function speak(
  text: string,
  opts: number | { rate?: number; onStart?: () => void; onEnd?: () => void } = RECEPTIONIST_RATE,
) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  const rate = typeof opts === "number" ? opts : opts.rate ?? RECEPTIONIST_RATE;
  const onStart = typeof opts === "number" ? undefined : opts.onStart;
  const onEnd = typeof opts === "number" ? undefined : opts.onEnd;
  const synth = window.speechSynthesis;

  const build = () => {
    const u = new SpeechSynthesisUtterance(text);
    u.rate = rate;
    u.pitch = RECEPTIONIST_PITCH;
    u.volume = 0.95;
    u.lang = "en-US";
    const voice = pickFemaleVoice();
    if (voice) u.voice = voice;
    u.onstart = () => onStart?.();
    u.onend = () => onEnd?.();
    u.onerror = () => onEnd?.();
    try { synth.cancel(); } catch {}
    synth.speak(u);
  };

  const voices = synth.getVoices?.() ?? [];
  if (voices.length) {
    build();
    return;
  }

  if (pending) return;
  pending = { text, onend: () => onEnd?.() };
  const flush = () => {
    if (!pending) return;
    synth.removeEventListener("voiceschanged", flush);
    pending = null;
    build();
    onStart?.();
  };
  synth.addEventListener("voiceschanged", flush);
  window.setTimeout(flush, 1200);
}
