import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { staffProfiles } from "@/lib/data/seed";
import { SiteShell } from "@/components/site/site-shell";

export const metadata: Metadata = {
  title: "Our Attorneys",
  description:
    "Meet the experienced attorneys and paralegals of Sterling & Associates Family Law.",
};

export default function AttorneysPage() {
  return (
    <SiteShell>
      <section className="border-b border-border bg-ivory py-20">
        <div className="container-lf max-w-3xl">
          <span className="eyebrow">Our Team</span>
          <h1 className="mt-3 text-4xl font-semibold text-navy sm:text-5xl">
            The people behind the firm
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-slate">
            Our attorneys combine decades of family law experience with a
            genuine commitment to listening. Together, we represent families
            across the Bay Area with care and conviction.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container-lf">
          <div className="grid gap-6 md:grid-cols-2">
            {staffProfiles.map((staff) => {
              const initials = staff.name
                .split(" ")
                .map((p) => p[0])
                .slice(0, 2)
                .join("");
              return (
                <Link
                  key={staff.id}
                  href={`/attorneys/${slugify(staff.name)}`}
                  className="group flex gap-6 rounded-xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/40 hover:shadow-lg"
                >
                  <div
                    className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full font-display text-xl font-semibold text-white"
                    style={{ background: staff.avatarColor }}
                    aria-hidden
                  >
                    {initials}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="font-display text-xl font-semibold text-navy">
                        {staff.name}
                      </h2>
                      {staff.role === "owner" && (
                        <span className="rounded-full bg-gold/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#8a6d2f]">
                          Lead
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-medium text-slate-light">
                      {staff.title}
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-light">
                      <Star className="h-3.5 w-3.5 fill-gold text-gold" />
                      {staff.barNumber ? `Bar No. ${staff.barNumber}` : "Certified Team Member"}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate">
                      {staff.bio}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-gold">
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