"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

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
 *
 * The native CSS smooth-scroll conflict is handled in globals.css: Lenis adds
 * `.lenis.lenis-smooth` to <html>, which forces `scroll-behavior: auto`.
 */

/**
 * Lenis keeps its scroll position across App Router navigations (it stays
 * mounted), so without this a new page would open wherever the last one was
 * scrolled to. Reset to the top on every path change.
 */
function ScrollReset() {
  const pathname = usePathname();
  const lenis = useLenis();
  useEffect(() => {
    lenis?.scrollTo(0, { immediate: true });
  }, [pathname, lenis]);
  return null;
}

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
        // Let Lenis own in-page hash links (e.g. the kids page's #enrol /
        // #learn) so a click reliably settles on the target section instead of
        // racing the smooth-scroll.
        anchors: true,
      }}
    >
      <ScrollReset />
      {children}
    </ReactLenis>
  );
}
