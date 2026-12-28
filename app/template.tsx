"use client";

import { usePathname } from "next/navigation";

/**
 * App Router `template.tsx` remounts on every navigation, so the `.page-enter`
 * CSS animation replays on each page as a clean enter transition.
 *
 * It is deliberately CSS-driven rather than a Framer `motion.div`:
 *  - content is never server-rendered at `opacity: 0`, so it shows even if JS
 *    is slow or fails,
 *  - there is no `useReducedMotion()` branch, so no hydration mismatch
 *    (reduced-motion is handled purely in CSS), and
 *  - no transform lingers on the wrapper after the animation, so
 *    `position: fixed` / `sticky` descendants (lightboxes, modals, sticky
 *    panels) keep anchoring to the viewport.
 *
 * Admin (CMS) routes render plainly — no transition.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return <>{children}</>;
  return <div className="page-enter">{children}</div>;
}
