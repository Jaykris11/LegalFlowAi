"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, ArrowUpRight, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { practiceAreas } from "@/lib/data/seed";
import { ScrollProgressBar } from "@/components/motion/reveal";

const navLinks = [
  { href: "/practice-areas", label: "Practice Areas" },
  { href: "/attorneys", label: "Attorneys" },
  { href: "/about", label: "Firm" },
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
    <>
      <ScrollProgressBar />
      <header
        className={cn(
          "sticky top-0 z-40 w-full border-b transition-all duration-300",
          scrolled
            ? "border-border bg-white/92 backdrop-blur-xl shadow-[0_4px_24px_rgba(14,28,43,0.05)]"
            : "border-border/70 bg-[#FAF8F4]/95 backdrop-blur-md",
        )}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-6 lg:px-12">
          {/* H&W-inspired Architectural Brand Lockup */}
          <Link href="/" className="group flex items-center gap-3">
            <span className="font-display text-2xl font-semibold tracking-tight text-navy">
              S<span className="font-display-italic text-gold">&amp;</span>A
            </span>
            <span className="h-5 w-px bg-border" aria-hidden />
            <span className="flex flex-col leading-none">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-navy">
                Sterling &amp; Associates
              </span>
              <span className="mt-0.5 text-[9px] font-medium uppercase tracking-[0.22em] text-slate-light">
                Family Law · San Francisco
              </span>
            </span>
          </Link>

          {/* Crisp Uppercase Tracked Navigation */}
          <nav className="hidden items-center gap-6 lg:flex">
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
                        "flex items-center gap-1 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors",
                        isActive
                          ? "text-navy"
                          : "text-slate hover:text-navy",
                      )}
                    >
                      {link.label}
                      <ChevronDown className="h-3 w-3 opacity-70" />
                    </Link>
                    {practiceOpen && (
                      <div className="absolute left-0 top-full w-72 pt-2 animate-fade-in">
                        <div className="rounded-xl border border-border bg-white p-1.5 shadow-2xl">
                          {practiceAreas.map((pa) => (
                            <Link
                              key={pa.slug}
                              href={`/practice-areas/${pa.slug}`}
                              className="block rounded-lg px-3.5 py-2 text-xs font-medium text-slate transition-colors hover:bg-[#F7F5F0] hover:text-navy"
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
                    "py-2 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors",
                    isActive
                      ? "text-navy"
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
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-white px-3.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-navy transition-colors hover:border-gold"
            >
              <Sparkles className="h-3.5 w-3.5 text-gold" />
              Workspace
            </Link>
            <Link
              href="/consult"
              className="group inline-flex h-9 items-center gap-2 rounded-lg bg-navy px-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-navy-800"
            >
              <span>Book Consultation</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-gold transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <button
            className="rounded-lg border border-border bg-white p-2 text-navy lg:hidden"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="border-t border-border bg-white lg:hidden animate-fade-in">
            <nav className="flex flex-col gap-1 px-6 py-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-slate hover:bg-[#F7F5F0] hover:text-navy"
                >
                  {link.label}
                </Link>
              ))}
              <div className="my-2 h-px bg-border" />
              <Link
                href="/dashboard"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-navy hover:bg-[#F7F5F0]"
              >
                <Sparkles className="h-4 w-4 text-gold" />
                Workspace Dashboard
              </Link>
              <Link
                href="/consult"
                onClick={() => setMobileOpen(false)}
                className="mt-2 flex h-11 items-center justify-center gap-2 rounded-lg bg-navy px-5 text-xs font-semibold uppercase tracking-[0.14em] text-ivory"
              >
                Book Consultation
                <ArrowUpRight className="h-4 w-4 text-gold" />
              </Link>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
