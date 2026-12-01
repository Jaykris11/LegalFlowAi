import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Shield,
  Clock,
  Scale,
  FileText,
} from "lucide-react";
import { practiceAreas } from "@/lib/data/seed";
import { SiteShell } from "@/components/site/site-shell";

export function generateStaticParams() {
  return practiceAreas.map((pa) => ({ slug: pa.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pa = practiceAreas.find((p) => p.slug === slug);
  return {
    title: pa ? pa.name : "Practice Area",
    description: pa?.description,
  };
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  scale: Scale,
  shield: Shield,
  clock: Clock,
  file: FileText,
};

export default async function PracticeAreaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pa = practiceAreas.find((p) => p.slug === slug);

  if (!pa) {
    return (
      <SiteShell>
        <div className="container-lf py-24 text-center">
          <h1 className="font-display text-3xl font-semibold text-navy">
            Practice area not found
          </h1>
          <Link href="/practice-areas" className="mt-6 inline-flex text-sm font-medium text-gold hover:underline">
            View all practice areas
          </Link>
        </div>
      </SiteShell>
    );
  }

  const Icon = iconMap[pa.icon] ?? Scale;
  return (
    <SiteShell>
      <section className="border-b border-border bg-ivory py-16">
        <div className="container-lf max-w-3xl">
          <nav className="mb-6 flex items-center gap-2 text-xs text-slate-light">
            <Link href="/" className="hover:text-navy">Home</Link>
            <span>/</span>
            <Link href="/practice-areas" className="hover:text-navy">Practice Areas</Link>
            <span>/</span>
            <span className="text-navy">{pa.name}</span>
          </nav>
          <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-navy text-gold">
            <Icon className="h-6 w-6" />
          </span>
          <span className="eyebrow mt-4 block">{pa.name}</span>
          <h1 className="mt-3 text-4xl font-semibold text-navy sm:text-5xl">
            {pa.tagline}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-slate">
            {pa.description}
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="container-lf max-w-3xl">
          <div className="space-y-4">
            {pa.overview.map((p, i) => (
              <p key={i} className="leading-relaxed text-slate">
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card py-14">
        <div className="container-lf">
          <div className="max-w-3xl">
            <h2 className="font-display text-2xl font-semibold text-navy">
              How we help
            </h2>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {pa.process.map((step, i) => (
              <div
                key={step.title}
                className="rounded-xl border border-border bg-ivory/40 p-6"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-navy text-sm font-semibold text-gold">
                  {i + 1}
                </div>
                <h3 className="mt-3 font-display text-lg font-semibold text-navy">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-light">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="container-lf max-w-3xl">
          <h2 className="font-display text-2xl font-semibold text-navy">
            Common questions
          </h2>
          <div className="mt-6 space-y-4">
            {pa.faqs.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-xl border border-border bg-card p-5"
              >
                <summary className="flex cursor-pointer items-start justify-between gap-4 text-sm font-medium text-navy">
                  <span>{faq.q}</span>
                  <span className="text-gold">+</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-light">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy py-16 text-center text-ivory">
        <div className="container-lf">
          <h2 className="mx-auto max-w-xl font-display text-2xl font-semibold">
            Ready to talk about your situation?
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-ivory/70">
            Book a confidential consultation with the attorney who specializes in
            {` ${pa.name.toLowerCase()}`}. We&apos;ll listen and explain your options.
          </p>
          <div className="mt-8">
            <Link
              href="/consult"
              className="inline-flex h-11 items-center gap-2 rounded-md bg-gold px-6 text-sm font-semibold text-navy shadow-sm transition-colors hover:bg-gold-soft"
            >
              Book a Consultation
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}