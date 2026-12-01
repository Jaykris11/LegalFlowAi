import { NextRequest, NextResponse } from "next/server";

const API_KEY = process.env.ELEVENLABS_API_KEY;
const DEFAULT_VOICE = process.env.ELEVENLABS_VOICE_ID || "21m00Tcm4TlvDq8ikWAM";
const DEFAULT_MODEL = process.env.ELEVENLABS_MODEL_ID || "eleven_flash_v2_5";
const DEFAULT_FORMAT = process.env.ELEVENLABS_OUTPUT_FORMAT || "mp3_44100_128";

// Best-effort per-instance throttle so a few calls can't burn a free plan.
const hits = new Map<string, number[]>();
function allowed(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length <= 10;
}

async function synth(text: string, voiceId: string, modelId: string, format: string) {
  const res = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}?output_format=${format}`,
    {
      method: "POST",
      headers: {
        "xi-api-key": API_KEY!,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model_id: modelId,
        text,
        voice_settings: {
          stability: 0.5,
          similarity_boost: 0.75,
          style: 0.25,
          use_speaker_boost: true,
        },
      }),
    },
  );
  return res;
}

export async function POST(req: NextRequest) {
  if (!API_KEY) {
    return NextResponse.json({ ok: false, reason: "not_configured" }, { status: 503 });
  }
  const ip = (req.headers.get("x-forwarded-for") ?? "anon").split(",")[0];
  if (!allowed(ip)) {
    return NextResponse.json({ ok: false, reason: "rate_limited" }, { status: 429 });
  }

  const body = await req.json().catch(() => null);
  const text = typeof body?.text === "string" ? body.text.trim().slice(0, 900) : "";
  const voiceId = typeof body?.voiceId === "string" && body.voiceId ? body.voiceId : DEFAULT_VOICE;
  const modelId = typeof body?.modelId === "string" && body.modelId ? body.modelId : DEFAULT_MODEL;

  if (!text) {
    return NextResponse.json({ ok: false, reason: "empty" }, { status: 400 });
  }

  let res = await synth(text, voiceId, modelId, DEFAULT_FORMAT);
  // Free plans may only allow lower bitrates; retry once with the safe format.
  if (res.status === 422 && DEFAULT_FORMAT !== "mp3_22050_32") {
    res = await synth(text, voiceId, modelId, "mp3_22050_32");
  }

  if (!res.ok) {
    return NextResponse.json({ ok: false, status: res.status }, { status: 502 });
  }

  const bytes = Buffer.from(await res.arrayBuffer());
  return new NextResponse(new Uint8Array(bytes), {
    headers: {
      "Content-Type": "audio/mpeg",
      "Cache-Control": "no-store",
      "X-Tts-Bytes": String(bytes.length),
    },
  });
}
