import fs from "node:fs";
import path from "node:path";

// Server-only helper. The ElevenLabs key may be stored under several names
// (ELEVENLABS_API_KEY, a comment like "#elevenlabs api key: sk_...", etc.),
// so we resolve the first usable one from the process env and .env.local.

type Lines = string[];

function envLines(): Lines {
  try {
    const file = path.join(process.cwd(), ".env.local");
    return fs.readFileSync(file, "utf8").split(/\r?\n/);
  } catch {
    return [];
  }
}

function clean(v: string): string | null {
  const s = v.trim().replace(/^#+\s*/, "").trim();
  if (!s) return null;
  const unquoted = s.replace(/^["']|["']$/g, "");
  return unquoted.length >= 8 ? unquoted : null;
}

export function getElevenLabsKey(): string | null {
  // 1) Standard variables from the process env (Next loads .env.local).
  const standard = ["ELEVENLABS_API_KEY", "ELEVENLABS_KEY", "ELEVENLABS_SECRET", "ELEVENLABS"];
  for (const name of standard) {
    const v = process.env[name];
    if (v) {
      const c = clean(v);
      if (c) return c;
    }
  }

  // 2) Any env var whose name mentions ELEVEN and is a key/secret.
  for (const [name, value] of Object.entries(process.env)) {
    if (!value) continue;
    const n = name.toUpperCase();
    if (n.includes("ELEVEN") && (n.includes("KEY") || n.includes("SECRET"))) {
      const c = clean(value);
      if (c) return c;
    }
  }

  // 3) The literal label the user used: "#elevenlabs api key: sk_..."
  const lines = envLines();
  for (const line of lines) {
    const low = line.toLowerCase();
    if (!low.includes("eleven")) continue;
    const afterLabel = line
      .replace(/^\s*#+\s*/, "")
      .replace(/^elevenlabs\s*(api\s*key|key|secret)\s*[:=]\s*/i, "");
    const candidate = afterLabel.includes(":") ? afterLabel.split(":").slice(1).join(":") : afterLabel;
    const c = clean(afterLabel.includes(":") ? candidate : afterLabel);
    if (c && /^(sk_|pk_)/.test(c)) return c;
  }

  return null;
}

export function elevenLabsConfig() {
  return {
    apiKey: getElevenLabsKey(),
    voiceId:
      process.env.ELEVENLABS_VOICE_ID ||
      process.env.ELEVENLABS_VOICE ||
      "EXAVITQu4vr4xnSDxMaL", // Sarah - premade, free-tier friendly
    modelId: process.env.ELEVENLABS_MODEL_ID || "eleven_flash_v2_5",
    format: process.env.ELEVENLABS_OUTPUT_FORMAT || "mp3_44100_128",
  };
}
