import type { Metadata } from "next";
import CourtGame from "@/components/play/CourtGame";
import { getMessages } from "@/lib/i18n/server";

export const metadata: Metadata = {
  title: "Play — Madina Basketball",
  description:
    "Shoot on the Madina outdoor court. A 3.05 m rim, real distances, and an arc you can read before you let go.",
};

export default function PlayPage() {
  const { t } = getMessages();
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0c0b0a] text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,107,53,0.16),transparent_52%),radial-gradient(ellipse_at_85%_100%,rgba(0,78,137,0.22),transparent_45%)]"
      />
      <div className="relative mx-auto flex min-h-screen max-w-3xl flex-col px-4 pb-12 pt-8 sm:px-6 sm:pt-10">
        <header className="mb-6 text-center">
          <p className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-[#ff6b35]">{t.play.eyebrow}</p>
          <h1 className="mt-2 font-[family-name:var(--font-poppins)] text-3xl font-black tracking-tight text-white sm:text-4xl">
            {t.play.title}
          </h1>
          <p className="mt-2 text-sm text-white/50">
            {t.play.subtitle}
          </p>
        </header>
        <CourtGame />
      </div>
    </div>
  );
}
