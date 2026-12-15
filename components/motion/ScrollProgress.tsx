"use client";

import { motion, useScroll, useSpring, useReducedMotion } from "motion/react";

/**
 * Thin brand-orange progress bar pinned to the very top of the viewport,
 * tracking overall page scroll. Sits above the sticky header (z-[60]).
 * Hidden entirely for reduced-motion users.
 */
export default function ScrollProgress() {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  if (reduced) return null;

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[#ff6b35] via-[#ffd23f] to-[#ff6b35]"
    />
  );
}
