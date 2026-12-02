import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ShieldCheck,
  HeartHandshake,
  Scale,
  Users,
  CheckCircle2,
} from "lucide-react";
import { SiteShell } from "@/components/site/site-shell";
import { editorialImages } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Sterling & Associates Family Law combines decades of family law experience with genuine empathy. Learn about our firm and the people behind it.",
};

const principles = [
  {
    icon: HeartHandshake,
    title: "Client-centered practice",
    body: "Every matter begins by listening. We take time to understand your goals, your family, and what matters most to you before recommending a strategy.",
  },
  {
    icon: Scale,
    title: "Honest counsel",
    body: "We tell you the truth about the law, the risks, and the likely outcomes. You make decisions with complete information and a clear plan.",
  },
  {
    icon: ShieldCheck,
    title: "Discretion and care",
    body: "Sensitive matters are handled with the utmost discretion. Your privacy is protected, and our staff are trained to respond with care.",
  },
  {
    icon: Users,
    title: "Collaborative when possible",
    body: "Where appropriate, we pursue mediation and collaborative solutions to reduce conflict and preserve important relationships.",
  },
];

export default function AboutPage() {
  return (
    <SiteShell>
      <section className="border-b border-border bg-ivory pt-14 pb-12 lg:pt-20 lg:pb-16">
        <div className="container-lf grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="eyebrow-pill">About the Firm</span>
            <h1 className="mt-4 font-display text-4xl font-normal leading-[1.04] text-navy sm:text-5xl lg:text-6xl">
              Family law with a{" "}
              <span className="font-display-italic text-gold">human</span>{" "}
              touch.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate sm:text-lg">
              Sterling &amp; Associates was founded in 1998 on a simple belief:
              family matters deserve both sharp legal strategy and genuine
              compassion.
            </p>
          </div>
          <div className="relative h-64 overflow-hidden rounded-[1.75rem] shadow-md lg:col-span-5 lg:h-72">
            <Image
              src={editorialImages.mediation}
              alt="Sterling & Associates courtyard sanctuary"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-lf grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="eyebrow">Our Story</span>
            <h2 className="mt-3 text-3xl font-semibold text-navy sm:text-4xl">
              Twenty-five years of service, one clear mission
            </h2>
            <div className="mt-5 space-y-4 leading-relaxed text-slate">
              <p>
                What began as a two-attorney practice has grown into a respected
                family law firm known for its thoughtful, client-centered
                representation. Over the years, we have stood beside families
                through some of their most difficult moments.
              </p>
              <p>
                Our approach has always been guided by three convictions: listen
                before you advise, protect your interests with rigor, and pursue
                resolution whenever it is in your family&apos;s best interest.
              </p>
              <p>
                Today our team of experienced attorneys and dedicated
                paralegals continues to help families across the Bay Area
                navigate divorce, custody, support, property, and protective
                order matters — with care, clarity, and confidence.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: HeartHandshake, value: "25+", label: "Years of family law experience" },
              { icon: Users, value: "40+", label: "Legal professionals on staff" },
              { icon: Scale, value: "1,200+", label: "Families helped" },
              { icon: CheckCircle2, value: "96%", label: "Client satisfaction rate" },
            ].map((s) => (
              <div key={s.label} className="rounded-xl border border-border bg-card p-5">
                <s.icon className="h-6 w-6 text-gold" />
                <p className="mt-3 font-display text-2xl font-semibold text-navy">
                  {s.value}
                </p>
                <p className="mt-1 text-xs leading-snug text-slate-light">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card py-16">
        <div className="container-lf">
          <div className="max-w-2xl">
            <span className="eyebrow">Our Values</span>
            <h2 className="mt-3 text-3xl font-semibold text-navy sm:text-4xl">
              What we stand for
            </h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {principles.map((p) => {
              const Icon = p.icon;
              return (
                <div key={p.title} className="rounded-xl border border-border bg-ivory/40 p-6">
                  <Icon className="h-6 w-6 text-gold" />
                  <h3 className="mt-3 font-display text-lg font-semibold text-navy">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-light">
                    {p.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-navy py-16 text-center text-ivory">
        <div className="container-lf">
          <h2 className="mx-auto max-w-xl font-display text-2xl font-semibold">
            Ready to discuss your family&apos;s future?
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-ivory/70">
            Our intake team is here to listen and guide you. Reach out today to
            schedule a confidential consultation.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Link
              href="/consult"
              className="inline-flex h-11 items-center gap-2 rounded-md bg-gold px-6 text-sm font-semibold text-navy shadow-sm transition-colors hover:bg-gold-soft"
            >
              Book a Consultation
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/attorneys"
              className="inline-flex h-11 items-center gap-2 rounded-md border border-ivory/30 px-6 text-sm font-semibold text-ivory transition-colors hover:bg-ivory/10"
            >
              Meet the Team
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

function ArrowRight({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}