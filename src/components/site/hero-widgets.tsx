"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, TrendingUp, ShieldCheck } from "lucide-react";
import { attorneyPortraits } from "@/lib/data/site";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Floating Smith-Legal-Group-inspired Resolution Statistics widget
 * with animated SVG trend curve.
 */
export function ResolutionStatsWidget() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.35, ease }}
      className="w-64 rounded-2xl border border-border/90 bg-white/95 p-4 shadow-[0_18px_45px_rgba(14,28,43,0.12)] backdrop-blur-md"
    >
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-[11px] font-semibold text-navy">
          <TrendingUp className="h-3.5 w-3.5 text-gold" />
          Resolution Rate
        </span>
        <span className="rounded-full bg-success/10 px-2 py-0.5 text-[10px] font-semibold text-success">
          +96%
        </span>
      </div>

      <div className="mt-2 flex items-baseline gap-2">
        <span className="font-display text-2xl font-semibold text-navy">
          1,200+
        </span>
        <span className="text-[11px] text-slate-light">Families Helped</span>
      </div>

      {/* Animated SVG Area/Line Sparkline */}
      <svg
        viewBox="0 0 220 56"
        className="mt-2 h-14 w-full overflow-visible"
        aria-hidden
      >
        <defs>
          <linearGradient id="lfChartGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c6a463" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#c6a463" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M 4 46 C 35 42, 55 24, 86 28 C 118 32, 140 12, 174 16 C 194 18, 208 8, 216 6 L 216 54 L 4 54 Z"
          fill="url(#lfChartGrad)"
        />
        <motion.path
          d="M 4 46 C 35 42, 55 24, 86 28 C 118 32, 140 12, 174 16 C 194 18, 208 8, 216 6"
          fill="none"
          stroke="#c6a463"
          strokeWidth="2.2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.4, delay: 0.45, ease }}
        />
        <motion.circle
          cx="216"
          cy="6"
          r="3.5"
          fill="#0e1c2b"
          stroke="#c6a463"
          strokeWidth="2"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.35, delay: 1.65 }}
        />
      </svg>

      <div className="mt-1 flex justify-between text-[9.5px] font-medium uppercase tracking-wider text-slate-light">
        <span>Jan</span>
        <span>Mar</span>
        <span>May</span>
        <span>Jul</span>
        <span>Nov</span>
      </div>
    </motion.div>
  );
}

/**
 * Floating dark frosted-glass legal quote card inspired by reference 6.
 */
export function LegalQuoteWidget() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.75, delay: 0.52, ease }}
      className="w-64 rounded-2xl border border-gold/35 bg-navy/85 p-4 text-ivory shadow-[0_20px_50px_rgba(0,0,0,0.45)] backdrop-blur-xl"
    >
      <span className="font-display text-3xl leading-none text-gold">&ldquo;</span>
      <p className="mt-1 font-display text-base leading-snug text-ivory/95">
        The law works for those who know how to apply it with{" "}
        <span className="font-display-italic text-gold">precision</span>.
      </p>
      <p className="mt-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold/80">
        Victoria Sterling · Founding Partner
      </p>
    </motion.div>
  );
}

/**
 * Floating Partner Spotlight mini-card inspired by Smith Legal Group.
 */
export function PartnerMissionWidget() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.48, ease }}
      className="flex items-center gap-3.5 rounded-2xl border border-border/90 bg-white/95 p-3.5 shadow-[0_18px_45px_rgba(14,28,43,0.12)] backdrop-blur-md"
    >
      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-ivory-dim">
        <Image
          src={attorneyPortraits.stf_victoria}
          alt="Victoria Sterling"
          fill
          className="object-cover object-top"
        />
      </div>
      <div className="min-w-0">
        <p className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold">
          <ShieldCheck className="h-3 w-3" />
          Your Rights, Our Mission
        </p>
        <p className="truncate font-display text-base font-semibold text-navy">
          Victoria Sterling
        </p>
        <Link
          href="/consult"
          className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate hover:text-navy"
        >
          Book Consultation <ArrowUpRight className="h-3 w-3 text-gold" />
        </Link>
      </div>
    </motion.div>
  );
}
