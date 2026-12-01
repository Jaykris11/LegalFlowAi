// Client-side ElevenLabs synthesis with a graceful fallback to the browser voice.
// The API key lives only in the server route; the browser fetches /api/tts.

import { speak } from "./voice";

const cache = new Map<string, string>();
const MAX_CACHE = 60;

async function fetchAudio(text: string): Promise<string | null> {
  const hit = cache.get(text);
  if (hit) return hit;

  try {
    const res = await fetch("/api/tts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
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
    cache.set(text, url);
    return url;
  } catch {
    return null;
  }
}

let current: HTMLAudioElement | null = null;

export function stopElevenLabs() {
  try {
    current?.pause();
  } catch {}
  current = null;
}

export async function sayElevenLabs(text: string): Promise<boolean> {
  const url = await fetchAudio(text);
  if (!url) return false;
  try {
    current?.pause();
    const audio = new Audio(url);
    audio.play().catch(() => {});
    current = audio;
    return true;
  } catch {
    return false;
  }
}

/** Speak with ElevenLabs when available, otherwise the browser voice. */
export async function speakOrFallback(text: string) {
  const ok = await sayElevenLabs(text);
  if (!ok) speak(text);
}
