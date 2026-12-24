"use client";

import { ReactLenis } from "lenis/react";
import { useReducedMotion } from "motion/react";

/**
 * Site-wide Lenis smooth scroll for public routes.
 *
 * Gated on `prefers-reduced-motion` — reduced-motion users get a plain
 * passthrough (native scroll, no RAF loop). Lenis' default `syncTouch: false`
 * leaves mobile touch scrolling native, so phones keep their expected feel
 * while desktop wheel/trackpad gets the buttery smoothing.
 *
 * Because it mounts as `root`, any descendant can reach the instance with
 * `useLenis()` (e.g. FloatingActions' back-to-top).
 */
export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();

  if (reduced) return <>{children}</>;

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.5,
      }}
    >
      {children}
    </ReactLenis>
  );
}
