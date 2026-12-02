"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Scale } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Refined "Opening Statement" architectural curtain entrance on initial load.
 * Plays once per session, then lifts smoothly to reveal the hero.
 */
export function OpeningStatement() {
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const seen = sessionStorage.getItem("lf_opening_seen");
    if (!seen) {
      setVisible(true);
      sessionStorage.setItem("lf_opening_seen", "1");
      const timer = setTimeout(() => setVisible(false), 1450);
      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.85, ease }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-navy text-ivory"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease }}
            className="flex flex-col items-center text-center px-6"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-gold">
              <Scale className="h-5 w-5" />
            </span>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, delay: 0.15, ease }}
              className="mt-5 h-px w-48 origin-center bg-gradient-to-r from-transparent via-gold to-transparent"
            />

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.25, ease }}
              className="mt-5 font-display text-3xl font-normal tracking-wide sm:text-5xl"
            >
              Sterling{" "}
              <span className="font-display-italic text-gold">&amp;</span>{" "}
              Associates
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="mt-2.5 text-[10px] font-semibold uppercase tracking-[0.3em] text-gold/90"
            >
              San Francisco · Est. 1998 · Family Law
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
