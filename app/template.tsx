"use client";

import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { EASE, DURATION } from "@/lib/motion";

/**
 * App Router `template.tsx` remounts on every navigation, so a mount
 * animation here gives a clean page-enter transition without relying on
 * flaky AnimatePresence exit animations. Admin (CMS) routes and reduced-motion
 * users render plainly — no transition.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const isAdmin = pathname?.startsWith("/admin");

  if (reduced || isAdmin) return <>{children}</>;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: DURATION.fast, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}
