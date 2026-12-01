import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont } from "@remotion/fonts";
import timing from "../narration/timing.json";
import { COLORS, FONT } from "./theme";

loadFont({ family: FONT.display, url: staticFile("fonts/playfair-display-700.woff2"), weight: "700", style: "normal" });
loadFont({ family: FONT.display, url: staticFile("fonts/playfair-display-800.woff2"), weight: "800", style: "normal" });
loadFont({ family: FONT.sans, url: staticFile("fonts/inter-400.woff2"), weight: "400", style: "normal" });
loadFont({ family: FONT.sans, url: staticFile("fonts/inter-600.woff2"), weight: "600", style: "normal" });
loadFont({ family: FONT.sans, url: staticFile("fonts/inter-800.woff2"), weight: "800", style: "normal" });

const F = 30;
const S1 = 129;
const S2 = 396;
const S3 = 765;
const S4 = 963;
const S5 = 1224;
const S6 = 1425;

/* ---------------------------------------------------------------- helpers */

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

const easeOut = interpolate;

function rise(f: number, from: number, to = 10, dist = 48) {
  const s = spring({ fps: F, frame: f - from, from: 0, to: 1, config: { damping: 12, stiffness: 90 } });
  return interpolate(s, [0, 1], [dist, 0]);
}

function fade(f: number, from: number, to = 10) {
  return clamp01(interpolate(f, [from, from + to], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
}

function scaleIn(f: number, from: number, to = 10) {
  const s = spring({ fps: F, frame: f - from, from: 0, to: 1, config: { damping: 12, stiffness: 90 } });
  return interpolate(s, [0, 1], [0.4, 1]);
}

function Mask({ f, from = 0, to = 16, children }: { f: number; from?: number; to?: number; children: React.ReactNode }) {
  const y = rise(f, from, to, 60);
  return <div style={{ overflow: "hidden", paddingBottom: 12 }}><div style={{ transform: `translateY(${y}px)` }}>{children}</div></div>;
}

/* ------------------------------------------------------------ background */

function Aurora({ f, tone = COLORS.gold }: { f: number; tone?: string }) {
  const a = useVideoConfig();
  const drift = (amp: number, speed: number) => interpolate(f, [0, a.durationInFrames], [-amp, amp], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ overflow: "hidden", pointerEvents: "none" }}>
      <div style={{ position: "absolute", inset: 0, background: COLORS.navy }} />
      <div
        style={{
          position: "absolute",
          left: "8%",
          top: "6%",
          width: 760,
          height: 760,
          borderRadius: "50%",
          background: tone,
          filter: "blur(140px)",
          opacity: 0.34,
          transform: `translateX(${drift(90, 1.1)}px) translateY(${interpolate(f, [0, a.durationInFrames], [-70, 70], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}px) scale(${interpolate(f, [0, a.durationInFrames], [0.7, 1.15], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})`,
        }}
      />
      <div
        style={{
          position: "absolute",
          right: "2%",
          bottom: "-8%",
          width: 640,
          height: 640,
          borderRadius: "50%",
          background: "#2F6FB5",
          filter: "blur(150px)",
          opacity: 0.28,
          transform: `translateX(${interpolate(f, [0, a.durationInFrames], [70, -70], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}px) scale(${interpolate(f, [0, a.durationInFrames], [1.1, 0.7], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: 380,
          height: 380,
          marginLeft: -190,
          marginTop: -190,
          borderRadius: "50%",
          background: "#E7D5AC",
          filter: "blur(120px)",
          opacity: 0.10,
          transform: `scale(${1 + Math.sin((f / F) * 0.7) * 0.06})`,
        }}
      />
    </AbsoluteFill>
  );
}

function SoftGrid({ f, opacity = 0.10 }: { f: number; opacity?: number }) {
  const shift = interpolate(f, [0, F * 4], [0, 120], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill
      style={{
        opacity,
        backgroundImage: "linear-gradient(rgba(247,243,236,0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(247,243,236,0.14) 1px, transparent 1px)",
        backgroundSize: "72px 72px",
        transform: `translateY(${shift}px)`,
        maskImage: "radial-gradient(ellipse at 50% 40%, black 0%, transparent 70%)",
        WebkitMaskImage: "radial-gradient(ellipse at 50% 40%, black 0%, transparent 70%)",
      }}
    />
  );
}

function BrandMark() {
  return (
    <div style={{ position: "absolute", top: 46, left: 60, display: "flex", alignItems: "center", gap: 13 }}>
      <div style={{ width: 36, height: 36, borderRadius: 10, background: `linear-gradient(140deg, ${COLORS.gold}, ${COLORS.goldLight})`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 8px 24px rgba(201,169,106,.35)" }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path d="M12 3l7 3v5c0 4.2-2.9 8-7 10-4.1-2-7-5.8-7-10V6l7-3z" stroke={COLORS.navy} strokeWidth="2" strokeLinejoin="round" />
          <path d="M9 12l2 2 4-4" stroke={COLORS.navy} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div style={{ fontFamily: FONT.display, fontSize: 24, color: COLORS.ivory, letterSpacing: 0.5 }}>Sterling</div>
      <div style={{ fontFamily: FONT.sans, fontSize: 11, letterSpacing: "0.26em", color: "rgba(247,243,236,.5)", textTransform: "uppercase", marginTop: -14 }}>Family Law</div>
    </div>
  );
}

function Frame(f: number, from = 0, to = 12) {
  return (
    <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, transparent, ${COLORS.gold}, transparent)`, opacity: fade(f, from, to) }} />
  );
}

function Label({ f, text }: { f: number; text: string }) {
  return (
    <div style={{ fontFamily: FONT.sans, fontSize: 18, letterSpacing: "0.34em", color: COLORS.gold, fontWeight: 600, opacity: fade(f, 2, 10) }}>
      {text}
    </div>
  );
}

/* ---------------------------------------------------------------- icons */

function PhoneIcon({ f, delay }: { f: number; delay: number }) {
  const p = spring({ fps: F, frame: f - delay, from: 0, to: 1, config: { damping: 11, stiffness: 100 } });
  const pulse = Math.sin((f / F) * Math.PI * 2) * 0.5 + 0.5;
  return (
    <div style={{ position: "relative", width: 180, height: 180, display: "flex", alignItems: "center", justifyContent: "center", opacity: fade(f, delay, 12), transform: `scale(${interpolate(p, [0, 1], [0.4, 1])})` }}>
      {[0, 1, 2].map((i) => (
        <div key={i} style={{ position: "absolute", inset: -20 - i * 26, borderRadius: "50%", border: `1.5px solid ${COLORS.gold}`, opacity: 0.4 * (1 - i / 3) * ((f - delay) / 40) }} />
      ))}
      <div style={{ position: "relative", width: 110, height: 110, borderRadius: "50%", background: "rgba(201,169,106,.12)", border: "1.5px solid rgba(201,169,106,.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="52" height="52" viewBox="0 0 24 24" fill="none">
          <path d="M6.6 3.5h2.2l1.4 4.2-1.6 1.1c1 2.2 2.4 3.6 4.6 4.6l1.1-1.6 4.2 1.4v2.2a1.8 1.8 0 01-2 1.8C10.7 18.5 4 11.8 4 5.5a1.8 1.8 0 011.8-2z" stroke={COLORS.gold} strokeWidth="1.7" strokeLinejoin="round" transform="scale(1.05) translate(-2,-2)" />
        </svg>
      </div>
      <div style={{ position: "absolute", right: 6, top: 6, width: 26, height: 26, borderRadius: "50%", background: COLORS.danger, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 6px 16px rgba(0,0,0,.3)" }}>
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6L6 18" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" /></svg>
      </div>
    </div>
  );
}

function ChatIcon({ f, delay, color = COLORS.ivory }: { f: number; delay: number; color?: string }) {
  const s = spring({ fps: F, frame: f - delay, from: 0, to: 1, config: { damping: 12, stiffness: 90 } });
  return (
    <div style={{ opacity: fade(f, delay, 10), transform: `scale(${interpolate(s, [0, 1], [0.3, 1])}) translateX(${interpolate(s, [0, 1], [-30, 0])}px)` }}>
      <svg width="96" height="70" viewBox="0 0 96 70" fill="none">
        <rect x="2" y="4" width="92" height="62" rx="16" stroke={color} strokeWidth="2.5" fill="rgba(11,31,58,.6)" />
        <path d="M18 66L12 76L34 66" stroke={color} strokeWidth="2.5" strokeLinejoin="round" />
        <circle cx="32" cy="34" r="4" fill={color} />
        <circle cx="48" cy="34" r="4" fill={color} />
        <circle cx="64" cy="34" r="4" fill={color} />
      </svg>
    </div>
  );
}

function CalendarIcon({ f, delay }: { f: number; delay: number }) {
  const s = spring({ fps: F, frame: f - delay, from: 0, to: 1, config: { damping: 12, stiffness: 90 } });
  return (
    <div style={{ opacity: fade(f, delay, 10), transform: `scale(${interpolate(s, [0, 1], [0.3, 1])}) rotate(${interpolate(s, [0, 1], [-12, 0])}deg)` }}>
      <svg width="96" height="96" viewBox="0 0 96 96" fill="none">
        <rect x="8" y="16" width="80" height="68" rx="14" stroke={COLORS.gold} strokeWidth="2.5" fill="rgba(11,31,58,.6)" />
        <path d="M8 40h80M32 8v16M64 8v16" stroke={COLORS.gold} strokeWidth="3" strokeLinecap="round" />
        <rect x="26" y="56" width="14" height="14" rx="4" fill={COLORS.gold} />
        <rect x="56" y="56" width="14" height="14" rx="4" fill="rgba(201,169,106,.3)" />
      </svg>
    </div>
  );
}

function CheckMark({ f, delay, size = 96 }: { f: number; delay: number; size?: number }) {
  const s = spring({ fps: F, frame: f - delay, from: 0, to: 1, config: { damping: 11, stiffness: 110 } });
  return (
    <div style={{ opacity: fade(f, delay, 8), transform: `scale(${interpolate(s, [0, 1], [0.2, 1])})` }}>
      <svg width={size} height={size} viewBox="0 0 96 96">
        <circle cx="48" cy="48" r="44" stroke="rgba(201,169,106,.35)" strokeWidth="3" />
        <path d="M28 50l14 14 28-30" stroke={COLORS.gold} strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="120" strokeDashoffset={120 - 120 * clamp01((f - delay) / 20)} />
      </svg>
    </div>
  );
}

function ProductCard({ src, label, f, delay, w, h, tint }: { src: string; label: string; f: number; delay: number; w: number; h: number; tint: string }) {
  const bob = Math.sin((f / F) * 1.1 + delay) * 8;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, transform: `translateY(${bob}px)`, opacity: fade(f, delay, 12) }}>
      <div style={{ position: "relative", width: w, height: h, borderRadius: 20, overflow: "hidden", border: "1px solid rgba(201,169,106,.35)", boxShadow: "0 34px 80px rgba(0,0,0,.45)" }}>
        <div style={{ position: "absolute", inset: 0, background: `radial-gradient(120% 120% at 30% 0%, ${tint}0, ${tint}99)` }} />
        <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover", transform: "scale(1.02)" }} />
      </div>
      <div style={{ fontFamily: FONT.sans, fontSize: 20, fontWeight: 600, color: COLORS.gold, letterSpacing: "0.05em" }}>{label}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ scenes */

function Hook({ f }: { f: number }) {
  const words = ["Your", "best", "clients", "are", "walking", "out", "the", "door."];
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.navy, display: "flex", flexDirection: "column", justifyContent: "center", overflow: "hidden" }}>
      <Aurora f={f} tone={COLORS.gold} />
      <SoftGrid f={f} opacity={0.12} />
      {Frame(f, 0, 14)}
      <BrandMark />
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "0 110px" }}>
        <div style={{ fontFamily: FONT.sans, fontSize: 19, letterSpacing: "0.36em", color: COLORS.gold, fontWeight: 600, opacity: fade(f, 2, 12) }}>WHY FAMILY LAW FIRMS LOSE CLIENTS</div>
        <div style={{ marginTop: 24, width: "100%" }}>
          {words.map((w, i) => (
            <span
              key={`${w}-${i}`}
              style={{
                fontFamily: FONT.display,
                fontWeight: 700,
                fontSize: 118,
                lineHeight: 1.04,
                color: i === 5 || i === 6 ? COLORS.gold : COLORS.ivory,
                marginRight: "0.18em",
                display: "inline-block",
                opacity: fade(f, 4 + i * 2, 8),
                transform: `translateY(${rise(f, 4 + i * 2, 10, 50)}px)`,
              }}
            >
              {w}
            </span>
          ))}
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 118, left: 0, right: 0, textAlign: "center", fontFamily: FONT.sans, fontSize: 19, color: "rgba(247,243,236,.55)", letterSpacing: "0.18em" }}>
        LEGALFLOW AI
      </div>
    </AbsoluteFill>
  );
}

const PROBLEMS = [
  { Icon: (p: { f: number; delay: number }) => <PhoneIcon f={p.f} delay={p.delay} />, title: "Missed calls", body: "Every unanswered ring is a lead that leaves.", tone: COLORS.danger },
  { Icon: CalendarIcon, title: "No-shows", body: "Paid calendar time quietly evaporates — every week.", tone: "#B7791F" },
  { Icon: (p: { f: number; delay: number }) => <ChatIcon f={p.f} delay={p.delay} color="rgba(247,243,236,.6)" />, title: "Slow replies", body: "Trust is lost in the first minute without a human answer.", tone: COLORS.sage },
];

function Problem({ f }: { f: number }) {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.navy, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 130px" }}>
      <Aurora f={f} tone="#C0563F" />
      <SoftGrid f={f} opacity={0.10} />
      {Frame(f)}
      <BrandMark />
      <div style={{ position: "absolute", top: 150, left: 0, right: 0, textAlign: "center" }}>
        <Label f={f} text="THE COST OF DOING NOTHING" />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 34, marginTop: 96 }}>
        {PROBLEMS.map((p, i) => {
          const delay = 4 + i * 12;
          return (
            <div key={p.title} style={{ display: "flex", alignItems: "center", gap: 30, transform: `translateY(${rise(f, delay, 10, 40)}px)`, opacity: fade(f, delay, 10) }}>
              <div style={{ width: 132, height: 132, borderRadius: 20, background: "rgba(255,255,255,.03)", border: "1px solid rgba(247,243,236,.08)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                {p.Icon({ f, delay })}
              </div>
              <div style={{ fontFamily: FONT.display, fontSize: 54, fontWeight: 700, color: COLORS.ivory, width: 300 }}>{p.title}</div>
              <div style={{ fontFamily: FONT.sans, fontSize: 25, color: "rgba(247,243,236,.72)", lineHeight: 1.25 }}>{p.body}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
}

function Step({ n, title, body, f, delay }: { n: string; title: string; body: string; f: number; delay: number }) {
  return (
    <div style={{ display: "flex", gap: 22, alignItems: "flex-start", opacity: fade(f, delay, 10), transform: `translateY(${rise(f, delay, 10, 34)}px)` }}>
      <div style={{ width: 58, height: 58, borderRadius: "50%", border: `1.5px solid ${COLORS.gold}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT.display, fontSize: 30, color: COLORS.gold, flexShrink: 0, boxShadow: `0 0 30px ${COLORS.gold}22` }}>
        {n}
      </div>
      <div>
        <div style={{ fontFamily: FONT.display, fontSize: 38, fontWeight: 700, color: COLORS.ivory, lineHeight: 1.05 }}>{title}</div>
        <div style={{ fontFamily: FONT.sans, fontSize: 24, color: "rgba(247,243,236,.68)", marginTop: 8, lineHeight: 1.25 }}>{body}</div>
      </div>
    </div>
  );
}

function Solution({ f }: { f: number }) {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.navy, overflow: "hidden" }}>
      <Aurora f={f} tone="#2F6FB5" />
      <SoftGrid f={f} opacity={0.12} />
      {Frame(f)}
      <BrandMark />
      <div style={{ position: "absolute", left: 80, top: 210, width: 790, height: 620, borderRadius: 24, overflow: "hidden", border: "1px solid rgba(201,169,106,.4)", boxShadow: "0 44px 100px rgba(0,0,0,.5)" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(120% 120% at 20% 0%, rgba(201,169,106,.18), transparent 60%)" }} />
        <Img src={staticFile("assets/receptionist.png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <div style={{ position: "absolute", left: 80, top: 850, width: 790, fontFamily: FONT.sans, fontSize: 21, color: "rgba(247,243,236,.55)", letterSpacing: "0.06em" }}>
        Sterling Assistant · live reception
      </div>

      <div style={{ position: "absolute", right: 84, top: 200, width: 820 }}>
        <Label f={f} text="HOW IT WORKS" />
        <div style={{ fontFamily: FONT.display, fontSize: 76, fontWeight: 700, color: COLORS.ivory, marginTop: 10, lineHeight: 1.04 }}>
          A receptionist
          <br />
          that <span style={{ color: COLORS.gold }}>never sleeps</span>.
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 26, marginTop: 44 }}>
          <Step n="1" title="Greets every visitor" body="Answers the call or the chat the moment it arrives." f={f} delay={6} />
          <Step n="2" title="Qualifies the situation" body="Asks the right questions and understands what they need." f={f} delay={22} />
          <Step n="3" title="Books the consultation" body="Schedules the consult and drops a qualified lead in your pipeline." f={f} delay={38} />
        </div>
      </div>
    </AbsoluteFill>
  );
}

function Product({ f }: { f: number }) {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.navy, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 90px" }}>
      <Aurora f={f} tone="#1E4E7A" />
      <SoftGrid f={f} opacity={0.14} />
      {Frame(f)}
      <BrandMark />
      <div style={{ position: "absolute", top: 140, left: 90 }}>
        <Label f={f} text="IN THE FIRM'S HANDS" />
        <div style={{ fontFamily: FONT.display, fontSize: 62, fontWeight: 700, color: COLORS.ivory, marginTop: 6 }}>
          Every detail, <span style={{ color: COLORS.gold }}>under control</span>.
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, marginTop: 168, width: "100%" }}>
        <ProductCard src="assets/dashboard-inquiries.png" label="Qualified lead pipeline" f={f} delay={2} w={760} h={300} tint={COLORS.gold} />
        <ProductCard src="assets/dashboard-calendar.png" label="Consults auto-scheduled" f={f} delay={14} w={760} h={300} tint="#2F6FB5" />
        <ProductCard src="assets/portal-overview.png" label="Secure client portal" f={f} delay={26} w={760} h={250} tint={COLORS.gold} />
        <ProductCard src="assets/dashboard-overview.png" label="Full firm view" f={f} delay={38} w={760} h={250} tint="#2F6FB5" />
      </div>
    </AbsoluteFill>
  );
}

function ImpactRow({ big, label, f, delay }: { big: string; label: string; f: number; delay: number }) {
  const s = spring({ fps: F, frame: f - delay, from: 0, to: 1, config: { damping: 11, stiffness: 90 } });
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 34, opacity: fade(f, delay, 10), transform: `translateX(${interpolate(s, [0, 1], [-50, 0])}px)` }}>
      <div style={{ fontFamily: FONT.display, fontWeight: 700, fontSize: 88, color: COLORS.gold, minWidth: 380, lineHeight: 1, textShadow: "0 0 40px rgba(201,169,106,.25)" }}>{big}</div>
      <div style={{ fontFamily: FONT.sans, fontSize: 29, color: "rgba(247,243,236,.82)", lineHeight: 1.2 }}>{label}</div>
    </div>
  );
}

function Impact({ f }: { f: number }) {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.navy, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 120px" }}>
      <Aurora f={f} tone={COLORS.gold} />
      <SoftGrid f={f} opacity={0.1} />
      {Frame(f)}
      <BrandMark />
      <div style={{ position: "absolute", top: 150, left: 0, right: 0, textAlign: "center" }}>
        <Label f={f} text="WHAT IT CHANGES" />
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 46, marginTop: 80 }}>
        <ImpactRow big="24/7" label="Answered every time" f={f} delay={4} />
        <ImpactRow big="Same day" label="Consults booked while the lead is hot" f={f} delay={16} />
        <ImpactRow big="Every time" label="A qualified lead, with notes, in your pipeline" f={f} delay={28} />
      </div>
      <div style={{ marginTop: 60, display: "flex", justifyContent: "center", gap: 28 }}>
        <CheckMark f={f} delay={38} size={72} />
        <div style={{ fontFamily: FONT.sans, fontSize: 26, color: "rgba(247,243,236,.8)", alignSelf: "center" }}>
          Quiet hours are a choice — not a ceiling.
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 150, left: 0, right: 0, textAlign: "center", fontFamily: FONT.sans, fontSize: 21, color: "rgba(247,243,236,.5)" }}>
        Built for family law · on your data · private by design
      </div>
    </AbsoluteFill>
  );
}

function Cta({ f }: { f: number }) {
  const s = spring({ fps: F, frame: f - 6, from: 0, to: 1, config: { damping: 12, stiffness: 80 } });
  const pulse = (Math.sin((f / F) * Math.PI * 2) + 1) / 2;
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.navy, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
      <Aurora f={f} tone={COLORS.gold} />
      <SoftGrid f={f} opacity={0.12} />
      {Frame(f)}
      <BrandMark />
      {[0, 1, 2].map((i) => (
        <div key={i} style={{ position: "absolute", top: "50%", left: "50%", width: 300 + i * 220, height: 300 + i * 220, marginLeft: -(150 + i * 110), marginTop: -(150 + i * 110), borderRadius: "50%", border: "1.5px solid rgba(201,169,106,.2)", opacity: (0.22 - i * 0.06) * pulse * fade(f, 10 + i * 8, 12) }} />
      ))}
      <div style={{ position: "relative", textAlign: "center", padding: "0 140px", opacity: fade(f, 4, 14), transform: `translateY(${rise(f, 4, 12, 30)}px)` }}>
        <div style={{ fontFamily: FONT.sans, fontSize: 20, letterSpacing: "0.36em", color: COLORS.gold, fontWeight: 600 }}>READY WHEN YOU ARE</div>
        <div style={{ fontFamily: FONT.display, fontWeight: 700, fontSize: 98, color: COLORS.ivory, marginTop: 16, lineHeight: 1.04 }}>
          See how many clients
          <br />
          you can win <span style={{ color: COLORS.gold }}>back</span>.
        </div>
        <div style={{ marginTop: 38, display: "inline-flex", alignItems: "center", gap: 16, padding: "20px 38px", borderRadius: 999, background: `linear-gradient(140deg, ${COLORS.goldLight}, ${COLORS.gold})`, color: COLORS.navy, fontFamily: FONT.sans, fontSize: 26, fontWeight: 800, boxShadow: `0 20px 60px ${COLORS.gold}55`, transform: `scale(${1 + pulse * 0.02})` }}>
          legalflow-ai-tawny.vercel.app
        </div>
        <div style={{ marginTop: 34, fontFamily: FONT.display, fontSize: 30, color: "rgba(247,243,236,.7)" }}>
          Sterling &amp; Associates Family Law
        </div>
      </div>
    </AbsoluteFill>
  );
}

/* --------------------------------------------------------------- captions */

function CaptionLayer() {
  const frame = useCurrentFrame();
  const t = frame / F;
  const cue = timing.segments.find((s) => t >= s.start && t <= s.end) ?? timing.segments[timing.segments.length - 1];
  const span = Math.max(0.001, cue.end - cue.start);
  const progress = clamp01((t - cue.start) / span);
  return (
    <AbsoluteFill style={{ position: "absolute", left: 0, right: 0, bottom: 88, display: "flex", flexDirection: "column", alignItems: "center", pointerEvents: "none" }}>
      <div style={{ width: 1220, textAlign: "center", background: "rgba(5,15,30,.42)", border: "1px solid rgba(255,255,255,.08)", backdropFilter: "blur(6px)", borderRadius: 16, padding: "16px 28px" }}>
        <div style={{ fontFamily: FONT.sans, fontSize: 38, fontWeight: 600, color: "#FFFFFF", lineHeight: 1.28, textShadow: "0 2px 20px rgba(0,0,0,.55)" }}>
          {cue.text}
        </div>
        <div style={{ height: 4, marginTop: 12, borderRadius: 2, background: "rgba(247,243,236,.16)", overflow: "hidden" }}>
          <div style={{ height: "100%", width: `${progress * 100}%`, background: `linear-gradient(90deg, ${COLORS.gold}, ${COLORS.goldLight})`, borderRadius: 2 }} />
        </div>
      </div>
    </AbsoluteFill>
  );
}

export const AdVideo = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.navy }}>
      <Scene start={0} end={S1} render={(f) => <Hook f={f} />} />
      <Scene start={S1} end={S2} render={(f) => <Problem f={f} />} />
      <Scene start={S2} end={S3} render={(f) => <Solution f={f} />} />
      <Scene start={S3} end={S4} render={(f) => <Product f={f} />} />
      <Scene start={S4} end={S5} render={(f) => <Impact f={f} />} />
      <Scene start={S5} end={S6} render={(f) => <Cta f={f} />} />
      <CaptionLayer />
      <Audio src={staticFile("narration/narration.mp3")} />
    </AbsoluteFill>
  );
};

function Scene({ start, end, render }: { start: number; end: number; render: (f: number) => React.ReactNode }) {
  const frame = useCurrentFrame();
  if (frame < start || frame >= end) return null;
  return <AbsoluteFill style={{ backgroundColor: "transparent" }}>{render(frame - start)}</AbsoluteFill>;
}
