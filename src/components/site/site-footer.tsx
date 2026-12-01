import Link from "next/link";
import { Scale, Mail, Phone, MapPin } from "lucide-react";
import { practiceAreas, organization } from "@/lib/data/seed";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-border bg-navy text-ivory">
      <div className="container-lf grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-gold text-navy">
              <Scale className="h-5 w-5" />
            </span>
            <div className="leading-none">
              <p className="font-display text-[15px] font-semibold">
                Sterling &amp; Associates
              </p>
              <p className="text-[10px] uppercase tracking-[0.18em] text-ivory/60">
                Family Law
              </p>
            </div>
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-ivory/70">
            Compassionate, experienced family law representation for life&apos;s most
            important transitions.
          </p>
          <p className="mt-5 inline-block rounded border border-gold/40 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest text-gold">
            Fictional Demo Firm
          </p>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold text-ivory">
            Practice Areas
          </h4>
          <ul className="mt-4 space-y-2">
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
          <h4 className="font-display text-sm font-semibold text-ivory">Firm</h4>
          <ul className="mt-4 space-y-2">
            {[
              { href: "/about", label: "About the Firm" },
              { href: "/attorneys", label: "Our Attorneys" },
              { href: "/contact", label: "Contact" },
              { href: "/consult", label: "Book a Consultation" },
              { href: "/portal", label: "Client Login" },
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
          <h4 className="font-display text-sm font-semibold text-ivory">Contact</h4>
          <ul className="mt-4 space-y-3 text-sm text-ivory/70">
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

      <div className="border-t border-ivory/10">
        <div className="container-lf flex flex-col items-center justify-between gap-3 py-6 text-xs text-ivory/50 md:flex-row">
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