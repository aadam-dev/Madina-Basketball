"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useLenis } from "lenis/react";
import { useI18n } from "@/lib/i18n/client";

export default function FloatingActions() {
  const [visible, setVisible] = useState(false);
  const lenis = useLenis();
  const { t } = useI18n();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTop = () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.1 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Sits just above the Madina bot launcher (which owns bottom-6 right-5),
  // and only appears once the visitor has scrolled.
  return (
    <button
      onClick={scrollTop}
      aria-label={t.floating.backToTop}
      className={`fixed bottom-[5.75rem] right-[1.55rem] z-40 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:bg-white/20 active:scale-95 motion-reduce:transition-none ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <ArrowUp className="h-4 w-4 text-white" />
    </button>
  );
}
