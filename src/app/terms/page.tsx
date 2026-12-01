import type { Metadata } from "next";
import { SiteShell } from "@/components/site/site-shell";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of Use for Sterling & Associates Family Law — a fictional demonstration firm.",
};

export default function TermsPage() {
  return (
    <SiteShell>
      <section className="py-16">
        <div className="container-lf max-w-3xl">
          <span className="eyebrow">Legal</span>
          <h1 className="mt-3 text-4xl font-semibold text-navy">Terms of Use</h1>
          <p className="mt-3 text-sm text-slate-light">
            Last updated: December 1, 2026
          </p>

          <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate">
            <div>
              <h2 className="font-display text-lg font-semibold text-navy">
                1. Acceptance of Terms
              </h2>
              <p>
                By accessing or using this website and its services, you agree
                to be bound by these Terms of Use. If you do not agree, please
                do not use the site.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold text-navy">
                2. Purpose of the Site
              </h2>
              <p>
                This site is a demonstration of a fictional family law practice
                and is intended for illustrative and marketing purposes only. It
                is not a legal service provider and does not offer legal advice.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold text-navy">
                3. No Attorney-Client Relationship
              </h2>
              <p>
                No attorney-client relationship is formed by using the site,
                submitting a message, or contacting the virtual receptionist.
                To establish an attorney-client relationship, a written
                engagement must be executed between the client and the Firm.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold text-navy">
                4. User Responsibilities
              </h2>
              <p>
                You agree not to misuse the site, attempt to gain unauthorized
                access, or use the site in a way that violates applicable law.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold text-navy">
                5. Intellectual Property
              </h2>
              <p>
                The Firm&apos;s content, branding, and software are the property
                of the Firm (or its licensors) and may not be reproduced without
                permission.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold text-navy">
                6. Limitation of Liability
              </h2>
              <p>
                To the fullest extent permitted by law, the Firm is not liable
                for any indirect, incidental, or consequential damages arising
                from use of the site.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold text-navy">
                7. Changes
              </h2>
              <p>
                We may update these terms from time to time. Continued use of
                the site after changes constitutes acceptance of the updated
                terms.
              </p>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}