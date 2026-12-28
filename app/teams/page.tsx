import { Users, Trophy, Calendar, Target, ArrowRight, Video, Star } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { getMessages } from "@/lib/i18n/server";

export const metadata = {
  title: "Teams & Community",
  description:
    "The teams, programs and community behind Madina Basketball — Zurak, the Madina Old Gees, youth development and community events in Accra.",
  alternates: { canonical: "/teams" },
};

export default function Teams() {
  const { t } = getMessages();
  const rivalryCardIcons = [Target, Users, Trophy];
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">

      {/* ── Hero ── */}
      <section className="relative overflow-hidden court-lines border-b border-white/6 min-h-[340px] lg:min-h-[420px]">
        <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-transparent via-[#ff6b35] to-transparent" />

        {/* Hero photo — desktop only */}
        <div className="hidden lg:block absolute right-0 top-0 h-full w-[48%] pointer-events-none">
          <Image
            src="/images/events/launch-day/courtsidemadinafans.jpg"
            alt="Fans courtside at Madina Basketball"
            fill
            priority
            className="object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/55 to-[#0a0a0a]/10" />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0a0a0a] to-transparent" />
          {/* Floating stat */}
          <div className="absolute bottom-8 right-8 bg-black/60 border border-white/15 backdrop-blur-sm rounded-xl px-4 py-3 text-right">
            <div className="text-white font-black text-xl">{t.teams.statValue}</div>
            <div className="text-white/50 text-[0.6rem] uppercase tracking-widest font-bold">{t.teams.statLabel}</div>
          </div>
        </div>

        <div className="container mx-auto px-6 lg:px-8 py-16 lg:py-24 relative z-10">
          <div className="max-w-xl">
            <span className="pill bg-[#ff6b35]/15 text-[#ff6b35] border border-[#ff6b35]/30 mb-5 inline-flex">
              {t.teams.heroBadge}
            </span>
            <h1
              className="font-black uppercase leading-none mb-5"
              style={{ fontSize: "clamp(2.8rem,8vw,6rem)", letterSpacing: "-0.04em" }}
            >
              {t.teams.heroTitle1}<br />
              <span className="text-[#ff6b35]">{t.teams.heroTitle2}</span>
            </h1>
            <p className="text-white/55 max-w-xl text-base leading-relaxed">
              {t.teams.heroSubtitle}
            </p>
          </div>
        </div>
      </section>

      {/* ── Madina Basketball Hub ── */}
      <section className="py-12 sm:py-16 lg:py-20 bg-[#0d0d0d]">
        <div className="container mx-auto px-6 lg:px-8 max-w-5xl">
          <p className="text-[#ff6b35] font-bold text-xs uppercase tracking-[0.25em] mb-3">{t.teams.hubEyebrow}</p>
          <h2 className="text-3xl font-black uppercase tracking-tight mb-6 orange-rule">{t.teams.hubTitle}</h2>
          <p className="text-white/60 leading-relaxed mb-6">
            {t.teams.hubText}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {t.teams.hubItems.map((item, i) => (
              <div key={i} className="flex items-start gap-3 bg-[#111] border border-white/8 rounded-xl px-4 py-3">
                <div className="w-1.5 h-1.5 rounded-full bg-[#ff6b35] mt-2 flex-shrink-0" />
                <span className="text-white/65 text-sm leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Saturday Rivalry ── */}
      <section className="py-12 sm:py-16 lg:py-20 overflow-hidden">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="relative bg-[#111] border border-white/8 rounded-3xl p-8 md:p-12 overflow-hidden max-w-5xl mx-auto">
            {/* Decorative glows */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-[#ff6b35]/8 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#004e89]/8 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl pointer-events-none" />

            <div className="relative">
              <span className="pill bg-white/6 border border-white/10 text-white/50 text-[0.65rem] mb-6 mx-auto inline-flex">
                {t.teams.rivalryBadge}
              </span>

              <div className="text-center mb-10">
                <h2
                  className="font-black uppercase leading-none mb-4"
                  style={{ fontSize: "clamp(2.2rem,7vw,5rem)", letterSpacing: "-0.04em" }}
                >
                  <span className="text-[#ff6b35]">OLD GEES</span>
                  <span className="text-white/20 mx-3 text-3xl align-middle">VS</span>
                  <span className="text-[#004e89]">YOUNGINS</span>
                </h2>
                <p className="text-white/50 max-w-2xl mx-auto text-base leading-relaxed">
                  {t.teams.rivalrySubtitle}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-10">
                {t.teams.rivalryStats.map(({ value, label }, i) => (
                  <div key={label} className="bg-[#0a0a0a]/80 border border-white/8 rounded-2xl py-6 text-center">
                    <div className="text-3xl font-black mb-1" style={{ color: ["#ff6b35", "white", "#004e89"][i] }}>{value}</div>
                    <div className="text-white/35 text-[0.6rem] font-bold uppercase tracking-widest">{label}</div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
                {t.teams.rivalryCards.map(({ title, text }, i) => {
                  const Icon = rivalryCardIcons[i];
                  return (
                  <div key={title} className="flex flex-col items-center text-center">
                    <div className="w-11 h-11 bg-[#ff6b35]/10 rounded-xl flex items-center justify-center mb-3">
                      <Icon className="w-5 h-5 text-[#ff6b35]" />
                    </div>
                    <h4 className="text-white font-black text-sm uppercase tracking-tight mb-1">{title}</h4>
                    <p className="text-white/45 text-sm">{text}</p>
                  </div>
                  );
                })}
              </div>

              <div className="text-center">
                <Link
                  href="/media"
                  className="inline-flex items-center gap-2 px-7 py-3 bg-[#ff6b35] text-white font-bold text-sm rounded-xl hover:bg-[#e55a2b] transition-colors uppercase tracking-wider"
                >
                  <Video className="w-4 h-4" />
                  {t.teams.rivalryCta}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── The Teams ── */}
      <section className="py-12 sm:py-16 lg:py-20 bg-[#0d0d0d]">
        <div className="container mx-auto px-6 lg:px-8">
          <p className="text-[#ff6b35] font-bold text-xs uppercase tracking-[0.25em] mb-3">{t.teams.teamsEyebrow}</p>
          <h2 className="text-3xl font-black uppercase tracking-tight mb-10">{t.teams.teamsTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">

            {/* Zurak — The Youngins */}
            <div className="group bg-[#111] border border-white/8 rounded-2xl p-8 hover:border-[#004e89]/50 transition-all duration-300 text-center">
              <div className="w-16 h-16 bg-[#004e89]/15 border border-[#004e89]/25 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform">
                <Trophy className="w-8 h-8 text-[#004e89]" />
              </div>
              <div className="text-[#004e89] font-black text-xs uppercase tracking-widest mb-2">{t.teams.zurakTag}</div>
              <h3 className="text-2xl font-black uppercase tracking-tight mb-4">{t.teams.zurakName}</h3>
              <p className="text-white/50 leading-relaxed text-sm mb-5">
                {t.teams.zurakText}
              </p>
              <p className="text-[#004e89] font-bold text-xs italic">{t.teams.zurakQuote}</p>
            </div>

            {/* Madina Old Gees */}
            <div className="group bg-[#111] border border-white/8 rounded-2xl p-8 hover:border-[#ff6b35]/50 transition-all duration-300 text-center">
              <div className="w-16 h-16 bg-[#ff6b35]/10 border border-[#ff6b35]/25 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform">
                <Users className="w-8 h-8 text-[#ff6b35]" />
              </div>
              <div className="text-[#ff6b35] font-black text-xs uppercase tracking-widest mb-2">{t.teams.geesTag}</div>
              <h3 className="text-2xl font-black uppercase tracking-tight mb-4">{t.teams.geesName}</h3>
              <p className="text-white/50 leading-relaxed text-sm mb-5">
                {t.teams.geesText}
              </p>
              <p className="text-[#ff6b35] font-bold text-xs italic">{t.teams.geesQuote}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Events ── */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-6 lg:px-8 max-w-4xl">
          <p className="text-[#ff6b35] font-bold text-xs uppercase tracking-[0.25em] mb-3">{t.teams.eventsEyebrow}</p>
          <h2 className="text-3xl font-black uppercase tracking-tight mb-10">{t.teams.eventsTitle}</h2>
          <div className="space-y-4">

            {/* Night of Legends */}
            <div className="bg-[#111] border border-white/8 rounded-2xl p-6 hover:border-[#ff6b35]/30 transition-colors">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <div className="text-[#ff6b35] font-bold text-xs uppercase tracking-[0.2em] mb-1.5">{t.teams.ev1Date}</div>
                  <h3 className="text-xl font-black uppercase tracking-tight">{t.teams.ev1Title}</h3>
                  <p className="text-white/40 text-sm mt-0.5">{t.teams.ev1Sub}</p>
                </div>
                <span className="flex-shrink-0 px-3 py-1 bg-white/8 border border-white/10 text-white/40 text-xs font-bold rounded-full uppercase tracking-wide">
                  {t.teams.ev1Status}
                </span>
              </div>
              <p className="text-white/55 text-sm leading-relaxed mb-4">
                {t.teams.ev1Text}
              </p>
              <Link
                href="/media"
                className="inline-flex items-center gap-1.5 text-[#ff6b35] text-sm font-bold uppercase tracking-wider hover:gap-3 transition-all"
              >
                {t.teams.ev1Cta} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Eid Ball */}
            <div className="bg-[#111] border border-white/8 rounded-2xl p-6 hover:border-[#ffd23f]/30 transition-colors">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <div className="text-[#ffd23f] font-bold text-xs uppercase tracking-[0.2em] mb-1.5">{t.teams.ev2Date}</div>
                  <h3 className="text-xl font-black uppercase tracking-tight">{t.teams.ev2Title}</h3>
                  <p className="text-white/40 text-sm mt-0.5">{t.teams.ev2Sub}</p>
                </div>
                <span className="flex-shrink-0 px-3 py-1 bg-[#ffd23f]/10 border border-[#ffd23f]/30 text-[#ffd23f] text-xs font-bold rounded-full uppercase tracking-wide">
                  {t.teams.ev2Status}
                </span>
              </div>
              <p className="text-white/55 text-sm leading-relaxed">
                {t.teams.ev2Text}
              </p>
            </div>

            {/* Opening Game */}
            <div className="bg-[#111] border border-white/8 rounded-2xl p-6 hover:border-[#004e89]/30 transition-colors">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <div className="text-[#004e89] font-bold text-xs uppercase tracking-[0.2em] mb-1.5">{t.teams.ev3Date}</div>
                  <h3 className="text-xl font-black uppercase tracking-tight">{t.teams.ev3Title}</h3>
                  <p className="text-white/40 text-sm mt-0.5">{t.teams.ev3Sub}</p>
                </div>
                <span className="flex-shrink-0 px-3 py-1 bg-green-500/10 border border-green-500/30 text-green-400 text-xs font-bold rounded-full uppercase tracking-wide">
                  {t.teams.ev3Status}
                </span>
              </div>
              <p className="text-white/55 text-sm leading-relaxed mb-4">
                {t.teams.ev3Text}
              </p>
              <Link
                href="/media"
                className="inline-flex items-center gap-1.5 text-[#004e89] text-sm font-bold uppercase tracking-wider hover:gap-3 transition-all"
              >
                {t.teams.ev3Cta} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="border-t border-white/6 py-12 sm:py-16 lg:py-20 bg-[#0d0d0d]">
        <div className="container mx-auto px-6 lg:px-8 text-center max-w-2xl">
          <h2 className="text-2xl font-black uppercase tracking-tight mb-4">{t.teams.ctaTitle}</h2>
          <p className="text-white/45 max-w-md mx-auto mb-8 text-sm">
            {t.teams.ctaText}
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/register"
              className="px-8 py-3 bg-[#ff6b35] text-white font-bold text-sm rounded-lg hover:bg-[#e55a2b] transition-colors uppercase tracking-wider"
            >
              {t.teams.ctaRegister}
            </Link>
            <Link
              href="/contact"
              className="px-8 py-3 bg-white/8 border border-white/15 text-white font-bold text-sm rounded-lg hover:bg-white/15 transition-colors uppercase tracking-wider"
            >
              {t.teams.ctaContact}
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
