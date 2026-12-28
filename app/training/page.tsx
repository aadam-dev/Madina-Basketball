import { Calendar, Users, Target, Trophy, Heart, Clock, Star, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import AnimateIn from "@/components/AnimateIn";
import { getMessages } from "@/lib/i18n/server";

export const metadata = {
  title: "Training",
  description:
    "Basketball training at Madina — coaching and development sessions for players of all levels at the community court in Libya Quarters, Accra.",
  alternates: { canonical: "/training" },
};

export default function Training() {
  const { t } = getMessages();
  const focusIcons = [Target, Heart, Users, Trophy, Star, Calendar];
  const focus = t.training.focus.map((f, i) => ({ icon: focusIcons[i], ...f }));
  const eventIcons = [Trophy, Star, Calendar];
  const events = t.training.events.map((e, i) => ({ icon: eventIcons[i], ...e }));

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">

      {/* ── Hero ── */}
      <section className="relative overflow-hidden court-lines border-b border-white/6 min-h-[340px] lg:min-h-[420px]">
        <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-transparent via-[#ff6b35] to-transparent" />

        {/* Hero photo — desktop only */}
        <div className="hidden lg:block absolute right-0 top-0 h-full w-[48%] pointer-events-none">
          <Image
            src="/images/events/launch-day/rebound-hustle.jpg"
            alt="Training session at Madina Basketball"
            fill
            priority
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/55 to-[#0a0a0a]/10" />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0a0a0a] to-transparent" />
          {/* Floating badge */}
          <div className="absolute top-8 right-8 flex items-center gap-2 bg-green-500/20 border border-green-500/40 backdrop-blur-sm rounded-full px-4 py-2">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-green-300 text-xs font-bold uppercase tracking-wider">{t.training.weeklyBadge}</span>
          </div>
        </div>

        <div className="container mx-auto px-6 lg:px-8 py-16 lg:py-24 relative z-10">
          <div className="max-w-xl">
            <span className="pill bg-green-500/20 border border-green-500/40 text-green-300 mb-5 inline-flex">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              {t.training.badgeActive}
            </span>
            <h1
              className="font-black uppercase leading-none mb-5"
              style={{ fontSize: "clamp(2.8rem,8vw,6rem)", letterSpacing: "-0.04em" }}
            >
              {t.training.heroTitle1}<br />
              <span className="text-[#ff6b35]">{t.training.heroTitle2}</span>
            </h1>
            <p className="text-white/55 max-w-xl text-base leading-relaxed">
              {t.training.heroSubtitle}
            </p>
          </div>
        </div>
      </section>

      {/* ── Kids programme ── */}
      <section className="border-b border-white/6 py-12 sm:py-16">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="mx-auto grid max-w-6xl gap-8 rounded-3xl border border-[#ff6b35]/30 bg-gradient-to-br from-[#ff6b35]/15 to-transparent p-8 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:p-12">
            <div>
              <p className="text-[#ff6b35] font-bold text-xs uppercase tracking-[0.25em] mb-3">{t.training.minisEyebrow}</p>
              <h2 className="text-3xl font-black uppercase tracking-tight mb-4 sm:text-4xl">{t.training.minisTitle}</h2>
              <p className="text-white/60 leading-relaxed mb-6 max-w-xl">
                {t.training.minisText}
              </p>
              <Link
                href="/kids"
                className="btn-press inline-flex items-center gap-2 px-6 py-3 bg-[#ff6b35] text-white font-bold text-sm rounded-lg hover:bg-[#e55a2b] uppercase tracking-wider"
              >
                {t.training.minisCta} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#0a0a0a]/70 p-6">
              <p className="text-4xl font-black tracking-tight">GHS 200<span className="text-base font-semibold text-white/45">{t.training.minisPriceUnit}</span></p>
              <p className="mt-1 text-sm text-white/50">{t.training.minisPriceSub}</p>
              <p className="mt-4 text-sm text-white/65">{t.training.minisFree}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Training Sessions ── */}
      <section className="py-12 sm:py-16 lg:py-20 bg-[#0d0d0d]">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
            <AnimateIn from="left">
              <p className="text-[#ff6b35] font-bold text-xs uppercase tracking-[0.25em] mb-3">{t.training.weeklyEyebrow}</p>
              <h2 className="text-3xl font-black uppercase tracking-tight mb-6 orange-rule">{t.training.weeklyTitle}</h2>
              <p className="text-white/60 leading-relaxed mb-6">
                {t.training.weeklyText}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <div className="bg-[#111] border border-white/8 rounded-xl p-5">
                  <Clock className="w-5 h-5 text-[#ff6b35] mb-3" />
                  <p className="text-white font-bold text-sm mb-1">{t.training.scheduleTitle}</p>
                  <p className="text-white/50 text-sm">{t.training.scheduleText}</p>
                </div>
                <div className="bg-[#111] border border-white/8 rounded-xl p-5">
                  <Users className="w-5 h-5 text-[#ff6b35] mb-3" />
                  <p className="text-white font-bold text-sm mb-1">{t.training.whoTitle}</p>
                  <p className="text-white/50 text-sm">{t.training.whoText}</p>
                </div>
              </div>
              <Link
                href="/register"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#ff6b35] text-white font-bold text-sm rounded-lg hover:bg-[#e55a2b] transition-colors uppercase tracking-wider"
              >
                {t.training.registerCta} <ArrowRight className="w-4 h-4" />
              </Link>
            </AnimateIn>
            <AnimateIn from="right">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                <Image
                  src="/images/events/launch-day/rebound-hustle.jpg"
                  alt="Training session on court"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d]/60 to-transparent" />
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* ── Focus Areas ── */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-6 lg:px-8">
          <p className="text-[#ff6b35] font-bold text-xs uppercase tracking-[0.25em] mb-3">{t.training.focusEyebrow}</p>
          <h2 className="text-3xl font-black uppercase tracking-tight mb-10">{t.training.focusTitle}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {focus.map(({ icon: Icon, title, text }, i) => (
              <AnimateIn key={title} delay={i * 70}>
                <div className="bg-[#111] border border-white/8 rounded-2xl p-6 hover:border-[#ff6b35]/30 transition-colors h-full">
                  <div className="w-10 h-10 bg-[#ff6b35]/10 rounded-xl flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-[#ff6b35]" />
                  </div>
                  <h3 className="text-white font-black uppercase text-sm tracking-tight mb-2">{title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{text}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Annual Events ── */}
      <section className="py-12 sm:py-16 lg:py-20 bg-[#0d0d0d]">
        <div className="container mx-auto px-6 lg:px-8">
          <p className="text-[#ff6b35] font-bold text-xs uppercase tracking-[0.25em] mb-3">{t.training.calendarEyebrow}</p>
          <h2 className="text-3xl font-black uppercase tracking-tight mb-10">{t.training.eventsTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {events.map(({ title, icon: Icon, text, sub }, i) => (
              <AnimateIn key={title} delay={i * 90}>
                <div className="bg-[#111] border border-white/8 rounded-2xl p-6 hover:border-[#ff6b35]/30 transition-colors h-full">
                  <div className="w-10 h-10 bg-[#ff6b35]/10 rounded-xl flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5 text-[#ff6b35]" />
                  </div>
                  <h3 className="text-white font-black uppercase tracking-tight text-lg mb-3">{title}</h3>
                  <p className="text-white/55 text-sm leading-relaxed mb-4">{text}</p>
                  <p className="text-[#ff6b35] text-xs font-bold uppercase tracking-wider">{sub}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Coaching ── */}
      <section className="py-12 sm:py-16 lg:py-20 border-t border-white/6">
        <div className="container mx-auto px-6 lg:px-8 max-w-4xl">
          <p className="text-[#ff6b35] font-bold text-xs uppercase tracking-[0.25em] mb-3">{t.training.staffEyebrow}</p>
          <h2 className="text-3xl font-black uppercase tracking-tight mb-6 orange-rule">{t.training.coachingTitle}</h2>
          <p className="text-white/60 leading-relaxed mb-4">
            {t.training.coachingP1}
          </p>
          <p className="text-white/60 leading-relaxed mb-8">
            {t.training.coachingP2}
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white/8 border border-white/15 text-white font-bold text-sm rounded-lg hover:bg-white/15 transition-colors uppercase tracking-wider"
          >
            {t.training.coachingCta} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-[#ff6b35] py-14">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-black uppercase tracking-tight mb-4 text-white">{t.training.ctaTitle}</h2>
          <p className="text-white/80 max-w-md mx-auto mb-8 text-sm">
            {t.training.ctaText}
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/register" className="px-8 py-3 bg-white text-[#ff6b35] font-bold text-sm rounded-lg hover:bg-white/90 transition-colors uppercase tracking-wider">
              {t.training.ctaRegister}
            </Link>
            <Link href="/contact" className="px-8 py-3 bg-transparent border-2 border-white text-white font-bold text-sm rounded-lg hover:bg-white/15 transition-colors uppercase tracking-wider">
              {t.training.ctaInfo}
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
