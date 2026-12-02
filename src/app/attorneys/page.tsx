import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Star } from "lucide-react";
import { staffProfiles } from "@/lib/data/seed";
import { attorneyPortraits } from "@/lib/data/site";
import { SiteShell } from "@/components/site/site-shell";

export const metadata: Metadata = {
  title: "Our Attorneys",
  description:
    "Meet the experienced attorneys and paralegals of Sterling & Associates Family Law.",
};

export default function AttorneysPage() {
  return (
    <SiteShell>
      <section className="border-b border-border bg-ivory py-8 lg:py-12">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <span className="eyebrow-pill">Our Team</span>
          <h1 className="mt-3 font-display text-4xl font-normal leading-[1.02] text-navy sm:text-5xl">
            The counsel{" "}
            <span className="font-display-italic text-gold">behind</span> the
            firm.
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate sm:text-base">
            Our attorneys combine decades of family law experience with a
            genuine commitment to listening. Together, we represent families
            across the Bay Area with care and conviction.
          </p>
        </div>
      </section>

      <section className="py-10 lg:py-12">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {staffProfiles.map((staff) => {
              const initials = staff.name
                .split(" ")
                .map((p) => p[0])
                .slice(0, 2)
                .join("");
              const portrait = attorneyPortraits[staff.id];
              return (
                <Link
                  key={staff.id}
                  href={`/attorneys/${slugify(staff.name)}`}
                  className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-xl"
                >
                  {portrait ? (
                    <div className="relative h-72 w-full overflow-hidden bg-ivory-dim">
                      <Image
                        src={portrait}
                        alt={staff.name}
                        fill
                        className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  ) : (
                    <div className="flex h-72 w-full items-center justify-center bg-ivory-dim">
                      <div
                        className="flex h-24 w-24 items-center justify-center rounded-full font-display text-3xl font-semibold text-white shadow-md"
                        style={{ background: staff.avatarColor }}
                        aria-hidden
                      >
                        {initials}
                      </div>
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-7">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <h2 className="font-display text-2xl font-medium text-navy">
                            {staff.name}
                          </h2>
                          {staff.role === "owner" && (
                            <span className="rounded-full bg-gold/20 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#8a6d2f]">
                              Lead
                            </span>
                          )}
                        </div>
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">
                          {staff.title}
                        </p>
                      </div>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-navy transition-colors group-hover:border-gold group-hover:bg-gold">
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                    <p className="mt-2.5 flex items-center gap-1.5 text-xs text-slate-light">
                      <Star className="h-3.5 w-3.5 fill-gold text-gold" />
                      {staff.barNumber ? `Bar No. ${staff.barNumber}` : "Certified Team Member"}
                    </p>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-slate">
                      {staff.bio}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-navy group-hover:text-gold">
                      View profile
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-border py-16">
        <div className="container-lf text-center">
          <h2 className="font-display text-2xl font-semibold text-navy">
            Want to speak with the team?
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-slate">
            Reach our intake office to request a consultation or ask a
            question.
          </p>
          <div className="mt-8 flex justify-center">
            <Link
              href="/contact"
              className="inline-flex h-11 items-center gap-2 rounded-md bg-navy px-6 text-sm font-semibold text-ivory shadow-sm transition-colors hover:bg-navy-700"
            >
              Contact the Firm
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

function slugify(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}