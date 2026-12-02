"use client";

import * as React from "react";
import { MapPin, Phone, Mail, Clock3, Send, CheckCircle2 } from "lucide-react";
import { useStore } from "@/lib/store/store-provider";
import { SiteShell } from "@/components/site/site-shell";
import { Button } from "@/components/ui/button";
import { Input, Textarea, Field } from "@/components/ui/input";
import type { PracticeAreaSlug, ContactMethod } from "@/lib/types";
import { organization } from "@/lib/data/seed";

export default function ContactPage() {
  const { createInquiry } = useStore();
  const [sent, setSent] = React.useState(false);
  const [form, setForm] = React.useState({
    name: "",
    email: "",
    phone: "",
    preferredContact: "email" as ContactMethod,
    category: "general" as string,
    description: "",
  });
  const [errors, setErrors] = React.useState<Record<string, string>>({});

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Please enter a valid email.";
    if (!/^\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}$/.test(form.phone.replace(/\s/g, "")) && !/^\d{10}$/.test(form.phone.replace(/\D/g, "")))
      e.phone = "Please enter a valid phone number.";
    if (!form.description.trim() || form.description.trim().length < 20)
      e.description = "Please add a brief description (at least 20 characters).";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    createInquiry({
      name: form.name,
      email: form.email,
      phone: form.phone,
      preferredContact: form.preferredContact,
      category: form.category as PracticeAreaSlug,
      description: form.description,
      source: "website",
      consent: true,
    });
    setSent(true);
  };

  return (
    <SiteShell>
      <section className="border-b border-border bg-ivory py-8 lg:py-12">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <span className="eyebrow-pill">Contact</span>
          <h1 className="mt-3 font-display text-4xl font-normal leading-[1.02] text-navy sm:text-5xl">
            Get in touch{" "}
            <span className="font-display-italic text-gold">with</span> our
            team.
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate sm:text-base">
            Have a question or ready to schedule a consultation? We&apos;re here
            to help. This contact form sends a message to our firm and our
            virtual receptionist can assist immediately.
          </p>
        </div>
      </section>

      <section className="py-10 lg:py-12">
        <div className="mx-auto grid max-w-[1440px] gap-8 px-6 lg:grid-cols-3 lg:px-12">
          {/* Contact info */}
          <aside className="space-y-4">
            <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-5">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
              <div>
                <p className="font-medium text-navy">Office</p>
                <p className="text-sm text-slate">{organization.address}</p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-5">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
              <div>
                <p className="font-medium text-navy">Phone</p>
                <a href={`tel:${organization.phone.replace(/[^0-9]/g, "")}`} className="text-sm text-slate hover:text-navy">
                  {organization.phone}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-5">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
              <div>
                <p className="font-medium text-navy">Email</p>
                <a href={`mailto:${organization.email}`} className="break-all text-sm text-slate hover:text-navy">
                  {organization.email}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-5">
              <Clock3 className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
              <div>
                <p className="font-medium text-navy">Office Hours</p>
                <p className="text-sm text-slate">
                  Mon–Fri 9:00am–5:00pm · Fri early close 3:00pm
                </p>
              </div>
            </div>
          </aside>

          {/* Form */}
          <div className="lg:col-span-2">
            {sent ? (
              <div className="flex h-full flex-col items-center justify-center rounded-xl border border-success/30 bg-success/5 p-12 text-center">
                <CheckCircle2 className="h-12 w-12 text-success" />
                <h2 className="mt-4 font-display text-2xl font-semibold text-navy">
                  Message received
                </h2>
                <p className="mt-2 max-w-sm text-sm text-slate">
                  Thank you for reaching out. Our virtual receptionist has
                  logged your message and our intake team will follow up
                  shortly.
                </p>
                <Button
                  variant="outline"
                  className="mt-6"
                  onClick={() => {
                    setSent(false);
                    setForm({ name: "", email: "", phone: "", preferredContact: "email", category: "general", description: "" });
                  }}
                >
                  Send another message
                </Button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-5 rounded-xl border border-border bg-card p-7">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Full name" htmlFor="name" required error={errors.name}>
                    <Input id="name" value={form.name} onChange={set("name")} placeholder="Jordan Whitfield" />
                  </Field>
                  <Field label="Email" htmlFor="email" required error={errors.email}>
                    <Input id="email" type="email" value={form.email} onChange={set("email")} placeholder="you@example.com" />
                  </Field>
                  <Field label="Phone" htmlFor="phone" required error={errors.phone}>
                    <Input id="phone" value={form.phone} onChange={set("phone")} placeholder="(415) 555-0123" />
                  </Field>
                  <Field label="Preferred contact method">
                    <select id="pref" value={form.preferredContact} onChange={set("preferredContact")} className="h-10 w-full rounded-md border border-border bg-white px-3 text-sm text-navy">
                      <option value="email">Email</option>
                      <option value="phone">Phone</option>
                    </select>
                  </Field>
                  <Field label="General inquiry category">
                    <select id="category" value={form.category} onChange={set("category")} className="h-10 w-full rounded-md border border-border bg-white px-3 text-sm text-navy">
                      <option value="general">General inquiry</option>
                      <option value="divorce-separation">Divorce &amp; separation</option>
                      <option value="child-custody">Child custody</option>
                      <option value="child-support">Child support</option>
                      <option value="spousal-support">Spousal support</option>
                      <option value="property-division">Property division</option>
                      <option value="parenting-arrangements">Parenting arrangements</option>
                      <option value="domestic-violence">Domestic violence / protective orders</option>
                    </select>
                  </Field>
                  <div />
                </div>
                <Field label="Brief description" required error={errors.description}>
                  <Textarea value={form.description} onChange={set("description")} placeholder="Tell us a little about your situation. Please do not include sensitive identifying details you would rather discuss verbally." />
                </Field>
                <div className="flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-slate-light">
                    This is a demonstration form. No attorney-client relationship
                    is formed by submitting a message.
                  </p>
                  <Button type="submit" size="lg">
                    Send message
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}