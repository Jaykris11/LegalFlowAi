import Link from "next/link";
import { Scale, Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import { practiceAreas, organization } from "@/lib/data/seed";

export function SiteFooter() {
  return (
    <footer className="mt-0 border-t border-ivory/10 bg-navy text-ivory">
      <div className="mx-auto max-w-[1440px] px-6 py-14 lg:px-12 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold text-navy">
                <Scale className="h-4 w-4" />
              </span>
              <div className="leading-none">
                <p className="font-display text-lg font-semibold">
                  Sterling <span className="font-display-italic font-normal text-gold">&amp;</span> Associates
                </p>
                <p className="text-[9px] uppercase tracking-[0.22em] text-ivory/60">
                  Family Law Sanctuary
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-ivory/65">
              Compassionate, strategic California family law representation for
              life&apos;s most delicate transitions.
            </p>
            <p className="mt-4 inline-block rounded-full border border-gold/40 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">
              Fictional Demo Firm
            </p>
          </div>

          {/* Practice Areas */}
          <div className="lg:col-span-3">
            <h4 className="font-display text-base font-medium text-ivory">
              Practice Areas
            </h4>
            <ul className="mt-3.5 space-y-2">
              {practiceAreas.map((pa) => (
                <li key={pa.slug}>
                  <Link
                    href={`/practice-areas/${pa.slug}`}
                    className="text-xs text-ivory/65 transition-colors hover:text-gold"
                  >
                    {pa.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Firm Links */}
          <div className="lg:col-span-2">
            <h4 className="font-display text-base font-medium text-ivory">Firm</h4>
            <ul className="mt-3.5 space-y-2">
              {[
                { href: "/about", label: "About the Firm" },
                { href: "/attorneys", label: "Our Attorneys" },
                { href: "/consult", label: "Book Consultation" },
                { href: "/portal", label: "Client Portal" },
                { href: "/dashboard", label: "Admin Console" },
                { href: "/privacy", label: "Privacy Policy" },
                { href: "/terms", label: "Terms of Use" },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-xs text-ivory/65 transition-colors hover:text-gold"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2">
            <h4 className="font-display text-base font-medium text-ivory">Contact</h4>
            <ul className="mt-3.5 space-y-2.5 text-xs text-ivory/65">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                <span>{organization.address}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 shrink-0 text-gold" />
                <span>{organization.phone}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 shrink-0 text-gold" />
                <span className="break-all">{organization.email}</span>
              </li>
            </ul>
          </div>

          {/* VERDE-inspired quick action column */}
          <div className="lg:col-span-2">
            <h4 className="font-display text-base font-medium text-ivory">
              Stay informed
            </h4>
            <p className="mt-3 text-xs leading-relaxed text-ivory/65">
              Need immediate guidance? Book a private 45-minute session.
            </p>
            <Link
              href="/consult"
              className="mt-4 flex h-10 items-center justify-between rounded-full border border-ivory/20 bg-ivory/10 pl-4 pr-1.5 text-xs font-medium text-ivory transition-colors hover:border-gold hover:bg-gold hover:text-navy"
            >
              <span>Reserve Session</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ivory text-navy">
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-ivory/10 pt-6 text-[11px] text-ivory/45 md:flex-row">
          <p>
            © 2026 Sterling &amp; Associates Family Law.
            Fictional demonstration. Powered by LegalFlow AI.
          </p>
          <p>
            Demonstration environment only. No attorney-client relationship is formed.
          </p>
        </div>
      </div>
    </footer>
  );
}
