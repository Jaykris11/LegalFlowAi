// Regenerate the ad narration with ElevenLabs using your key.
// Usage:  set ELEVENLABS_API_KEY and (optionally) ELEVENLABS_VOICE_ID / ELEVENLABS_MODEL_ID
// then:   node gen-narration-11labs.mjs
// then:   python transcribe.py        (rebuild captions from the new audio)
import fs from "node:fs";
import path from "node:path";

// Load env (same file the web app uses).
const envText = fs.readFileSync(".env.local", "utf8");
const env = {};
for (const line of envText.split(/\r?\n/)) {
  const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)$/);
  if (m) env[m[1]] = m[2].trim().replace(/^["']|["']$/g, "");
}

const key = process.env.ELEVENLABS_API_KEY || env.ELEVENLABS_API_KEY;
const voiceId = process.env.ELEVENLABS_VOICE_ID || env.ELEVENLABS_VOICE_ID || "21m00Tcm4TlvDq8ikWAM";
const modelId = process.env.ELEVENLABS_MODEL_ID || env.ELEVENLABS_MODEL_ID || "eleven_flash_v2_5";

if (!key) {
  console.error("No ELEVENLABS_API_KEY found in .env.local. Add it (server-only, no NEXT_PUBLIC_ prefix).");
  process.exit(1);
}

const script = fs.readFileSync("narration/narration.txt", "utf8").trim();
console.log(`Using voice ${voiceId} / model ${modelId}`);

const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}?output_format=mp3_44100_128`, {
  method: "POST",
  headers: { "xi-api-key": key, "Content-Type": "application/json" },
  body: JSON.stringify({
    model_id: modelId,
    text: script,
    voice_settings: { stability: 0.5, similarity_boost: 0.75, style: 0.25, use_speaker_boost: true },
  }),
});

if (!res.ok) {
  console.error("ElevenLabs error", res.status, await res.text());
  process.exit(1);
}

const buf = Buffer.from(await res.arrayBuffer());
fs.mkdirSync("public/narration", { recursive: true });
fs.writeFileSync("public/narration/narration.mp3", buf);
console.log("Wrote", path.join("public", "narration", "narration.mp3"), buf.length, "bytes");
console.log("Now run:  python transcribe.py");
