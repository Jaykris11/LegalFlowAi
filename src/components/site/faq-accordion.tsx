"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { homeFaqs } from "@/lib/data/site";
import { cn } from "@/lib/utils";

export function FaqAccordion() {
  const [openIdx, setOpenIdx] = React.useState<number | null>(0);

  return (
    <div className="divide-y divide-border border-y border-border">
      {homeFaqs.map((faq, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={faq.q} className="py-5">
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 text-left"
            >
              <div className="flex items-baseline gap-4">
                <span className="text-[11px] font-semibold tracking-[0.2em] text-gold">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-xl font-medium text-navy sm:text-2xl">
                  {faq.q}
                </span>
              </div>
              <span
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
                  isOpen
                    ? "rotate-45 border-navy bg-navy text-gold"
                    : "border-border bg-white text-navy hover:border-gold",
                )}
              >
                <Plus className="h-4 w-4" />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="pt-3 pl-9 text-sm leading-relaxed text-slate sm:max-w-2xl">
                    {faq.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
