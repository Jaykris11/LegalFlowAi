import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Scale,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import { practiceAreas, staffProfiles } from "@/lib/data/seed";
import {
  stats,
  whyChooseUs,
  testimonials,
  editorialImages,
  attorneyPortraits,
} from "@/lib/data/site";
import { SiteShell } from "@/components/site/site-shell";
import { slugify } from "@/lib/utils";

const featuredCards = [
  {
    num: "01",
    title: "Divorce & Property Division",
    subtitle: "Discreet, strategic asset protection and equitable resolution.",
    href: "/practice-areas/divorce-separation",
    image: editorialImages.hero,
  },
  {
    num: "02",
    title: "Child Custody & Support",
    subtitle: "Thoughtful parenting plans centered on your children’s stability.",
    href: "/practice-areas/child-custody",
    image: editorialImages.consultation,
  },
  {
    num: "03",
    title: "Mediation & Private Counsel",
    subtitle: "Collaborative agreements designed to preserve peace and privacy.",
    href: "/practice-areas/parenting-arrangements",
    image: editorialImages.mediation,
  },
];

const steps = [
  {
    num: "01",
    title: "Select your matter",
    body: "Choose the practice area and preferred attorney that best align with your family’s goals.",
  },
  {
    num: "02",
    title: "Reserve your time",
    body: "Pick a confidential 45-minute video or San Francisco office session directly from live availability.",
  },
  {
    num: "03",
    title: "Move forward with clarity",
    body: "Meet your counsel prepared. Receive a plain-language roadmap and secure portal access.",
  },
];

export default function HomePage() {
  const leadAttorneys = staffProfiles.filter((s) => attorneyPortraits[s.id]);

  return (
    <SiteShell>
      {/* Full-bleed Rounded Editorial Hero */}
      <section className="pt-3 pb-12 lg:pt-4 lg:pb-16">
        <div className="container-lf">
          <div className="relative overflow-hidden rounded-[2rem] bg-navy shadow-[0_24px_60px_rgba(14,28,43,0.14)]">
            <Image
              src={editorialImages.hero}
              alt="Sterling & Associates San Francisco law sanctuary"
              fill
              priority
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/65 to-navy/35" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-transparent to-navy/30" />

            <div className="relative z-10 px-7 pt-14 pb-10 sm:px-12 sm:pt-20 lg:px-16 lg:pt-24">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-ivory backdrop-blur-md">
                  <Scale className="h-3.5 w-3.5 text-gold" />
                  San Francisco · Private Family Law
                </span>

                <h1 className="mt-7 font-display text-5xl font-normal leading-[0.98] tracking-tight text-ivory sm:text-6xl lg:text-7xl">
                  Clarity{" "}
                  <span className="font-display-italic text-gold">without</span>
                  <br />
                  Compromise.
                </h1>

                <p className="mt-6 max-w-lg text-base leading-relaxed text-ivory/80 sm:text-lg">
                  Sterling &amp; Associates pairs decades of California family law
                  mastery with calm, bespoke representation — protecting your
                  family, assets, and peace of mind.
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-3.5">
                  <Link
                    href="/consult"
                    className="group inline-flex h-12 items-center gap-3 rounded-full bg-ivory pl-6 pr-2 text-sm font-semibold text-navy shadow-lg transition-all duration-200 hover:bg-gold"
                  >
                    <span>Book Private Consultation</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-navy text-ivory transition-transform duration-200 group-hover:scale-105">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </Link>
                  <Link
                    href="/practice-areas"
                    className="inline-flex h-12 items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 text-sm font-medium text-ivory backdrop-blur-md transition-colors hover:bg-white/20"
                  >
                    Explore Practice Areas
                  </Link>
                </div>
              </div>

              {/* Bottom Frosted Glass Stats Bar */}
              <div className="mt-14 grid grid-cols-2 gap-4 rounded-2xl border border-white/15 bg-navy/55 p-5 backdrop-blur-xl sm:grid-cols-4 sm:gap-6 sm:p-6">
                {stats.map((s) => (
                  <div key={s.label} className="border-l border-white/15 pl-4 first:border-l-0 first:pl-0">
                    <p className="font-display text-3xl font-semibold text-gold sm:text-4xl">
                      {s.value}
                    </p>
                    <p className="mt-1 text-xs leading-snug text-ivory/75">
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial 3-Card Showcase (HAVEN / Elsewhere inspired) */}
      <section className="py-12 lg:py-20">
        <div className="container-lf">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="eyebrow-pill">Our Practice</span>
              <h2 className="mt-4 font-display text-4xl font-normal leading-[1.06] text-navy sm:text-5xl">
                Curated counsel{" "}
                <span className="font-display-italic text-slate">for</span>{" "}
                life&apos;s pivotal transitions.
              </h2>
            </div>
            <Link
              href="/practice-areas"
              className="group inline-flex items-center gap-2 rounded-full border border-border bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-navy transition-colors hover:border-gold"
            >
              All 7 Practice Areas
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featuredCards.map((card) => (
              <Link
                key={card.num}
                href={card.href}
                className="group relative flex h-[410px] flex-col justify-between overflow-hidden rounded-[1.75rem] bg-navy p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/40 to-navy/20" />

                <div className="relative z-10 flex items-center justify-between">
                  <span className="rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[11px] font-semibold tracking-[0.18em] text-ivory backdrop-blur-md">
                    {card.num}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-ivory backdrop-blur-md transition-colors group-hover:bg-gold group-hover:text-navy">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>

                <div className="relative z-10">
                  <h3 className="font-display text-2xl font-medium text-ivory sm:text-[26px]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ivory/75">
                    {card.subtitle}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          {/* Complete Practice Areas Pill Strip */}
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {practiceAreas.slice(0, 4).map((pa, idx) => (
              <Link
                key={pa.slug}
                href={`/practice-areas/${pa.slug}`}
                className="group flex items-center justify-between rounded-2xl border border-border bg-card px-5 py-4 transition-all hover:border-gold/60 hover:shadow-sm"
              >
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                    0{idx + 1}
                  </span>
                  <p className="mt-0.5 font-display text-lg font-medium text-navy">
                    {pa.name}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-light transition-transform group-hover:translate-x-1 group-hover:text-navy" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works — Elsewhere inspired 3-column numbered editorial */}
      <section className="border-y border-border bg-ivory-dim/55 py-16 lg:py-24">
        <div className="container-lf">
          <div className="max-w-xl">
            <span className="eyebrow-pill">The Process</span>
            <h2 className="mt-4 font-display text-4xl font-normal text-navy sm:text-5xl">
              How it <span className="font-display-italic">works.</span>
            </h2>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.num} className="border-t border-navy/20 pt-6">
                <span className="text-xs font-semibold tracking-[0.2em] text-gold">
                  {s.num}
                </span>
                <h3 className="mt-3 font-display text-2xl font-medium text-navy">
                  {s.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate">
                  {s.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <Link
              href="/consult"
              className="group inline-flex h-11 items-center gap-3 rounded-full bg-navy pl-6 pr-2 text-sm font-semibold text-ivory transition-colors hover:bg-navy-800"
            >
              <span>Start Your Consultation</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gold text-navy transition-transform group-hover:scale-105">
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Sterling & Associates + Editorial Photo */}
      <section className="py-16 lg:py-24">
        <div className="container-lf grid items-center gap-12 lg:grid-cols-12">
          <div className="relative h-[460px] overflow-hidden rounded-[2rem] lg:col-span-5">
            <Image
              src={editorialImages.consultation}
              alt="Private legal consultation room"
              fill
              className="object-cover"
            />
            <div className="absolute inset-x-5 bottom-5 rounded-2xl border border-white/20 bg-navy/75 p-5 text-ivory backdrop-blur-xl">
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5 font-medium">
                  <Sparkles className="h-3.5 w-3.5 text-gold" />
                  LegalFlow AI Concierge
                </span>
                <span className="rounded-full bg-gold/20 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-gold">
                  24/7 Active
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-ivory/80">
                Instant confidential intake, document readiness, and live
                attorney scheduling around your calendar.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="eyebrow-pill">Why Sterling</span>
            <h2 className="mt-4 font-display text-4xl font-normal leading-[1.08] text-navy sm:text-5xl">
              Thoughtful strategy,{" "}
              <span className="font-display-italic text-slate">human</span>{" "}
              discretion.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate">
              Every family matter is deeply personal. We combine calm,
              mediation-first advocacy with modern client technology so you
              always feel informed and supported.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {whyChooseUs.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-border bg-card p-5 transition-all hover:border-gold/50"
                >
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-gold" />
                    <h3 className="font-display text-xl font-medium text-navy">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-light">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Meet Our Attorneys with Editorial Portraits */}
      <section className="border-t border-border bg-white/50 py-16 lg:py-24">
        <div className="container-lf">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="eyebrow-pill">Leadership</span>
              <h2 className="mt-4 font-display text-4xl font-normal text-navy sm:text-5xl">
                Meet your{" "}
                <span className="font-display-italic">counsel.</span>
              </h2>
            </div>
            <Link
              href="/attorneys"
              className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-gold"
            >
              View all attorneys
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {leadAttorneys.map((attorney) => (
              <Link
                key={attorney.id}
                href={`/attorneys/${slugify(attorney.name)}`}
                className="group overflow-hidden rounded-[1.75rem] border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-xl"
              >
                <div className="relative h-80 w-full overflow-hidden bg-ivory-dim">
                  <Image
                    src={attorneyPortraits[attorney.id]}
                    alt={attorney.name}
                    fill
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-2xl font-medium text-navy">
                      {attorney.name}
                    </h3>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-navy transition-colors group-hover:border-gold group-hover:bg-gold">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
                    {attorney.title}
                  </p>
                  <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-slate">
                    {attorney.bio}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Client Reflections */}
      <section className="py-16 lg:py-20">
        <div className="container-lf">
          <div className="text-center">
            <span className="eyebrow-pill">Client Reflections</span>
            <h2 className="mt-4 font-display text-4xl font-normal text-navy">
              Trusted by{" "}
              <span className="font-display-italic">1,200+</span> families.
            </h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="flex flex-col justify-between rounded-2xl border border-border bg-card p-7"
              >
                <div>
                  <div className="flex gap-1 text-gold">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-gold" />
                    ))}
                  </div>
                  <p className="mt-4 font-display text-xl leading-snug text-navy">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-6 border-t border-border pt-4">
                  <p className="text-sm font-semibold text-navy">{t.name}</p>
                  <p className="text-xs text-slate-light">{t.caseType}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full-bleed Photo-Backed Booking CTA (Elsewhere inspired) */}
      <section className="pb-6">
        <div className="container-lf">
          <div className="relative overflow-hidden rounded-[2rem] bg-navy p-8 text-ivory sm:p-14 lg:p-16">
            <Image
              src={editorialImages.mediation}
              alt="Peaceful sanctuary courtyard"
              fill
              className="object-cover opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/85 to-navy/70" />

            <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Confidential Consultation
                </span>
                <h2 className="mt-4 font-display text-4xl font-normal leading-[1.02] text-ivory sm:text-5xl lg:text-6xl">
                  Plan your{" "}
                  <span className="font-display-italic text-gold">next</span>{" "}
                  chapter.
                </h2>
                <p className="mt-4 max-w-lg text-base leading-relaxed text-ivory/75">
                  Reserve a private 45-minute session with one of our family law
                  attorneys, or speak with our 24/7 AI receptionist for
                  immediate guidance.
                </p>
              </div>
              <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
                <Link
                  href="/consult"
                  className="group inline-flex h-13 w-full items-center justify-between gap-4 rounded-full bg-ivory pl-6 pr-2 text-sm font-semibold text-navy shadow-xl transition-all hover:bg-gold sm:w-auto"
                >
                  <span>Reserve Your Consultation</span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy text-ivory transition-transform group-hover:scale-105">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex h-11 w-full items-center justify-center rounded-full border border-white/20 bg-white/10 px-6 text-xs font-semibold uppercase tracking-[0.16em] text-ivory backdrop-blur-md transition-colors hover:bg-white/20 sm:w-auto"
                >
                  Send a Direct Message
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
