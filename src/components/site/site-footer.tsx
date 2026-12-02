import Link from "next/link";
import { Scale, Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import { practiceAreas, organization } from "@/lib/data/seed";

export function SiteFooter() {
  return (
    <footer className="mt-20 rounded-t-[2rem] bg-navy text-ivory">
      <div className="container-lf py-16 lg:py-20">
        {/* Top editorial CTA band */}
        <div className="flex flex-col justify-between gap-6 border-b border-ivory/10 pb-12 lg:flex-row lg:items-end">
          <div>
            <span className="eyebrow">Private Counsel</span>
            <h2 className="mt-2 font-display text-3xl font-medium text-ivory sm:text-4xl">
              Begin with a{" "}
              <span className="font-display-italic text-gold">confidential</span>{" "}
              conversation.
            </h2>
          </div>
          <Link
            href="/consult"
            className="group inline-flex h-11 w-fit items-center gap-3 rounded-full bg-ivory pl-5 pr-2 text-sm font-semibold text-navy transition-all hover:bg-gold"
          >
            <span>Schedule Consultation</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-navy text-ivory transition-transform group-hover:scale-105">
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        </div>

        <div className="grid gap-10 pt-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold text-navy">
                <Scale className="h-4.5 w-4.5" />
              </span>
              <div className="leading-none">
                <p className="font-display text-lg font-semibold">
                  Sterling <span className="font-display-italic font-normal text-gold">&amp;</span> Associates
                </p>
                <p className="mt-0.5 text-[9.5px] uppercase tracking-[0.22em] text-ivory/60">
                  Family Law Sanctuary
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ivory/70">
              Compassionate, experienced family law representation for life&apos;s
              most delicate transitions.
            </p>
            <p className="mt-5 inline-block rounded-full border border-gold/40 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">
              Fictional Demo Firm
            </p>
          </div>

          <div>
            <h4 className="font-display text-base font-medium text-ivory">
              Practice Areas
            </h4>
            <ul className="mt-4 space-y-2.5">
              {practiceAreas.map((pa) => (
                <li key={pa.slug}>
                  <Link
                    href={`/practice-areas/${pa.slug}`}
                    className="text-sm text-ivory/70 transition-colors hover:text-gold"
                  >
                    {pa.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-base font-medium text-ivory">Firm</h4>
            <ul className="mt-4 space-y-2.5">
              {[
                { href: "/about", label: "About the Firm" },
                { href: "/attorneys", label: "Our Attorneys" },
                { href: "/contact", label: "Contact" },
                { href: "/consult", label: "Book a Consultation" },
                { href: "/portal", label: "Client Portal" },
                { href: "/dashboard", label: "Admin Console" },
                { href: "/privacy", label: "Privacy Policy" },
                { href: "/terms", label: "Terms of Use" },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-ivory/70 transition-colors hover:text-gold"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-base font-medium text-ivory">Contact</h4>
            <ul className="mt-4 space-y-3.5 text-sm text-ivory/70">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>{organization.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-gold" />
                <span>{organization.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-gold" />
                <span className="break-all">{organization.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-ivory/10 pt-6 text-xs text-ivory/50 md:flex-row">
          <p>
            © 2026 Sterling &amp; Associates Family Law.
            Fictional demonstration. Powered by LegalFlow AI.
          </p>
          <p>
            This is a demonstration environment. No attorney-client relationship
            is formed.
          </p>
        </div>
      </div>
    </footer>
  );
}
