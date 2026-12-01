import { NextRequest, NextResponse } from "next/server";
import { elevenLabsConfig } from "@/lib/tts-config";

const { apiKey: API_KEY, voiceId: DEFAULT_VOICE, modelId: DEFAULT_MODEL, format: DEFAULT_FORMAT } =
  elevenLabsConfig();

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
  return fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}?output_format=${format}`, {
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
  });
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

    const FREE_FALLBACK_VOICES = ["EXAVITQu4vr4xnSDxMaL", "FGY2WhTYpPnrIDTdsKH5"];
  let res = await synth(text, voiceId, modelId, DEFAULT_FORMAT);
  // Free plans may only allow lower bitrates; retry once with the safe format.
  if (res.status === 422 && DEFAULT_FORMAT !== "mp3_22050_32") {
    res = await synth(text, voiceId, modelId, "mp3_22050_32");
  }
  // Some voice IDs are library-only (402 on free tier). Retry with known free premade voices.
  if (res.status === 402 || res.status === 403) {
    for (const fid of FREE_FALLBACK_VOICES) {
      if (fid === voiceId) continue;
      const retry = await synth(text, fid, modelId, "mp3_22050_32");
      if (retry.ok) { res = retry; break; }
    }
  }

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    return NextResponse.json({ ok: false, status: res.status, detail: detail.slice(0, 180) }, { status: 502 });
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
