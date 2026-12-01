import type { Metadata } from "next";
import { SiteShell } from "@/components/site/site-shell";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Sterling & Associates Family Law — a fictional demonstration firm.",
};

export default function PrivacyPage() {
  return (
    <SiteShell>
      <section className="py-16">
        <div className="container-lf max-w-3xl">
          <span className="eyebrow">Legal</span>
          <h1 className="mt-3 text-4xl font-semibold text-navy">Privacy Policy</h1>
          <p className="mt-3 text-sm text-slate-light">
            Last updated: December 1, 2026
          </p>

          <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate">
            <div>
              <h2 className="font-display text-lg font-semibold text-navy">
                1. Overview
              </h2>
              <p>
                This Privacy Policy explains how Sterling &amp; Associates Family
                Law (the &quot;Firm&quot;) handles personal information. It applies
                to this website and the Firm&apos;s systems. This is a fictional
                demonstration environment and is provided for illustrative
                purposes only.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold text-navy">
                2. Information We Collect
              </h2>
              <p>
                We may collect information you voluntarily provide, including
                your name, contact details, inquiry category, and the contents
                of messages you send through this website or the virtual
                receptionist.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold text-navy">
                3. Use of Information
              </h2>
              <p>
                We use the information to respond to your inquiries, schedule
                consultations, and administer the Firm&apos;s intake and
                client-management systems.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold text-navy">
                4. Not Legal Advice
              </h2>
              <p>
                Submitting a message or speaking with the virtual receptionist
                does not create an attorney-client relationship, does not
                constitute legal advice, and does not make any conversation
                privileged. Please do not send confidential details you would
                not want shared in writing.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold text-navy">
                5. Data Security
              </h2>
              <p>
                We take reasonable steps to protect personal information. This
                demo environment does not implement real encryption or
                production security controls.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold text-navy">
                6. Your Rights
              </h2>
              <p>
                Depending on applicable law, you may have rights to access or
                delete certain personal information. Contact the Firm&apos;s
                designated privacy contact to exercise such rights.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold text-navy">
                7. Contact
              </h2>
              <p>
                Questions about this policy can be sent to{" "}
                <a className="text-gold hover:underline" href="mailto:privacy@sterlingassociates.example">
                  privacy@sterlingassociates.example
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}