"use client";

import { motion, type Variants } from "motion/react";
import { directionVariant, maskReveal, EASE, DURATION, usePrefersReducedMotion } from "@/lib/motion";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  /** Direction the content eases in from. */
  from?: "bottom" | "left" | "right" | "none";
  /** Use a clip-path wipe instead of a translate (great for images). */
  mask?: boolean;
  /** Delay in seconds before the reveal starts. */
  delay?: number;
  /** Override the default semantic element. */
  as?: "div" | "section" | "li" | "span" | "article";
}

/**
 * Scroll-triggered reveal built on Framer Motion `whileInView`.
 * Fires once. Honors `prefers-reduced-motion` (renders instantly visible).
 * Superset of the older `AnimateIn`; used for all new homepage work.
 */
export default function Reveal({
  children,
  className,
  from = "bottom",
  mask = false,
  delay = 0,
  as = "div",
}: RevealProps) {
  const reduced = usePrefersReducedMotion();
  const MotionTag = motion[as];
  const variants: Variants = mask ? maskReveal : directionVariant(from);

  return (
    <MotionTag
      className={className}
      variants={reduced ? undefined : variants}
      initial={reduced ? false : "hidden"}
      whileInView={reduced ? undefined : "show"}
      viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
      transition={{ delay, duration: mask ? DURATION.slow : DURATION.base, ease: EASE }}
    >
      {children}
    </MotionTag>
  );
}
