"use client";

interface MarqueeProps {
  items: string[];
  /** Reverse the scroll direction. */
  reverse?: boolean;
  /** Seconds for one full loop (lower = faster). */
  speed?: number;
  className?: string;
}

/**
 * Seamless scrolling ticker band. Renders the item set twice so the
 * `animate-marquee` keyframe (0 → -50%) loops with no visible seam.
 * Pauses on hover. Purely CSS — safe and cheap on every device; the
 * keyframe is a no-op under `prefers-reduced-motion` via the global rule.
 */
export default function Marquee({ items, reverse = false, speed = 32, className = "" }: MarqueeProps) {
  const loop = [...items, ...items];

  return (
    <div
      className={`group relative flex overflow-hidden border-y border-white/8 bg-[#0d0d0d] py-4 ${className}`}
      role="presentation"
    >
      {/* Edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#0d0d0d] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#0d0d0d] to-transparent" />

      <div
        className="flex shrink-0 items-center whitespace-nowrap animate-marquee group-hover:[animation-play-state:paused]"
        style={{ animationDuration: `${speed}s`, animationDirection: reverse ? "reverse" : "normal" }}
      >
        {/*
          Spacing lives in each item's `pe-8` rather than a container `gap` so
          every one of the 2×N items is the same width. A container `gap` would
          leave the duplicated set half a gap short, so the `-50%` keyframe would
          jump each loop; uniform items make it seamless.
        */}
        {loop.map((item, i) => (
          <span key={i} className="flex items-center gap-8 pe-8 text-sm font-black uppercase tracking-[0.2em] text-white/70">
            {item}
            <span className="text-[#ff6b35]" aria-hidden>●</span>
          </span>
        ))}
      </div>
    </div>
  );
}
