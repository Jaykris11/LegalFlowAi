import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Scale,
  Shield,
  Mail,
  Star,
  CheckCircle2,
} from "lucide-react";
import { staffProfiles, practiceAreas, consultations } from "@/lib/data/seed";
import { attorneyPortraits } from "@/lib/data/site";
import { SiteShell } from "@/components/site/site-shell";
import { Avatar } from "@/components/ui/misc";

export function generateStaticParams() {
  return staffProfiles.map((s) => ({
    slug: slugify(s.name),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const staff = staffProfiles.find((s) => slugify(s.name) === slug);
  return {
    title: staff ? staff.name : "Team Member",
    description: staff?.title,
  };
}

export default async function AttorneyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const staff = staffProfiles.find((s) => slugify(s.name) === slug);

  if (!staff) {
    return (
      <SiteShell>
        <div className="container-lf py-24 text-center">
          <h1 className="font-display text-3xl font-semibold text-navy">
            Attorney not found
          </h1>
          <Link href="/attorneys" className="mt-6 text-sm font-medium text-gold hover:underline">
            View all attorneys
          </Link>
        </div>
      </SiteShell>
    );
  }

  const areas = staff.practiceAreaSlugs
    ? practiceAreas.filter((pa) => staff.practiceAreaSlugs!.includes(pa.slug))
    : [];
  const cases = consultations.filter((c) => c.attorneyId === staff.id);

  return (
    <SiteShell>
      <section className="border-b border-border bg-ivory py-14">
        <div className="container-lf max-w-3xl">
          <nav className="mb-6 flex items-center gap-2 text-xs text-slate-light">
            <Link href="/" className="hover:text-navy">Home</Link>
            <span>/</span>
            <Link href="/attorneys" className="hover:text-navy">Attorneys</Link>
            <span>/</span>
            <span className="text-navy">{staff.name}</span>
          </nav>
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            {attorneyPortraits[staff.id] ? (
              <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-3xl border border-border shadow-md">
                <Image
                  src={attorneyPortraits[staff.id]}
                  alt={staff.name}
                  fill
                  className="object-cover object-top"
                />
              </div>
            ) : (
              <Avatar name={staff.name} color={staff.avatarColor} size={96} />
            )}
            <div>
              <span className="eyebrow">{staff.title}</span>
              <h1 className="mt-1 font-display text-3xl font-semibold text-navy sm:text-4xl">
                {staff.name}
              </h1>
              <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-light">
                <Star className="h-4 w-4 fill-gold text-gold" />
                {staff.barNumber ? `California Bar No. ${staff.barNumber}` : "Certified Team Member"}
              </p>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate">
                {staff.bio}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="container-lf grid gap-10 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <h2 className="font-display text-2xl font-semibold text-navy">
              Practice focus
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {areas.map((pa) => {
                const Icon = iconFor(pa.icon);
                return (
                  <Link
                    key={pa.slug}
                    href={`/practice-areas/${pa.slug}`}
                    className="group flex items-start gap-3 rounded-xl border border-border bg-card p-5 transition-colors hover:border-gold/40"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy/5">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-display text-base font-semibold text-navy">
                        {pa.name}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-light">
                        {pa.tagline}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>

            <h2 className="mt-6 font-display text-2xl font-semibold text-navy">
              Recent matter highlights
            </h2>
            <div className="space-y-3">
              {cases.slice(0, 4).map((c) => (
                <div
                  key={c.id}
                  className="flex items-center justify-between rounded-xl border border-border bg-card px-5 py-4"
                >
                  <div>
                    <p className="text-sm font-medium text-navy">
                      {c.clientName}
                    </p>
                    <p className="text-xs text-slate-light">
                      {c.practiceArea.replace(/-/g, " ")} ·{" "}
                      {new Date(c.scheduledAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                  <span className="rounded-full bg-navy/5 px-2.5 py-1 text-xs font-medium capitalize text-slate">
                    {c.status.replace("_", " ")}
                  </span>
                </div>
              ))}
              {cases.length === 0 && (
                <p className="text-sm text-slate-light">
                  Matter history is available in the practice admin demo.
                </p>
              )}
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="font-display text-lg font-semibold text-navy">
                Consultation
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate">
                Want to talk through your situation? Book a confidential
                consultation with {staff.name.split(" ")[0]}.
              </p>
              <Link
                href="/consult"
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-md bg-navy px-4 py-2.5 text-sm font-semibold text-ivory transition-colors hover:bg-navy-700"
              >
                Book a Consultation
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="rounded-xl border border-border bg-ivory/50 p-6">
              <h3 className="font-display text-lg font-semibold text-navy">
                Credentials
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-slate">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  California Family Law — Board Certified
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  Active member, California State Bar
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  Certified Mediator (Family), Greater Bay Area
                </li>
              </ul>
            </div>
            <a
              href={`mailto:${staff.email}`}
              className="flex items-center gap-2.5 rounded-xl border border-border bg-card px-5 py-4 text-sm text-navy transition-colors hover:border-gold/40"
            >
              <Mail className="h-4 w-4 text-gold" />
              {staff.email}
            </a>
          </aside>
        </div>
      </section>

      <section className="border-t border-border py-12">
        <div className="container-lf text-center">
          <Link
            href="/attorneys"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-navy hover:underline"
          >
            <ArrowRight className="h-4 w-4 rotate-180" />
            Back to all attorneys
          </Link>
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
      return Shield;
    default:
      return Scale;
  }
}

function slugify(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}