// Client-side ElevenLabs synthesis with a graceful fallback to the browser voice.
// The API key lives only in the server route; the browser fetches /api/tts.

import { speak } from "./voice";

const cache = new Map<string, string>();
const MAX_CACHE = 60;

type SpeakOpts = { onStart?: () => void; onEnd?: () => void };

async function fetchAudio(text: string): Promise<string | null> {
  const key = text.trim();
  const hit = cache.get(key);
  if (hit) return hit;

  try {
    const res = await fetch("/api/tts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: key }),
    });
    if (!res.ok) return null;
    const blob = await res.blob();
    if (!blob.type.startsWith("audio/")) return null;

    const url = URL.createObjectURL(blob);
    if (cache.size >= MAX_CACHE) {
      const oldest = cache.keys().next().value;
      if (oldest) {
        URL.revokeObjectURL(cache.get(oldest)!);
        cache.delete(oldest);
      }
    }
    cache.set(key, url);
    return url;
  } catch {
    return null;
  }
}

let current: HTMLAudioElement | null = null;

export function stopElevenLabs() {
  try {
    if (current) {
      current.onended = null;
      current.onerror = null;
      current.pause();
      current.currentTime = 0;
    }
  } catch {}
  current = null;
}

export async function sayElevenLabs(text: string, opts: SpeakOpts = {}): Promise<boolean> {
  const url = await fetchAudio(text);
  if (!url) return false;
  try {
    stopElevenLabs();
    const audio = new Audio(url);
    current = audio;
    audio.onplay = () => opts.onStart?.();
    audio.onended = () => {
      if (current === audio) current = null;
      opts.onEnd?.();
    };
    audio.onerror = () => {
      if (current === audio) current = null;
      opts.onEnd?.();
    };
    await audio.play();
    return true;
  } catch {
    if (current) current = null;
    return false;
  }
}

/** Speak with ElevenLabs when available, otherwise the browser voice. */
export async function speakOrFallback(text: string, opts: SpeakOpts = {}) {
  const ok = await sayElevenLabs(text, opts);
  if (!ok) speak(text, { onStart: opts.onStart, onEnd: opts.onEnd });
}
