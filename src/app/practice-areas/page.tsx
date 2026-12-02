import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Clock3, FileCheck2, Scale, Shield, Clock, FileText, Home } from "lucide-react";
import { practiceAreas } from "@/lib/data/seed";
import { practiceAreaIcons } from "@/lib/data/site";
import { SiteShell } from "@/components/site/site-shell";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  scale: Scale,
  shield: Shield,
  clock: Clock,
  document: FileText,
  home: Home,
};

export const metadata: Metadata = {
  title: "Practice Areas",
  description:
    "Divorce, custody, child and spousal support, property division, parenting arrangements, and protective orders. Expert family law guidance from Sterling & Associates.",
};

export default function PracticeAreasPage() {
  return (
    <SiteShell>
      <section className="border-b border-border bg-ivory py-8 lg:py-12">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <span className="eyebrow-pill">Practice Areas</span>
          <h1 className="mt-3 font-display text-4xl font-normal leading-[1.02] text-navy sm:text-5xl">
            Legal counsel{" "}
            <span className="font-display-italic text-gold">built</span> around
            your family&apos;s needs.
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate sm:text-base">
            Every family matter is different. Our attorneys bring deep
            experience and a compassionate approach to the full range of family
            law.
          </p>
        </div>
      </section>

      <section className="py-10 lg:py-12">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="grid gap-5 md:grid-cols-2">
            {practiceAreas.map((pa, i) => {
              const iconName = practiceAreaIcons[pa.slug] ?? "scale";
              const Icon = iconMap[iconName] ?? Scale;
              return (
                <Link
                  key={pa.slug}
                  href={`/practice-areas/${pa.slug}`}
                  className="group flex flex-col rounded-[1.5rem] border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-xl"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy/5 text-navy transition-colors group-hover:bg-navy group-hover:text-gold">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                        {String(i + 1).padStart(2, "0")}
                      </div>
                      <h2 className="font-display text-2xl font-medium text-navy">
                        {pa.name}
                      </h2>
                    </div>
                  </div>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-light">
                    {pa.tagline}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-navy group-hover:text-gold">
                    Explore practice area
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-navy py-16 text-ivory">
        <div className="container-lf grid gap-8 md:grid-cols-3">
          {[
            { icon: ShieldCheck, title: "Verified expertise", body: "Board-certified family law specialists on every significant matter." },
            { icon: Clock3, title: "Clear timelines", body: "You'll always know where things stand and what comes next." },
            { icon: FileCheck2, title: "Document-ready", body: "Secure portal for intake forms, financial data, and filings." },
          ].map((f) => (
            <div key={f.title}>
              <f.icon className="h-7 w-7 text-gold" />
              <h3 className="mt-3 font-display text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-ivory/70">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 text-center">
        <div className="container-lf">
          <h2 className="font-display text-3xl font-semibold text-navy">
            Not sure where to start?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-slate">
            Our virtual receptionist can help you find the right service and
            connect you with our team.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Link href="/consult" className="inline-flex h-11 items-center rounded-md bg-gold px-6 text-sm font-semibold text-navy shadow-sm transition-colors hover:bg-gold-soft">
              Book a Consultation
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}