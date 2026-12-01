import Link from "next/link";
import {
  HeartHandshake,
  ArrowRight,
  CheckCircle2,
  Scale,
  ShieldCheck,
  Gavel,
  Users,
} from "lucide-react";
import { practiceAreas } from "@/lib/data/seed";
import { stats, whyChooseUs } from "@/lib/data/site";
import { SiteShell } from "@/components/site/site-shell";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <SiteShell>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="container-lf relative py-16 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="eyebrow inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3 py-1">
                <HeartHandshake className="h-3.5 w-3.5" />
                Compassionate family law
              </span>
              <h1 className="mt-6 text-4xl font-semibold leading-[1.08] text-navy sm:text-5xl lg:text-6xl">
                Peace of mind in your family&apos;s{" "}
                <span className="relative text-navy">
                  future
                  <svg
                    className="absolute -bottom-2 left-0 h-3 w-full text-gold"
                    viewBox="0 0 100 12"
                    preserveAspectRatio="none"
                    aria-hidden
                  >
                    <path
                      d="M0 6 C25 2, 75 10, 100 5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate">
                Sterling &amp; Associates provides experienced, empathetic
                representation for divorce, custody, support, and property
                matters — so you can focus on what matters most: your
                family.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button size="lg" variant="gold" asChild>
                  <Link href="/consult">
                    Book a Consultation
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/practice-areas">
                    Explore Practice Areas
                  </Link>
                </Button>
              </div>
              <div className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-border pt-8">
                {[
                  { value: "25+", label: "Years of family law experience" },
                  { value: "1,200+", label: "Families helped" },
                  { value: "96%", label: "Client satisfaction rate" },
                ].map((s) => (
                  <div key={s.label}>
                    <p className="font-display text-2xl font-semibold text-navy">
                      {s.value}
                    </p>
                    <p className="mt-1 text-xs leading-snug text-slate-light">
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative hidden lg:block">
              <div className="relative mx-auto max-w-md border-t-2 border-gold pt-6">
                <div className="rounded-2xl bg-card p-8 shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-navy text-gold">
                      <Scale className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-display font-semibold text-navy">
                        Sterling &amp; Associates
                      </p>
                      <p className="text-xs text-slate-light">
                        Client intake powered by AI
                      </p>
                    </div>
                  </div>
                  <div className="mt-6 space-y-3">
                    {[
                      "Voice & AI intake",
                      "Instant categorization",
                      "Secure document upload",
                      "Automated reminders",
                      "Conscious engagement",
                    ].map((feature) => (
                      <div
                        key={feature}
                        className="flex items-center gap-2.5 rounded-lg border border-border bg-ivory/50 px-3 py-2.5"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
                        <span className="text-sm text-navy">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 rounded-lg bg-navy p-4 text-ivory">
                    <div className="flex items-center justify-between text-xs">
                      <span>Conscious Engagement Index</span>
                      <span className="font-semibold text-gold">High</span>
                    </div>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ivory/15">
                      <div className="h-full w-[85%] rounded-full bg-gold" />
                    </div>
                    <p className="mt-2 text-[10px] text-ivory/60">
                      Our client-centered approach reduces conflict and improves
                      outcomes.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats band */}
      <section className="border-b border-border bg-navy text-ivory">
        <div className="container-lf grid grid-cols-2 gap-6 py-10 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="font-display text-3xl font-semibold text-gold">
                {s.value}
              </p>
              <p className="mt-1 text-sm text-ivory/70">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Practice areas */}
      <section className="py-16 lg:py-24">
        <div className="container-lf">
          <div className="max-w-2xl">
            <span className="eyebrow">Practice Areas</span>
            <h2 className="mt-3 text-3xl font-semibold text-navy sm:text-4xl">
              Expert guidance for every family matter
            </h2>
            <p className="mt-4 text-slate">
              We handle the full spectrum of family law, with a focus on
              resolution and preserving relationships wherever possible.
            </p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {practiceAreas.map((pa: { slug: string; name: string; icon: string; tagline: string }) => {
              const Icon = iconFor(pa.icon);
              return (
                <Link
                  key={pa.slug}
                  href={`/practice-areas/${pa.slug}`}
                  className="group flex flex-col rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/40 hover:shadow-lg"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-navy/5 text-navy transition-colors group-hover:bg-gold group-hover:text-navy">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold text-navy">
                    {pa.name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-light">
                    {pa.tagline}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-navy">
                    Learn more
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* About teaser */}
      <section className="border-y border-border bg-ivory/60 py-16 lg:py-24">
        <div className="container-lf grid items-center gap-12 lg:grid-cols-2">
          <div className="relative">
            <div className="flex h-72 w-72 flex-col items-center justify-center rounded-2xl bg-navy text-ivory shadow-xl lg:h-96 lg:w-96">
              <Gavel className="h-16 w-16 text-gold/80" />
              <p className="mt-4 font-display text-center text-xl font-semibold">
                Serving with integrity for over 25 years
              </p>
              <p className="mt-2 text-xs uppercase tracking-[0.2em] text-gold">
                Founded in 1998
              </p>
            </div>
          </div>
          <div>
            <span className="eyebrow">About the Firm</span>
            <h2 className="mt-3 text-3xl font-semibold text-navy sm:text-4xl">
              Where experience meets genuine care
            </h2>
            <p className="mt-5 text-slate">
              Sterling &amp; Associates was founded on a simple belief: family
              matters deserve a firm that combines sharp legal strategy with
              human empathy. Today we help families across the Bay Area
              navigate life&apos;s most difficult transitions.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Verified board-certified family law specialists",
                "Mediation-first approach to reduce conflict",
                "Dedicated paralegal support on every case",
                "Secure client portal with document access",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-navy">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button variant="outline" asChild>
                <Link href="/about">
                  Meet the Firm
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="py-16 lg:py-24">
        <div className="container-lf">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Why Sterling &amp; Associates</span>
            <h2 className="mt-3 text-3xl font-semibold text-navy sm:text-4xl">
              A client-centered approach to family law
            </h2>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {whyChooseUs.map((item) => {
              const Icon = iconFor(item.icon);
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-border bg-card p-6"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-gold/15 text-navy">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-light">
                    {item.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-24">
        <div className="container-lf">
          <div className="overflow-hidden rounded-2xl bg-navy px-8 py-14 text-center text-ivory lg:px-16">
            <ShieldCheck className="mx-auto h-10 w-10 text-gold" />
            <h2 className="mx-auto mt-4 max-w-xl font-display text-3xl font-semibold sm:text-4xl">
              Take the first step with confidence
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-ivory/70">
              Book a confidential consultation with our team. We&apos;ll listen,
              explain your options, and help you build a clear plan.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button size="lg" variant="gold" asChild>
                <Link href="/consult">
                  Book a Consultation
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-ivory/30 text-ivory hover:bg-ivory/10 hover:text-ivory"
                asChild
              >
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

function iconFor(icon: string) {
  switch (icon) {
    case "scale":
      return Scale;
    case "shield":
      return ShieldCheck;
    case "heart":
      return HeartHandshake;
    case "users":
      return Users;
    default:
      return CheckCircle2;
  }
}