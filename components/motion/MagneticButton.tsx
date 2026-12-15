"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useMotionAllowed } from "@/lib/motion";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  /** How strongly the element follows the pointer (0–1). */
  strength?: number;
}

/**
 * Wraps a CTA so it drifts toward the pointer on hover, then springs back.
 * Desktop-pointer only — on touch/reduced-motion it renders a static wrapper
 * so the underlying link/button behaves exactly as normal.
 */
export default function MagneticButton({ children, className = "", strength = 0.35 }: MagneticButtonProps) {
  const allowed = useMotionAllowed();
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 250, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 250, damping: 18, mass: 0.4 });

  if (!allowed) {
    return <span className={`inline-flex ${className}`}>{children}</span>;
  }

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set((e.clientX - cx) * strength);
    y.set((e.clientY - cy) * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ x: sx, y: sy }}
      className={`inline-flex ${className}`}
    >
      {children}
    </motion.div>
  );
}
