"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import HeroBackground from "@/components/HeroBackground";
import MagneticButton from "@/components/motion/MagneticButton";
import { usePrefersReducedMotion } from "@/lib/motion";

/**
 * Cinematic homepage hero: scroll parallax on the video/texture layers,
 * a kinetic masked-headline reveal, staggered badges/CTAs, and an animated
 * scroll cue. Reduced-motion users get the full content, rendered static.
 */
export default function Hero() {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Parallax: background drifts down & the content lifts/fades as you scroll out.
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-screen flex items-center overflow-hidden bg-[#0a0a0a]">
      {/* Parallax background stack */}
      <motion.div
        className="absolute inset-0"
        style={reduced ? undefined : { y: bgY, scale: bgScale }}
      >
        <HeroBackground />
        <div className="absolute inset-0 bg-black/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-[#0a0a0a]/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/60 via-transparent to-transparent" />
        <div className="absolute inset-0 court-lines opacity-50 pointer-events-none" />
      </motion.div>

      {/* Orange left-edge accent */}
      <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-transparent via-[#ff6b35] to-transparent z-10" />

      <motion.div
        className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-16 sm:py-20 lg:py-28"
        style={reduced ? undefined : { y: contentY, opacity: contentOpacity }}
      >
        <div className="max-w-5xl">
          {/* Badges */}
          <div className="flex flex-wrap gap-3 mb-8">
            {[
              <span key="a" className="pill bg-green-500/20 border border-green-500/40 text-green-300">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse-slow" />
                Court Active
              </span>,
              <span key="b" className="pill bg-white/10 border border-white/20 text-white/70">Est. June 2025</span>,
              <span key="c" className="pill bg-[#ff6b35]/20 border border-[#ff6b35]/40 text-[#ff6b35]">Libya Quarters, Madina</span>,
            ].map((badge, i) => (
              <div key={i} className="animate-fade-up" style={{ animationDelay: `${0.05 + i * 0.06}s` }}>{badge}</div>
            ))}
          </div>

          {/* Kinetic headline */}
          <h1 className="text-[clamp(3.5rem,11vw,9rem)] font-black text-white uppercase tracking-[-0.04em] leading-[0.9] mb-6">
            <span className="block overflow-hidden">
              <span className="block animate-hero-line" style={{ animationDelay: "0.1s" }}>MADINA</span>
            </span>
            <span className="block overflow-hidden">
              <span className="block animate-hero-line" style={{ animationDelay: "0.2s" }}>
                <span className="text-[#ff6b35]">BASKET</span>BALL
              </span>
            </span>
          </h1>

          <p
            className="text-lg sm:text-xl text-white/65 max-w-xl mb-10 font-medium leading-relaxed animate-fade-up"
            style={{ animationDelay: "0.3s" }}
          >
            Community-built. Community-run. Libya Quarters&apos; premier basketball court — home to pick-up games, training, and tournament rivalries.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 animate-fade-up" style={{ animationDelay: "0.38s" }}>
            <MagneticButton>
              <Link
                href="/register"
                data-cursor
                className="inline-flex items-center gap-2.5 px-8 py-4 bg-[#ff6b35] text-white font-bold text-sm uppercase tracking-wider rounded-xl hover:bg-[#e55a2b] transition-colors shadow-xl shadow-[#ff6b35]/25"
              >
                Register to Play <ArrowRight className="w-4 h-4" />
              </Link>
            </MagneticButton>
            <MagneticButton>
              <Link
                href="/journey"
                data-cursor
                className="inline-flex items-center gap-2.5 px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/25 text-white font-bold text-sm uppercase tracking-wider rounded-xl hover:bg-white/20 transition-colors"
              >
                Our Journey
              </Link>
            </MagneticButton>
          </div>

          <div className="flex items-center gap-2 mt-10 text-white/35 text-sm animate-fade-up" style={{ animationDelay: "0.45s" }}>
            <MapPin className="w-4 h-4" />
            Libya Quarters, Madina, Accra, Ghana
          </div>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40 z-10">
        <span className="text-white text-[0.55rem] font-bold tracking-[0.3em] uppercase">Scroll</span>
        <div className="w-px h-8 bg-white/50 animate-scroll-cue" />
      </div>
    </section>
  );
}
