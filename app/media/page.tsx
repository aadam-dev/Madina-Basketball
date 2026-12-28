"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/lib/i18n/client";
import MediaGrid, { type MediaItem } from "@/components/media/MediaGrid";
import {
  BUILD_CLIPS,
  BUILD_PHOTOS,
  LAUNCH_CLIPS,
  LAUNCH_PHOTOS,
  LEGENDS_CLIPS,
  PICKUP_CLIPS,
  POSTERS,
  RIVALRY_CLIPS,
} from "@/lib/media";

const TABS = ["highlights", "launch", "legends", "pickup", "build", "events"] as const;
type Tab = (typeof TABS)[number];

interface Section {
  eyebrow: string;
  title: string;
  subtitle: string;
  groups: { label?: string; items: MediaItem[] }[];
}

export default function MediaPage() {
  const { t } = useI18n();
  const m = t.media;
  const [tab, setTab] = useState<Tab>("highlights");

  // Deep links such as /media#launch
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    const match = TABS.find((id) => id === hash);
    if (match) setTab(match);
  }, []);

  const tabs: { id: Tab; label: string }[] = [
    { id: "highlights", label: m.tabHighlights },
    { id: "launch",     label: m.tabLaunch },
    { id: "legends",    label: m.tabLegends },
    { id: "pickup",     label: m.tabPickup },
    { id: "build",      label: m.tabBuild },
    { id: "events",     label: m.tabEvents },
  ];

  const sections: Record<Tab, Section> = {
    highlights: { eyebrow: m.hlEyebrow, title: m.hlTitle, subtitle: m.hlSubtitle, groups: [{ items: RIVALRY_CLIPS }] },
    launch: {
      eyebrow: m.launchEyebrow, title: m.launchTitle, subtitle: m.launchSubtitle,
      groups: [{ label: m.clipsLabel, items: LAUNCH_CLIPS }, { label: m.photosLabel, items: LAUNCH_PHOTOS }],
    },
    legends: { eyebrow: m.legendsEyebrow, title: m.legendsTitle, subtitle: m.legendsSubtitle, groups: [{ items: LEGENDS_CLIPS }] },
    pickup: { eyebrow: m.pickupEyebrow, title: m.pickupTitle, subtitle: m.pickupSubtitle, groups: [{ items: PICKUP_CLIPS }] },
    build: {
      eyebrow: m.buildEyebrow, title: m.buildTitle, subtitle: m.buildSubtitle,
      groups: [
        { label: t.journey.beforeLabel, items: [...BUILD_CLIPS.before, ...BUILD_PHOTOS.before] },
        { label: t.journey.duringLabel, items: [...BUILD_CLIPS.during, ...BUILD_PHOTOS.during] },
        { label: t.journey.afterLabel, items: [...BUILD_CLIPS.after, ...BUILD_PHOTOS.after] },
      ],
    },
    events: { eyebrow: m.eventsEyebrow, title: m.eventsTitle, subtitle: m.eventsSubtitle, groups: [{ items: POSTERS }] },
  };
  const section = sections[tab];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden court-lines" style={{ minHeight: "38vh" }}>
        {/* ambient video tint */}
        <video
          autoPlay loop muted playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-20 scale-105"
        >
          <source src="/videos/clips/preview/launch-tipoff-crowd.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/60 via-transparent to-[#0a0a0a]" />
        {/* left orange bar */}
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#ff6b35]" />

        <div className="relative z-10 container mx-auto px-6 lg:px-8 flex flex-col justify-end pb-16 pt-28">
          <span className="pill bg-[#ff6b35]/15 text-[#ff6b35] border border-[#ff6b35]/30 mb-4 self-start">
            {t.media.heroBadge}
          </span>
          <h1
            className="uppercase font-black leading-none tracking-tight"
            style={{ fontSize: "clamp(2.8rem,8vw,6rem)", letterSpacing: "-0.04em" }}
          >
            {t.media.heroTitle1}&nbsp;
            <span className="text-[#ff6b35]">{t.media.heroTitle2}</span>
          </h1>
          <p className="mt-4 text-white/60 max-w-xl text-base">
            {t.media.heroSubtitle}
          </p>
        </div>
      </section>

      {/* ── Tab Bar ──────────────────────────────────────────────────────── */}
      <div className="sticky top-[4.5rem] lg:top-[5.5rem] z-40 bg-[#0d0d0d]/95 backdrop-blur-sm border-b border-white/8">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="flex gap-1 overflow-x-auto scrollbar-hide py-3">
            {tabs.map((entry) => (
              <button
                key={entry.id}
                type="button"
                aria-pressed={tab === entry.id}
                onClick={() => setTab(entry.id)}
                className={`px-5 py-2 rounded-lg font-bold text-xs tracking-widest uppercase transition-all whitespace-nowrap ${
                  tab === entry.id
                    ? "bg-[#ff6b35] text-white shadow-lg shadow-[#ff6b35]/25"
                    : "text-white/60 hover:text-white hover:bg-white/8"
                }`}
              >
                {entry.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Content ──────────────────────────────────────────────────────── */}
      <div className="container mx-auto px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="mb-1 text-xs uppercase tracking-widest text-white/60">{section.eyebrow}</p>
          <h2 className="text-3xl font-black uppercase tracking-tight">{section.title}</h2>
          <p className="mt-2 max-w-lg text-sm text-white/60">{section.subtitle}</p>
        </div>
        <div className="space-y-12">
          {section.groups.map((group, i) => (
            <div key={`${tab}-${i}`}>
              {group.label && <h3 className="mb-4 text-lg font-black uppercase tracking-tight">{group.label}</h3>}
              <MediaGrid items={group.items} />
            </div>
          ))}
        </div>
      </div>

      {/* ── CTA Strip ────────────────────────────────────────────────────── */}
      <section className="border-t border-white/8 bg-[#0d0d0d] py-14">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <p className="text-white/40 text-xs tracking-widest uppercase mb-3">{t.media.ctaEyebrow}</p>
          <h3 className="text-2xl font-black uppercase tracking-tight mb-6">
            {t.media.ctaTitle}
          </h3>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-3 bg-[#ff6b35] text-white font-bold text-sm rounded-lg hover:bg-[#e55a2b] transition-colors"
          >
            {t.media.ctaBtn}
          </a>
        </div>
      </section>
    </div>
  );
}
