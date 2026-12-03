import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Scale,
  ShieldCheck,
  HeartHandshake,
  Award,
  MapPin,
} from "lucide-react";
import { practiceAreas, staffProfiles } from "@/lib/data/seed";
import {
  stats,
  testimonials,
  editorialImages,
  attorneyPortraits,
  legalCredentials,
  representativeOutcomes,
  jurisdictionsServed,
} from "@/lib/data/site";
import { SiteShell } from "@/components/site/site-shell";
import { HeroAmbientCanvas } from "@/components/motion/hero-ambient-canvas";
import {
  ResolutionStatsWidget,
  LegalQuoteWidget,
} from "@/components/site/hero-widgets";
import {
  Reveal,
  MaskedLine,
  StaggerGrid,
  StaggerItem,
  AnimatedCounter,
} from "@/components/motion/reveal";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { slugify } from "@/lib/utils";

const pillars = [
  {
    num: "01",
    title: "Divorce & Marital Estates",
    desc: "Discreet, strategic protection of high-value assets, equity, and family interests.",
    href: "/practice-areas/divorce-separation",
    icon: Scale,
  },
  {
    num: "02",
    title: "Child Custody & Support",
    desc: "Thoughtful parenting arrangements designed around your children’s stability.",
    href: "/practice-areas/child-custody",
    icon: HeartHandshake,
  },
  {
    num: "03",
    title: "Mediation & Protection",
    desc: "Collaborative resolution and urgent protective counsel when discretion matters most.",
    href: "/practice-areas/domestic-violence",
    icon: ShieldCheck,
  },
];

export default function HomePage() {
  const leadAttorneys = staffProfiles.filter((s) => attorneyPortraits[s.id]);

  return (
    <SiteShell>
      {/* 1. Catchy Animated Deep-Navy Law Firm Hero (LEGALFLOW X + LawCounsel + Ref 5/6) */}
      <section className="relative overflow-hidden bg-navy text-ivory">
        <Image
          src={editorialImages.hero}
          alt="Sterling & Associates San Francisco law sanctuary"
          fill
          priority
          className="object-cover opacity-18"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#091626]/95 via-[#0E1C2B]/88 to-[#0E1C2B]/75" />
        <HeroAmbientCanvas />

        <div className="relative z-10 mx-auto grid max-w-[1440px] items-center gap-10 px-6 pt-12 pb-20 lg:grid-cols-12 lg:px-12 lg:pt-16 lg:pb-24">
          <div className="lg:col-span-6">
            <Reveal className="flex items-center gap-3">
              <span className="h-px w-10 bg-gold" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
                Sterling &amp; Associates · Est. 1998
              </span>
            </Reveal>

            <h1 className="mt-5 font-display text-5xl font-normal leading-[0.96] tracking-tight text-ivory sm:text-6xl lg:text-[4.75rem]">
              <MaskedLine delay={0.06}>The Law</MaskedLine>
              <MaskedLine delay={0.18}>
                <span className="font-display-italic text-gold">
                  On Your Side.
                </span>
              </MaskedLine>
            </h1>

            <Reveal delay={0.28}>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-ivory/75">
                Strategic, discreet California family law representation for
                divorce, custody, and complex marital estates — built to protect
                your family and your peace of mind.
              </p>
            </Reveal>

            {/* 4 Trust Badges (Ref 5 inspired) */}
            <Reveal delay={0.34}>
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  "100% Confidential",
                  "Mediation-First",
                  "25+ Years Exp.",
                  "Direct Counsel",
                ].map((badge) => (
                  <div
                    key={badge}
                    className="flex items-center gap-2 rounded-lg border border-ivory/15 bg-white/[0.04] px-3 py-2 text-[11px] font-medium text-ivory/90"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                    {badge}
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.42}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/consult"
                  className="group inline-flex h-12 items-center gap-3 rounded-lg bg-gold px-6 text-xs font-semibold uppercase tracking-[0.14em] text-navy shadow-lg transition-all hover:bg-gold-soft"
                >
                  <span>Book a Consultation</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/practice-areas"
                  className="inline-flex h-12 items-center rounded-lg border border-ivory/25 bg-white/[0.04] px-6 text-xs font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:border-gold hover:bg-white/10"
                >
                  Explore Practice Areas
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Right: Dominant Partner Portrait + Floating Animated Widgets */}
          <div className="relative lg:col-span-6">
            <Reveal delay={0.18} className="relative mx-auto max-w-md lg:max-w-lg">
              <div className="relative h-[440px] w-full overflow-hidden rounded-2xl border border-gold/30 bg-[#12263d] shadow-[0_30px_80px_rgba(0,0,0,0.5)] sm:h-[500px]">
                <Image
                  src={attorneyPortraits.stf_victoria}
                  alt="Victoria Sterling — Founding Partner"
                  fill
                  priority
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#091626]/80 via-transparent to-transparent" />
              </div>

              {/* Top-Right Floating Resolution Rate Sparkline Widget */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:-top-5 sm:-right-8 z-20">
                <ResolutionStatsWidget />
              </div>

              {/* Bottom-Left Floating Dark Frosted Legal Quote Card */}
              <div className="mt-3 sm:mt-0 sm:absolute sm:bottom-6 sm:-left-10 z-20">
                <LegalQuoteWidget />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. 3 Overlapping Dark Navy Feature Pillars (Law Firm Ref 5/6 inspired) */}
      <section className="relative z-20 mx-auto -mt-8 max-w-[1440px] px-6 lg:px-12">
        <StaggerGrid className="grid gap-4 md:grid-cols-3">
          {pillars.map((p) => {
            const Icon = p.icon;
            return (
              <StaggerItem key={p.num}>
                <Link
                  href={p.href}
                  className="group flex h-full flex-col justify-between rounded-xl border border-ivory/10 bg-navy p-6 text-ivory shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-gold/50"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-gold/15 text-gold">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs text-ivory/40">
                      {p.num}
                    </span>
                  </div>
                  <div className="mt-5">
                    <h3 className="font-display text-2xl font-medium text-ivory">
                      {p.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-ivory/70">
                      {p.desc}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-gold">
                    Explore <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </section>

      {/* 3. H&W-Style Practice Areas 2-Column Editorial List */}
      <section className="py-14 lg:py-16">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-6 lg:grid-cols-12 lg:px-12">
          <Reveal className="lg:col-span-5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
              Practice Areas
            </span>
            <h2 className="mt-3 font-display text-4xl font-normal leading-[1.06] text-navy sm:text-5xl">
              Focused legal counsel for{" "}
              <span className="font-display-italic text-slate">complex</span>{" "}
              family matters.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate">
              Every matter is handled with discretion, financial rigor, and a
              clear strategy tailored to your family.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {legalCredentials.slice(0, 3).map((cred) => (
                <span
                  key={cred}
                  className="inline-flex items-center gap-1.5 rounded-md border border-border bg-white px-3 py-1 text-[11px] font-medium text-navy"
                >
                  <Award className="h-3 w-3 text-gold" />
                  {cred}
                </span>
              ))}
            </div>
          </Reveal>

          <div className="divide-y divide-border border-y border-border lg:col-span-7">
            {practiceAreas.map((pa, idx) => (
              <Link
                key={pa.slug}
                href={`/practice-areas/${pa.slug}`}
                className="group flex items-center justify-between gap-4 py-4 transition-colors hover:bg-white/60 px-2"
              >
                <div className="flex items-baseline gap-5">
                  <span className="font-mono text-xs text-gold">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <span className="font-display text-2xl font-medium text-navy transition-colors group-hover:text-gold">
                      {pa.name}
                    </span>
                    <p className="text-xs text-slate-light">{pa.tagline}</p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-slate-light transition-transform group-hover:translate-x-1.5 group-hover:text-navy" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. H&W / Juristo-Inspired Partners Portrait Grid */}
      <section className="border-y border-border bg-white py-14 lg:py-16">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
                Our Partners
              </span>
              <h2 className="mt-2 font-display text-4xl font-normal text-navy sm:text-5xl">
                Seasoned advocates.{" "}
                <span className="font-display-italic text-slate">
                  Human-centered
                </span>{" "}
                counsel.
              </h2>
            </div>
            <Link
              href="/attorneys"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-navy hover:text-gold"
            >
              Meet All Attorneys <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <StaggerGrid className="mt-8 grid gap-6 md:grid-cols-3">
            {leadAttorneys.map((attorney) => (
              <StaggerItem key={attorney.id}>
                <Link
                  href={`/attorneys/${slugify(attorney.name)}`}
                  className="group block overflow-hidden rounded-xl border border-border bg-[#FAF8F4] transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-xl"
                >
                  <div className="relative h-80 w-full overflow-hidden bg-ivory-dim">
                    <Image
                      src={attorneyPortraits[attorney.id]}
                      alt={attorney.name}
                      fill
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-center justify-between p-5">
                    <div>
                      <h3 className="font-display text-2xl font-medium text-navy">
                        {attorney.name}
                      </h3>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
                        {attorney.title}
                      </p>
                    </div>
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-white text-navy transition-colors group-hover:bg-navy group-hover:text-gold">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 5. H&W Results Band + Representative Outcomes */}
      <section className="bg-navy py-14 text-ivory lg:py-16">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="grid items-center gap-8 border-b border-ivory/15 pb-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
                Results
              </span>
              <h2 className="mt-2 font-display text-4xl font-normal">
                A record of{" "}
                <span className="font-display-italic text-gold">real</span>{" "}
                impact.
              </h2>
            </div>
            <div className="grid gap-6 sm:grid-cols-3 lg:col-span-8">
              {stats.slice(0, 3).map((s) => (
                <div
                  key={s.label}
                  className="border-l border-ivory/15 pl-6 first:border-l-0 first:pl-0 sm:first:border-l sm:first:pl-6"
                >
                  <p className="font-display text-4xl font-normal text-ivory sm:text-5xl">
                    <AnimatedCounter value={s.value} />
                  </p>
                  <p className="mt-1.5 text-xs font-medium text-gold">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <StaggerGrid className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {representativeOutcomes.map((item) => (
              <StaggerItem key={item.matter}>
                <div className="flex h-full flex-col justify-between rounded-xl border border-ivory/12 bg-white/[0.04] p-5">
                  <div>
                    <span className="inline-block rounded-md bg-gold/15 px-2.5 py-1 text-[10.5px] font-semibold text-gold">
                      {item.outcome}
                    </span>
                    <h3 className="mt-3 font-display text-xl font-medium text-ivory">
                      {item.matter}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-ivory/70">
                      {item.summary}
                    </p>
                  </div>
                  <p className="mt-4 text-[10px] uppercase tracking-[0.16em] text-ivory/45">
                    {item.jurisdiction}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 6. H&W Testimonial Split + Interactive FAQ */}
      <section className="bg-[#FAF8F4] py-14 lg:py-16">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-6 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-border bg-white p-8 shadow-xs">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
                Client Perspective
              </span>
              <blockquote className="mt-4 font-display text-3xl font-normal leading-snug text-navy">
                &ldquo;{testimonials[0].quote}&rdquo;
              </blockquote>
              <div className="mt-6 border-t border-border pt-4">
                <p className="text-sm font-semibold text-navy">
                  {testimonials[0].name}
                </p>
                <p className="text-xs text-slate-light">
                  {testimonials[0].caseType}
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-border bg-white p-5">
              <p className="flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-gold">
                <MapPin className="h-3.5 w-3.5" />
                Bay Area Courts Served
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {jurisdictionsServed.map((county) => (
                  <span
                    key={county}
                    className="rounded-md border border-border bg-[#FAF8F4] px-2.5 py-1 text-[11px] font-medium text-navy"
                  >
                    {county}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
              Common Questions
            </span>
            <h2 className="mt-2 font-display text-4xl font-normal text-navy">
              Clarity before your{" "}
              <span className="font-display-italic text-gold">first</span>{" "}
              consultation.
            </h2>
            <div className="mt-6">
              <FaqAccordion />
            </div>
          </div>
        </div>
      </section>

      {/* 7. H&W-Inspired Dark Navy Consultation Banner */}
      <section className="border-t border-ivory/10 bg-[#0B1726] py-14 text-ivory">
        <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-6 lg:grid-cols-12 lg:px-12">
          <div className="relative h-64 overflow-hidden rounded-2xl border border-ivory/15 lg:col-span-5">
            <Image
              src={editorialImages.consultation}
              alt="Private consultation suite"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-navy/40" />
          </div>
          <div className="lg:col-span-7">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
              Private Consultation
            </span>
            <h2 className="mt-2 font-display text-4xl font-normal sm:text-5xl">
              Book a{" "}
              <span className="font-display-italic text-gold">
                confidential
              </span>{" "}
              consultation.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-ivory/75">
              Select your legal matter, review your preferred attorney&apos;s
              availability, and confirm your details online — or use our
              text-only Intake Chat in the corner whenever you&apos;re ready.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/consult"
                className="group inline-flex h-12 items-center gap-3 rounded-lg bg-gold px-6 text-xs font-semibold uppercase tracking-[0.14em] text-navy transition-colors hover:bg-gold-soft"
              >
                <span>Schedule Consultation</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-12 items-center rounded-lg border border-ivory/25 px-6 text-xs font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-white/10"
              >
                Send Direct Inquiry
              </Link>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
