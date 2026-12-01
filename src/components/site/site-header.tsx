"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Scale, ChevronDown, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { practiceAreas } from "@/lib/data/seed";
import { Button } from "@/components/ui/button";

const navLinks = [
  { href: "/about", label: "About" },
  { href: "/attorneys", label: "Attorneys" },
  { href: "/practice-areas", label: "Practice Areas" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [practiceOpen, setPracticeOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full border-b transition-all duration-300",
        scrolled
          ? "border-border bg-ivory/90 backdrop-blur-md shadow-sm"
          : "border-transparent bg-ivory",
      )}
    >
      <div className="container-lf flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-navy text-gold transition-transform group-hover:scale-105">
            <Scale className="h-5 w-5" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-[15px] font-semibold text-navy">
              Sterling &amp; Associates
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-slate-light">
              Family Law
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) =>
            link.href === "/practice-areas" ? (
              <div
                key={link.href}
                className="relative"
                onMouseEnter={() => setPracticeOpen(true)}
                onMouseLeave={() => setPracticeOpen(false)}
              >
                <Link
                  href={link.href}
                  className={cn(
                    "flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                    pathname.startsWith("/practice-areas")
                      ? "text-navy"
                      : "text-slate hover:text-navy",
                  )}
                >
                  {link.label}
                  <ChevronDown className="h-3.5 w-3.5" />
                </Link>
                {practiceOpen && (
                  <div className="absolute left-0 top-full w-72 pt-2 animate-fade-in">
                    <div className="rounded-lg border border-border bg-card p-1.5 shadow-xl">
                      {practiceAreas.map((pa) => (
                        <Link
                          key={pa.slug}
                          href={`/practice-areas/${pa.slug}`}
                          className="block rounded-md px-3 py-2 text-sm text-slate transition-colors hover:bg-ivory hover:text-navy"
                        >
                          {pa.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  pathname === link.href
                    ? "text-navy"
                    : "text-slate hover:text-navy",
                )}
              >
                {link.label}
              </Link>
            ),
          )}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Link
            href="/dashboard"
            className="flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium text-slate transition-colors hover:text-navy"
          >
            <Sparkles className="h-4 w-4 text-gold" />
            Demo Dashboard
          </Link>
          <Link
            href="/consult"
            className="hidden h-10 items-center rounded-md bg-gold px-4 text-sm font-semibold text-navy shadow-sm transition-colors hover:bg-gold-soft xl:inline-flex"
          >
            Book a Consultation
          </Link>
        </div>

        <button
          className="rounded-md p-2 text-navy lg:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-border bg-ivory lg:hidden animate-fade-in">
          <nav className="container-lf flex flex-col py-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-md px-3 py-2.5 text-sm font-medium text-slate hover:bg-navy/5 hover:text-navy"
              >
                {link.label}
              </Link>
            ))}
            <div className="my-2 h-px bg-border" />
            <Link
              href="/dashboard"
              className="flex items-center gap-2 rounded-md px-3 py-2.5 text-sm font-medium text-slate hover:bg-navy/5"
            >
              <Sparkles className="h-4 w-4 text-gold" /> Demo Dashboard
            </Link>
            <Link
              href="/portal"
              className="rounded-md px-3 py-2.5 text-sm font-medium text-slate hover:bg-navy/5"
            >
              Client Portal
            </Link>
            <Link href="/consult" className="mt-2">
              <Button variant="gold" className="w-full">
                Book a Consultation
              </Button>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}