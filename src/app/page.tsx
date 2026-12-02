import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Scale,
  ShieldCheck,
  HeartHandshake,
  Sparkles,
  Clock3,
  FileText,
  Award,
  MapPin,
} from "lucide-react";
import { practiceAreas, staffProfiles } from "@/lib/data/seed";
import {
  stats,
  whyChooseUs,
  editorialImages,
  attorneyPortraits,
  legalCredentials,
  representativeOutcomes,
  jurisdictionsServed,
} from "@/lib/data/site";
import { SiteShell } from "@/components/site/site-shell";
import { HeroAmbientCanvas } from "@/components/motion/hero-ambient-canvas";
import { OpeningStatement } from "@/components/motion/opening-statement";
import {
  Reveal,
  MaskedLine,
  StaggerGrid,
  StaggerItem,
  AnimatedCounter,
  RotatingSeal,
} from "@/components/motion/reveal";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { slugify } from "@/lib/utils";

const practiceCards = [
  {
    title: "Divorce & Separation",
    desc: "Strategic, discreet representation for complex transitions.",
    href: "/practice-areas/divorce-separation",
    image: editorialImages.hero,
    icon: Scale,
  },
  {
    title: "Child Custody",
    desc: "Parenting plans centered on your children’s stability.",
    href: "/practice-areas/child-custody",
    image: editorialImages.consultation,
    icon: HeartHandshake,
  },
  {
    title: "Property Division",
    desc: "Equitable valuation and protection of marital estates.",
    href: "/practice-areas/property-division",
    image: editorialImages.mediation,
    icon: FileText,
  },
  {
    title: "Protective Orders",
    desc: "Urgent, trauma-informed counsel when safety comes first.",
    href: "/practice-areas/domestic-violence",
    image: editorialImages.hero,
    icon: ShieldCheck,
  },
];

export default function HomePage() {
  const leadAttorneys = staffProfiles.filter((s) => attorneyPortraits[s.id]);

  return (
    <SiteShell>
      <OpeningStatement />
      {/* 1. Full-Bleed 100vw Hero with Three.js Architectural Equilibrium */}
      <section className="relative flex min-h-[84vh] w-full flex-col justify-between overflow-hidden bg-navy text-ivory">
        <Image
          src={editorialImages.hero}
          alt="Sterling & Associates San Francisco law sanctuary"
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/92 via-navy/60 to-navy/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-transparent to-navy/35" />

        {/* Subtle Three.js WebGL Ambient Equilibrium Sculpture */}
        <HeroAmbientCanvas />

        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-6 py-12 lg:px-12 lg:py-14">
          <div className="flex items-start justify-between">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-ivory backdrop-blur-md">
              <Scale className="h-3.5 w-3.5 text-gold" />
              San Francisco · California Family Law
            </span>

            {/* Slowly Rotating Editorial Law Firm Seal */}
            <div className="relative hidden h-24 w-24 items-center justify-center sm:flex">
              <RotatingSeal className="absolute inset-0 rounded-full border border-dashed border-gold/50" >
                <span className="sr-only">Rotating Seal</span>
              </RotatingSeal>
              <div className="flex h-20 w-20 flex-col items-center justify-center rounded-full border border-white/25 bg-navy/60 text-center backdrop-blur-md">
                <Scale className="h-3.5 w-3.5 text-gold" />
                <span className="mt-1 text-[8px] font-semibold uppercase tracking-[0.2em] text-ivory/90">
                  Est. 1998
                </span>
                <span className="text-[7.5px] uppercase tracking-[0.16em] text-gold">
                  Bay Area
                </span>
              </div>
            </div>
          </div>

          <div className="my-auto max-w-3xl py-8">
            <h1 className="font-display text-5xl font-normal leading-[0.96] tracking-tight text-ivory sm:text-7xl lg:text-[5.25rem]">
              <MaskedLine delay={0.1}>
                Clarity is{" "}
                <span className="font-display-italic text-gold">
                  not a luxury.
                </span>
              </MaskedLine>
              <MaskedLine delay={0.22}>It&apos;s home.</MaskedLine>
            </h1>
            <Reveal delay={0.32}>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-ivory/80 sm:text-lg">
                We guide families through divorce, custody, and high-net-worth
                asset division with calm, mediation-first counsel and 24/7 AI
                intake clarity.
              </p>
            </Reveal>
            <Reveal delay={0.4}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/consult"
                  className="group inline-flex h-12 items-center gap-3 rounded-full bg-ivory pl-6 pr-2 text-sm font-semibold text-navy shadow-xl transition-all hover:bg-gold"
                >
                  <span>Book Private Consultation</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-navy text-ivory transition-transform group-hover:translate-x-0.5 group-hover:scale-105">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
                <Link
                  href="/practice-areas"
                  className="inline-flex h-12 items-center rounded-full border border-white/25 bg-white/10 px-6 text-sm font-medium text-ivory backdrop-blur-md transition-colors hover:bg-white/20"
                >
                  Explore Practice Areas
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Bottom Frosted Feature Pills */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5">
            <div className="flex flex-wrap gap-2.5">
              {[
                { icon: Clock3, text: "45-Min Private Sessions" },
                { icon: Sparkles, text: "24/7 AI Concierge" },
                { icon: ShieldCheck, text: "Attorney-Client Discretion" },
              ].map((pill) => (
                <span
                  key={pill.text}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-navy/55 px-4 py-1.5 text-xs font-medium text-ivory/90 backdrop-blur-md"
                >
                  <pill.icon className="h-3.5 w-3.5 text-gold" />
                  {pill.text}
                </span>
              ))}
            </div>
            <span className="text-[11px] uppercase tracking-[0.2em] text-ivory/60">
              Scroll to explore ↓
            </span>
          </div>
        </div>
      </section>

      {/* Bar Admissions & Legal Recognition Strip */}
      <section className="border-b border-border bg-white/80 py-4">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-6 lg:px-12">
          <span className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">
            <Award className="h-3.5 w-3.5" />
            Admissions &amp; Recognition
          </span>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
            {legalCredentials.map((cred) => (
              <span
                key={cred}
                className="font-display text-sm font-medium tracking-wide text-navy/80 sm:text-base"
              >
                {cred}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Zero-Gap 50/50 Split-Screen */}
      <section className="grid w-full lg:grid-cols-2">
        <Reveal className="flex flex-col justify-between bg-ivory px-6 py-12 sm:px-12 lg:px-16 lg:py-16">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
              Our Approach
            </span>
            <h2 className="mt-3 font-display text-4xl font-normal leading-[1.04] text-navy sm:text-5xl">
              Rooted in empathy,{" "}
              <span className="font-display-italic text-slate">
                driven by precision.
              </span>
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-slate sm:text-base">
              We combine decades of California family law experience with calm,
              client-centered technology to protect your family&apos;s peace and
              long-term stability.
            </p>
          </div>

          <div className="mt-10 grid gap-6 border-t border-border pt-8 sm:grid-cols-3">
            {whyChooseUs.slice(0, 3).map((item) => (
              <div key={item.title}>
                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-white text-navy">
                  <Sparkles className="h-4 w-4 text-gold" />
                </div>
                <h3 className="mt-3 font-display text-xl font-medium text-navy">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-light">
                  {item.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-navy hover:text-gold"
            >
              Learn more about our approach
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Reveal>

        <div className="relative flex min-h-[420px] items-end justify-end overflow-hidden bg-navy p-8 sm:p-12 lg:min-h-[540px] lg:p-16">
          <Image
            src={editorialImages.mediation}
            alt="Architectural mediation courtyard"
            fill
            className="object-cover transition-transform duration-1000 hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/40 to-navy/20" />
          <Reveal delay={0.1} className="relative z-10 max-w-sm text-right text-ivory">
            <h3 className="font-display text-4xl font-normal leading-[1.04] sm:text-5xl">
              Calm counsel.
              <br />
              <span className="font-display-italic text-gold">
                Decisive results.
              </span>
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ivory/80">
              Every agreement crafted with foresight. Every voice heard with
              respect.
            </p>
            <Link
              href="/consult"
              className="mt-6 inline-flex h-11 items-center gap-3 rounded-full border border-white/30 bg-navy/60 pl-5 pr-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-ivory backdrop-blur-md transition-colors hover:border-gold hover:bg-gold hover:text-navy"
            >
              <span>Schedule Session</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ivory text-navy">
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 3. Full-Width Deep Obsidian-Navy Impact Band with Animated Counters */}
      <section className="w-full bg-navy text-ivory">
        <div className="mx-auto grid max-w-[1440px] items-center gap-8 px-6 py-12 lg:grid-cols-12 lg:px-12 lg:py-14">
          <div className="lg:col-span-4">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
              Our Impact
            </span>
            <h2 className="mt-2 font-display text-4xl font-normal leading-[1.04]">
              Real numbers.
              <br />
              <span className="font-display-italic text-gold">Real change.</span>
            </h2>
            <Link
              href="/practice-areas"
              className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-ivory/80 underline-offset-4 hover:text-gold hover:underline"
            >
              Explore all practice areas <ArrowRight className="h-3.5 w-3.5" />
            </Link>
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
                <p className="mt-1.5 text-xs font-medium text-gold">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Dense 4-Column Practice Cards */}
      <section className="bg-white/60 py-12 lg:py-14">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="eyebrow-pill">Practice Areas</span>
              <h2 className="mt-3 font-display text-4xl font-normal text-navy sm:text-5xl">
                Find the{" "}
                <span className="font-display-italic text-gold">right</span>{" "}
                counsel.
              </h2>
            </div>
            <Link
              href="/practice-areas"
              className="inline-flex h-10 items-center gap-2 rounded-full border border-border bg-ivory px-5 text-xs font-semibold uppercase tracking-[0.14em] text-navy transition-colors hover:border-gold"
            >
              View All 7 Areas <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Reveal>

          <StaggerGrid className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {practiceCards.map((card) => {
              const Icon = card.icon;
              return (
                <StaggerItem key={card.title}>
                  <Link
                    href={card.href}
                    className="group relative flex h-80 flex-col justify-between overflow-hidden rounded-[1.5rem] bg-navy p-5 text-ivory shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
                  >
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/40 to-navy/25" />

                    <div className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/15 backdrop-blur-md">
                      <Icon className="h-4 w-4 text-gold" />
                    </div>

                    <div className="relative z-10 flex items-end justify-between gap-3">
                      <div>
                        <h3 className="font-display text-2xl font-medium leading-tight">
                          {card.title}
                        </h3>
                        <p className="mt-1 text-xs leading-snug text-ivory/75">
                          {card.desc}
                        </p>
                      </div>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ivory text-navy transition-transform group-hover:scale-105 group-hover:bg-gold">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerGrid>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {practiceAreas.slice(2, 5).map((pa) => (
              <Link
                key={pa.slug}
                href={`/practice-areas/${pa.slug}`}
                className="flex items-center justify-between rounded-2xl border border-border bg-card px-5 py-3.5 text-sm font-medium text-navy transition-all hover:border-gold hover:shadow-xs"
              >
                <span className="font-display text-lg">{pa.name}</span>
                <ArrowRight className="h-4 w-4 text-gold" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Representative Case Outcomes (Authoritative Law Firm Ledger) */}
      <section className="border-t border-border bg-ivory py-12 lg:py-16">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="eyebrow-pill">Representative Matters</span>
              <h2 className="mt-3 font-display text-4xl font-normal text-navy sm:text-5xl">
                Proven{" "}
                <span className="font-display-italic text-gold">results</span>{" "}
                across California.
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-slate-light">
              Illustrative demonstration outcomes. Prior results do not
              guarantee a similar outcome in future matters.
            </p>
          </Reveal>

          <StaggerGrid className="mt-8 grid gap-4 md:grid-cols-2">
            {representativeOutcomes.map((item, i) => (
              <StaggerItem key={item.matter}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-border bg-card p-6 transition-all hover:border-gold/60 hover:shadow-md">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-light">
                        0{i + 1} · {item.jurisdiction}
                      </span>
                      <span className="rounded-full bg-gold/15 px-3 py-1 text-[11px] font-semibold text-[#8a6d2f]">
                        {item.outcome}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-2xl font-medium text-navy">
                      {item.matter}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate">
                      {item.summary}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 6. Editorial Counsel Spotlight */}
      <section className="border-y border-border bg-ivory-dim/65 py-12 lg:py-16">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-navy/15 pb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate">
            <span>Sterling &amp; Associates, Est. 1998</span>
            <span>[ Our Counsel ]</span>
            <span>(01) San Francisco</span>
          </div>

          <Reveal className="mt-8 text-center">
            <h2 className="font-display text-4xl font-normal uppercase tracking-wide text-navy sm:text-6xl">
              Trusted{" "}
              <span className="font-display-italic lowercase text-gold">
                family
              </span>{" "}
              Counsel
            </h2>
          </Reveal>

          <StaggerGrid className="mt-8 grid gap-5 md:grid-cols-3">
            {leadAttorneys.map((attorney) => (
              <StaggerItem key={attorney.id}>
                <Link
                  href={`/attorneys/${slugify(attorney.name)}`}
                  className="group block overflow-hidden rounded-[1.5rem] border border-border bg-card transition-all hover:-translate-y-1.5 hover:border-gold/60 hover:shadow-lg"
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
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-navy transition-colors group-hover:border-gold group-hover:bg-gold">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 7. Legal FAQ Accordion & Bay Area Jurisdictions */}
      <section className="bg-white/70 py-12 lg:py-16">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-6 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-4">
            <span className="eyebrow-pill">Common Questions</span>
            <h2 className="mt-4 font-display text-4xl font-normal leading-[1.06] text-navy">
              Clarity before{" "}
              <span className="font-display-italic text-gold">your</span> first
              call.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate">
              Direct answers on California family law timelines, support
              calculations, and what to expect in your initial consultation.
            </p>

            <div className="mt-7 rounded-2xl border border-border bg-ivory/70 p-5">
              <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                <MapPin className="h-3.5 w-3.5" />
                Bay Area Courts Served
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {jurisdictionsServed.map((county) => (
                  <span
                    key={county}
                    className="rounded-full border border-border bg-white px-3 py-1 text-[11px] font-medium text-navy"
                  >
                    {county}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <FaqAccordion />
          </div>
        </div>
      </section>

      {/* 8. Zero-Gap 50/50 Quote & Consultation CTA */}
      <section className="grid w-full lg:grid-cols-2">
        <Reveal className="flex flex-col justify-center bg-ivory px-6 py-12 sm:px-12 lg:px-16 lg:py-16">
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
            Begin Your Chapter
          </span>
          <h2 className="mt-3 font-display text-4xl font-normal leading-[1.04] text-navy sm:text-5xl">
            Together,{" "}
            <span className="font-display-italic text-slate">
              we can protect
            </span>
            <br />
            your family&apos;s future.
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-slate">
            Reserve a confidential 45-minute consultation with our San Francisco
            team — in person, by video, or by phone.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/consult"
              className="group inline-flex h-12 items-center gap-3 rounded-full bg-navy pl-6 pr-2 text-sm font-semibold text-ivory transition-colors hover:bg-navy-800"
            >
              <span>Book Consultation</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold text-navy transition-transform group-hover:scale-105">
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-12 items-center rounded-full border border-border bg-white px-6 text-sm font-medium text-navy transition-colors hover:border-gold"
            >
              Contact Intake
            </Link>
          </div>
        </Reveal>

        <div className="relative flex min-h-[360px] items-center justify-center overflow-hidden bg-navy p-8 text-center text-ivory sm:p-12 lg:p-16">
          <Image
            src={editorialImages.consultation}
            alt="Consultation sanctuary"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-navy/65" />
          <Reveal delay={0.1} className="relative z-10 max-w-md">
            <p className="font-display text-3xl font-normal leading-snug sm:text-4xl">
              &ldquo;The calmest path forward begins with a single{" "}
              <span className="font-display-italic text-gold">honest</span>{" "}
              conversation.&rdquo;
            </p>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-ivory/75">
              — Victoria Sterling, Founding Partner
            </p>
          </Reveal>
        </div>
      </section>
    </SiteShell>
  );
}
