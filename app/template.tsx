"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { EASE, DURATION } from "@/lib/motion";

let hasHydrated = false;

/**
 * App Router `template.tsx` remounts on every navigation, so a mount
 * animation here gives a clean page-enter transition without relying on
 * flaky AnimatePresence exit animations.
 *
 * Initial SSR + hydration renders plainly so page content is immediately
 * visible in HTML and never triggers reduced-motion hydration mismatches.
 * Subsequent client navigations fade opacity only (no `transform`, which
 * would break `position: fixed` and `sticky` descendants).
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");

  useEffect(() => {
    hasHydrated = true;
  }, []);

  if (!hasHydrated || isAdmin) return <>{children}</>;

  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  if (reduced) return <>{children}</>;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: DURATION.fast, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}
