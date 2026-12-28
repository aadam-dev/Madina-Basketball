"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useMotionAllowed } from "@/lib/motion";

/**
 * Desktop-only custom cursor: an exact-tracking dot plus a springy trailing
 * ring that grows over interactive `[data-cursor]` targets. Fully absent on
 * touch devices and for reduced-motion users (returns null → native cursor).
 */
export default function CustomCursor() {
  const allowed = useMotionAllowed();
  return allowed ? <Cursor /> : null;
}

function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 300, damping: 28, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 300, damping: 28, mass: 0.5 });

  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    let active = false;

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      if (!active) {
        // Hide the native pointer only once our dot is positioned and about to
        // show, so the page never has *no* visible cursor.
        active = true;
        root.classList.add("has-custom-cursor");
        setVisible(true);
      }
      const target = (e.target as HTMLElement)?.closest?.("[data-cursor], a, button");
      setHovering(!!target);
    };
    const leave = () => {
      active = false;
      root.classList.remove("has-custom-cursor");
      setVisible(false);
    };

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", leave);
      root.classList.remove("has-custom-cursor");
    };
  }, [x, y]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[70]" style={{ opacity: visible ? 1 : 0 }}>
      {/* Trailing ring */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        className="absolute -ml-4 -mt-4 h-8 w-8"
      >
        <motion.div
          animate={{ scale: hovering ? 1.8 : 1, opacity: hovering ? 0.9 : 0.5 }}
          transition={{ duration: 0.2 }}
          className="h-full w-full rounded-full border border-[#ff6b35]"
        />
      </motion.div>
      {/* Exact dot */}
      <motion.div
        style={{ x, y }}
        className="absolute -ml-1 -mt-1 h-2 w-2"
      >
        <motion.div
          animate={{ scale: hovering ? 0 : 1 }}
          transition={{ duration: 0.2 }}
          className="h-full w-full rounded-full bg-[#ff6b35]"
        />
      </motion.div>
    </div>
  );
}
