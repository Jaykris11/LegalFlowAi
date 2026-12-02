"use client";

import * as React from "react";
import {
  motion,
  useScroll,
  useSpring,
  useInView,
  animate,
} from "framer-motion";
import { cn } from "@/lib/utils";

const editorialEase = [0.22, 1, 0.36, 1] as const;

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[2px] origin-left bg-gradient-to-r from-gold/60 via-gold to-gold-soft"
    />
  );
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 24,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay, ease: editorialEase }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function MaskedLine({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <span className={cn("block overflow-hidden", className)}>
      <motion.span
        className="block"
        initial={{ y: "105%", opacity: 0 }}
        animate={{ y: "0%", opacity: 1 }}
        transition={{ duration: 0.85, delay, ease: editorialEase }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function StaggerGrid({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.1,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 24 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.65, ease: editorialEase },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedCounter({
  value,
  className,
}: {
  value: string;
  className?: string;
}) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const hasAnimatedRef = React.useRef(false);

  const parsed = React.useMemo(() => {
    const m = value.match(/^([^\d]*)([\d,]+)(.*)$/);
    if (!m) return null;
    return {
      prefix: m[1],
      numeric: parseInt(m[2].replace(/,/g, ""), 10),
      suffix: m[3],
      hasComma: m[2].includes(","),
    };
  }, [value]);

  const [display, setDisplay] = React.useState(value);

  React.useEffect(() => {
    if (!isInView || !parsed || hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;

    const { prefix, numeric, suffix, hasComma } = parsed;
    const controls = animate(0, numeric, {
      duration: 1.5,
      ease: editorialEase,
      onUpdate(latest) {
        const rounded = Math.round(latest);
        const formatted = hasComma
          ? rounded.toLocaleString("en-US")
          : String(rounded);
        setDisplay(`${prefix}${formatted}${suffix}`);
      },
      onComplete() {
        const formatted = hasComma
          ? numeric.toLocaleString("en-US")
          : String(numeric);
        setDisplay(`${prefix}${formatted}${suffix}`);
      },
    });
    return () => controls.stop();
  }, [isInView, parsed]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {display}
    </span>
  );
}

export function RotatingSeal({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
