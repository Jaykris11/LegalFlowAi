"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Scale, ChevronDown, ArrowUpRight, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { practiceAreas } from "@/lib/data/seed";

const navLinks = [
  { href: "/about", label: "About" },
  { href: "/attorneys", label: "Attorneys" },
  { href: "/practice-areas", label: "Practice Areas" },
  { href: "/contact", label: "Contact" },
  { href: "/portal", label: "Client Portal" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [practiceOpen, setPracticeOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-all duration-300",
        scrolled
          ? "border-b border-border/80 bg-ivory/85 backdrop-blur-xl shadow-[0_4px_24px_rgba(14,28,43,0.04)]"
          : "border-b border-transparent bg-ivory/95",
      )}
    >
      <div className="container-lf flex h-20 items-center justify-between gap-4">
        <Link href="/" className="group flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy text-gold shadow-sm transition-transform duration-300 group-hover:scale-105">
            <Scale className="h-4.5 w-4.5" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-lg font-semibold tracking-tight text-navy">
              Sterling <span className="font-display-italic font-normal text-gold">&amp;</span> Associates
            </span>
            <span className="mt-0.5 text-[9.5px] font-semibold uppercase tracking-[0.24em] text-slate-light">
              Family Law Sanctuary
            </span>
          </span>
        </Link>

        {/* Centered floating pill navigation */}
        <nav className="hidden items-center gap-1 rounded-full border border-border/90 bg-white/70 p-1 shadow-[0_2px_10px_rgba(14,28,43,0.03)] backdrop-blur-md lg:flex">
          {navLinks.map((link) => {
            const isActive =
              link.href === "/practice-areas"
                ? pathname.startsWith("/practice-areas")
                : pathname === link.href;

            if (link.href === "/practice-areas") {
              return (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => setPracticeOpen(true)}
                  onMouseLeave={() => setPracticeOpen(false)}
                >
                  <Link
                    href={link.href}
                    className={cn(
                      "flex items-center gap-1 rounded-full px-4 py-1.5 text-[13px] font-medium transition-all duration-200",
                      isActive
                        ? "bg-navy text-ivory shadow-xs"
                        : "text-slate hover:text-navy",
                    )}
                  >
                    {link.label}
                    <ChevronDown className="h-3.5 w-3.5 opacity-70" />
                  </Link>
                  {practiceOpen && (
                    <div className="absolute left-1/2 top-full w-72 -translate-x-1/2 pt-2.5 animate-fade-in">
                      <div className="rounded-2xl border border-border bg-card/95 p-2 shadow-2xl backdrop-blur-xl">
                        {practiceAreas.map((pa) => (
                          <Link
                            key={pa.slug}
                            href={`/practice-areas/${pa.slug}`}
                            className="block rounded-xl px-3.5 py-2.5 text-[13px] font-medium text-slate transition-colors hover:bg-ivory hover:text-navy"
                          >
                            {pa.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-full px-4 py-1.5 text-[13px] font-medium transition-all duration-200",
                  isActive
                    ? "bg-navy text-ivory shadow-xs"
                    : "text-slate hover:text-navy",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-white/60 px-3.5 py-2 text-xs font-semibold text-navy transition-colors hover:border-gold/60 hover:bg-white"
          >
            <Sparkles className="h-3.5 w-3.5 text-gold" />
            Admin Console
          </Link>
          <Link
            href="/consult"
            className="group inline-flex h-10 items-center gap-2.5 rounded-full bg-navy pl-4 pr-1.5 text-[13px] font-semibold text-ivory shadow-sm transition-all duration-200 hover:bg-navy-800"
          >
            <span>Book Consultation</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gold text-navy transition-transform duration-200 group-hover:scale-105">
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        </div>

        <button
          className="rounded-full border border-border bg-white/70 p-2 text-navy lg:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-border bg-ivory/95 backdrop-blur-xl lg:hidden animate-fade-in">
          <nav className="container-lf flex flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate hover:bg-navy/5 hover:text-navy"
              >
                {link.label}
              </Link>
            ))}
            <div className="my-2 h-px bg-border" />
            <Link
              href="/dashboard"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-medium text-navy hover:bg-navy/5"
            >
              <Sparkles className="h-4 w-4 text-gold" />
              Admin Console
            </Link>
            <Link
              href="/consult"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex h-11 items-center justify-center gap-2 rounded-full bg-navy px-5 text-sm font-semibold text-ivory"
            >
              Book Consultation
              <ArrowUpRight className="h-4 w-4 text-gold" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
