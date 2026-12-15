/**
 * Shared motion tokens & hooks for the site-wide animation system.
 *
 * One source of truth for easing, durations, and reusable Framer Motion
 * variants so every animated surface feels part of the same brand language.
 * The signature easing mirrors the CSS `cubic-bezier(0.22, 1, 0.36, 1)` used
 * by the older hand-rolled components (AnimateIn, drawLine) for consistency.
 */

"use client";

import { useEffect, useState } from "react";
import { type Variants, type Transition } from "motion/react";

/** Signature easing — an easeOutExpo-like curve used across the whole site. */
export const EASE = [0.22, 1, 0.36, 1] as const;

/** Duration scale (seconds). */
export const DURATION = {
  fast: 0.4,
  base: 0.6,
  slow: 0.9,
} as const;

export const baseTransition: Transition = { duration: DURATION.base, ease: EASE };

/* ─── Reveal variants ─────────────────────────────────────────────── */

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: baseTransition },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: baseTransition },
};

export const fadeLeft: Variants = {
  hidden: { opacity: 0, x: -32 },
  show: { opacity: 1, x: 0, transition: baseTransition },
};

export const fadeRight: Variants = {
  hidden: { opacity: 0, x: 32 },
  show: { opacity: 1, x: 0, transition: baseTransition },
};

/** Clip-path wipe reveal — great for image tiles. */
export const maskReveal: Variants = {
  hidden: { clipPath: "inset(0 0 100% 0)", opacity: 0 },
  show: {
    clipPath: "inset(0 0 0% 0)",
    opacity: 1,
    transition: { duration: DURATION.slow, ease: EASE },
  },
};

/* ─── Stagger ─────────────────────────────────────────────────────── */

export const staggerParent = (stagger = 0.09, delayChildren = 0): Variants => ({
  hidden: {},
  show: {
    transition: { staggerChildren: stagger, delayChildren },
  },
});

export const staggerChild: Variants = fadeUp;

/** Kinetic headline word/line reveal — pairs with a `staggerParent`. */
export const wordReveal: Variants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: DURATION.slow, ease: EASE } },
};

/** Map a `from` direction to the matching reveal variant. */
export function directionVariant(from: "bottom" | "left" | "right" | "none"): Variants {
  switch (from) {
    case "left":
      return fadeLeft;
    case "right":
      return fadeRight;
    case "none":
      return fadeIn;
    default:
      return fadeUp;
  }
}

/* ─── Capability hooks ────────────────────────────────────────────── */

/**
 * True only on non-touch, fine-pointer devices — used to gate heavy or
 * pointer-driven effects (smooth scroll, custom cursor, magnetic buttons).
 * SSR-safe: returns false until mounted so nothing flashes on the server.
 */
export function useIsDesktopPointer(): boolean {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setOk(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return ok;
}

/**
 * SSR-safe `prefers-reduced-motion` hook.
 * Returns `true` during SSR and initial hydration so server and client always
 * render identical markup (avoiding hydration mismatches and hidden SSR content),
 * then syncs with the user's media query after mount.
 */
export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(true);
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) {
      setReduced(false);
      return;
    }
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return reduced;
}

/**
 * Gate for rich/pointer-driven motion: desktop pointer AND motion not reduced.
 * Reveals should use `usePrefersReducedMotion` directly instead, since they still run
 * (simplified) on mobile.
 */
export function useMotionAllowed(): boolean {
  const reduced = usePrefersReducedMotion();
  const desktop = useIsDesktopPointer();
  return desktop && !reduced;
}
