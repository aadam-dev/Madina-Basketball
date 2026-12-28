import { Heart, Handshake, Users, Trophy, ArrowRight, CheckCircle } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { getMessages } from "@/lib/i18n/server";

export const metadata = {
  title: "Partners",
  description:
    "Partner with Madina Basketball — support a community-built court in Accra through sponsorship, donations and collaboration.",
  alternates: { canonical: "/partners" },
};

export default function Partners() {
  const { t } = getMessages();
  const namedDonors = [
    "Abdul Ashraf", "Abena Ampomah", "Ahmed Rufahi", "Anthony", "Asante",
    "Bernice Ackah", "Borley Djenge", "Edmund Kombat", "Francis Boye",
    "Godfred Nipa", "Haruna Kofi Annan", "Idriss Abass", "Justice Kodzo",
    "Kodjokuma", "Nana Kofi Quakyi", "Rashid Musah",
  ].sort((a, b) => a.localeCompare(b));

  const donors = [...namedDonors, t.partners.anonymousDonors];

  const opportunityIcons = [Trophy, Handshake, Users, Heart];
  const opportunities = t.partners.opportunities.map((o, i) => ({ icon: opportunityIcons[i], ...o }));

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">

      {/* ── Hero ── */}
      <section className="relative overflow-hidden court-lines border-b border-white/6 min-h-[340px] lg:min-h-[420px]">
        <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-transparent via-[#ff6b35] to-transparent" />

        {/* Hero photo — desktop only */}
        <div className="hidden lg:block absolute right-0 top-0 h-full w-[48%] pointer-events-none">
          <Image
            src="/images/events/launch-day/courtsidemadinafans.jpg"
            alt="Community at Madina Basketball court"
            fill
            priority
            className="object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/55 to-[#0a0a0a]/10" />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0a0a0a] to-transparent" />
          {/* Floating stat */}
          <div className="absolute bottom-8 right-8 bg-black/60 border border-white/15 backdrop-blur-sm rounded-xl px-4 py-3 text-right">
            <div className="text-[#ff6b35] font-black text-xl">{t.partners.statValue}</div>
            <div className="text-white/50 text-[0.6rem] uppercase tracking-widest font-bold">{t.partners.statLabel}</div>
          </div>
        </div>

        <div className="container mx-auto px-6 lg:px-8 py-16 lg:py-24 relative z-10">
          <div className="max-w-xl">
            <span className="pill bg-[#ff6b35]/15 text-[#ff6b35] border border-[#ff6b35]/30 mb-5 inline-flex">
              {t.partners.heroBadge}
            </span>
            <h1
              className="font-black uppercase leading-none mb-5"
              style={{ fontSize: "clamp(2.8rem,8vw,6rem)", letterSpacing: "-0.04em" }}
            >
              {t.partners.heroTitle1}<br />
              <span className="text-[#ff6b35]">{t.partners.heroTitle2}</span>
            </h1>
            <p className="text-white/55 max-w-xl text-base leading-relaxed">
              {t.partners.heroSubtitle}
            </p>
          </div>
        </div>
      </section>

      {/* ── Intro ── */}
      <section className="py-16 bg-[#0d0d0d] border-b border-white/6">
        <div className="container mx-auto px-6 lg:px-8 max-w-3xl">
          <p className="text-white/60 leading-relaxed text-base mb-4">
            {t.partners.introBefore}
            <strong className="text-white">{t.partners.introDonors}</strong>{t.partners.introMid}
            <strong className="text-white">{t.partners.introAmount}</strong>{t.partners.introAfter}
          </p>
          <p className="text-white/60 leading-relaxed text-base">
            {t.partners.introP2}
          </p>
        </div>
      </section>

      {/* ── Donors ── */}
      <section id="donors" className="py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-6 lg:px-8 max-w-5xl">
          <div className="flex items-center gap-4 mb-10">
            <div className="w-12 h-12 bg-[#ff6b35]/10 border border-[#ff6b35]/30 rounded-xl flex items-center justify-center">
              <Heart className="w-6 h-6 text-[#ff6b35]" />
            </div>
            <div>
              <p className="text-[#ff6b35] font-bold text-xs uppercase tracking-[0.25em]">{t.partners.donorsEyebrow}</p>
              <h2 className="text-3xl font-black uppercase tracking-tight">{t.partners.donorsTitle}</h2>
            </div>
          </div>

          {/* Donor grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mb-10">
            {donors.map((donor, i) => (
              <div
                key={i}
                className="bg-[#111] border border-white/8 rounded-xl px-4 py-3 text-center hover:border-[#ff6b35]/40 transition-colors"
              >
                <p className="text-white/80 text-sm font-semibold">{donor}</p>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 bg-[#111] border border-white/8 rounded-2xl divide-x divide-white/8 overflow-hidden">
            {t.partners.donorStats.map(({ value, label }) => (
              <div key={label} className="py-8 text-center">
                <div className="stat-number text-[#ff6b35]">{value}</div>
                <div className="text-white/40 font-bold uppercase text-[0.6rem] tracking-widest mt-2">{label}</div>
              </div>
            ))}
          </div>

          <p className="text-white/30 text-xs text-center mt-4">
            {t.partners.donorNote}
          </p>
          <div className="text-center mt-4">
            <Link
              href="/transparency"
              className="inline-flex items-center gap-1.5 text-[#ff6b35] text-sm font-bold uppercase tracking-wider hover:gap-3 transition-all"
            >
              {t.partners.donorReport} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Volunteer Contributors ── */}
      <section className="py-12 sm:py-16 lg:py-20 bg-[#0d0d0d]">
        <div className="container mx-auto px-6 lg:px-8 max-w-3xl">
          <p className="text-[#ff6b35] font-bold text-xs uppercase tracking-[0.25em] mb-3">{t.partners.volEyebrow}</p>
          <h2 className="text-3xl font-black uppercase tracking-tight mb-6 orange-rule">{t.partners.volTitle}</h2>
          <p className="text-white/60 leading-relaxed mb-6">
            {t.partners.volText}
          </p>
          <ul className="space-y-3">
            {t.partners.volItems.map((item, i) => (
              <li key={i} className="flex items-start gap-3 bg-[#111] border border-white/8 rounded-xl px-5 py-4">
                <CheckCircle className="w-5 h-5 text-[#ff6b35] flex-shrink-0 mt-0.5" />
                <span className="text-white/60 text-sm leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Partnership Opportunities ── */}
      <section id="sponsors" className="py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-6 lg:px-8 max-w-5xl">
          <p className="text-[#ff6b35] font-bold text-xs uppercase tracking-[0.25em] mb-3">{t.partners.oppEyebrow}</p>
          <h2 className="text-3xl font-black uppercase tracking-tight mb-4">{t.partners.oppTitle}</h2>
          <p className="text-white/50 max-w-xl mb-10 text-sm">
            {t.partners.oppSubtitle}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
            {opportunities.map(({ icon: Icon, title, text }) => (
              <div key={title} className="bg-[#111] border border-white/8 rounded-2xl p-6 hover:border-[#ff6b35]/30 transition-colors">
                <div className="w-10 h-10 bg-[#ff6b35]/10 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-[#ff6b35]" />
                </div>
                <h3 className="text-white font-black uppercase text-sm tracking-tight mb-2">{title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{text}</p>
              </div>
            ))}
          </div>

          {/* Why partner */}
          <div className="bg-[#111] border border-white/8 rounded-2xl p-8">
            <h3 className="text-xl font-black uppercase tracking-tight mb-6 text-center">{t.partners.whyTitle}</h3>
            <div className="grid grid-cols-3 divide-x divide-white/8 mb-6">
              {t.partners.whyStats.map(({ value, label, sub }) => (
                <div key={label} className="text-center px-4 py-4">
                  <div className="text-[#ff6b35] font-black text-2xl">{value}</div>
                  <div className="text-white/60 font-bold text-xs uppercase tracking-wider mt-1">{label}</div>
                  <div className="text-white/30 text-xs mt-0.5">{sub}</div>
                </div>
              ))}
            </div>
            <p className="text-white/55 text-sm leading-relaxed text-center mb-6">
              {t.partners.whyText}
            </p>
            <div className="text-center">
              <Link
                href="/support"
                className="inline-flex items-center gap-2 px-8 py-3 bg-[#ff6b35] text-white font-bold text-sm rounded-lg hover:bg-[#e55a2b] transition-colors uppercase tracking-wider"
              >
                {t.partners.whyCta} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Thank You ── */}
      <section className="border-t border-white/6 py-12 sm:py-16 lg:py-20 bg-[#0d0d0d]">
        <div className="container mx-auto px-6 lg:px-8 text-center max-w-3xl">
          <div className="w-14 h-14 bg-[#ff6b35]/10 border border-[#ff6b35]/25 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Heart className="w-7 h-7 text-[#ff6b35]" />
          </div>
          <h2 className="text-3xl font-black uppercase tracking-tight mb-6">{t.partners.thanksTitle}</h2>
          <p className="text-white/60 leading-relaxed mb-4">
            {t.partners.thanksP1}
          </p>
          <p className="text-white/35 text-sm">
            {t.partners.thanksP2}
          </p>
        </div>
      </section>

    </div>
  );
}
