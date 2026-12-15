"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { ReactLenis, type LenisRef } from "lenis/react";
import "lenis/dist/lenis.css";
import { usePrefersReducedMotion } from "@/lib/motion";

/**
 * Site-wide Lenis smooth scroll for public routes.
 *
 * Gated on `prefers-reduced-motion` via an SSR-safe hook — reduced-motion users
 * never mount Lenis (native scroll, no RAF loop) and children never remount.
 * Lenis' default `syncTouch: false` leaves mobile touch scrolling native, so
 * phones keep their expected feel while desktop wheel/trackpad gets smoothing.
 *
 * Because `ReactLenis` mounts as `root`, any descendant can reach the instance
 * with `useLenis()` (e.g. FloatingActions' back-to-top, Header's menu lock).
 */
export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const reduced = usePrefersReducedMotion();
  const pathname = usePathname();
  const lenisRef = useRef<LenisRef>(null);
  const prevPathname = useRef(pathname);

  useEffect(() => {
    if (prevPathname.current === pathname) return;
    prevPathname.current = pathname;

    const lenis = lenisRef.current?.lenis;
    if (!lenis) return;

    if (window.location.hash) {
      const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
      if (target) {
        lenis.scrollTo(target, { immediate: true, force: true });
        return;
      }
    }

    lenis.scrollTo(0, { immediate: true, force: true });
  }, [pathname]);

  return (
    <>
      {!reduced && (
        <ReactLenis
          ref={lenisRef}
          root
          options={{
            lerp: 0.1,
            smoothWheel: true,
            wheelMultiplier: 1,
            touchMultiplier: 1.5,
            anchors: true,
            stopInertiaOnNavigate: true,
          }}
        />
      )}
      {children}
    </>
  );
}
