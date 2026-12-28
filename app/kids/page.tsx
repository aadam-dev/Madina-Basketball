import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle,
  Footprints,
  HandHeart,
  Repeat,
  ShieldCheck,
  Smile,
  Target,
  Users,
} from "lucide-react";
import AnimateIn from "@/components/AnimateIn";
import KidsEnrollForm from "@/components/forms/KidsEnrollForm";
import { ShareSignup } from "@/components/forms/ShareSignup";
import { KIDS_MAX_AGE, KIDS_MIN_AGE, KIDS_MONTHLY_FEE_GHS } from "@/lib/forms/policies";
import { getMessages } from "@/lib/i18n/server";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://madinabball.vercel.app";

export const metadata: Metadata = {
  title: "Kids Basketball Training — Madina Minis",
  description: `Basketball training for children aged ${KIDS_MIN_AGE} to ${KIDS_MAX_AGE} at Madina Court, Libya Quarters, Accra. 2 or 3 coached sessions a week, GHS ${KIDS_MONTHLY_FEE_GHS} a month. First session free.`,
  alternates: { canonical: `${SITE_URL}/kids` },
  openGraph: {
    title: "Madina Minis — Kids Basketball Training",
    description: `Coached sessions for ages ${KIDS_MIN_AGE}–${KIDS_MAX_AGE}. 2 or 3 a week, GHS ${KIDS_MONTHLY_FEE_GHS} a month. Parents enrol online.`,
    url: `${SITE_URL}/kids`,
    siteName: "Madina Basketball",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Madina Minis — Kids Basketball Training",
    description: `Ages ${KIDS_MIN_AGE}–${KIDS_MAX_AGE}. GHS ${KIDS_MONTHLY_FEE_GHS} a month. Libya Quarters, Accra.`,
  },
};

const SKILL_ICONS = [Footprints, Repeat, HandHeart, Target, Users, Smile];

export default function KidsPage() {
  const { t } = getMessages();
  const fill = (s: string) =>
    s
      .replace("{min}", String(KIDS_MIN_AGE))
      .replace("{max}", String(KIDS_MAX_AGE))
      .replace("{fee}", String(KIDS_MONTHLY_FEE_GHS));

  const SKILLS = t.kids.skills.map((s, i) => ({ icon: SKILL_ICONS[i], ...s }));
  const SESSION = t.kids.session;
  const STAGES = t.kids.stages.map((s) => ({ ...s, label: fill(s.label) }));
  const PROMISES = t.kids.promises;
  const FAQ = t.kids.faq.map((f) => ({ q: f.q, a: fill(f.a) }));

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0c0b0a] text-white">
      {/* Hero */}
      <section className="section-hero relative overflow-hidden border-b border-white/10 court-lines bg-[#0a0a0a]">
        <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-transparent via-[#ff6b35] to-transparent" />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(255,107,53,0.22),transparent_45%),radial-gradient(ellipse_at_10%_90%,rgba(0,78,137,0.25),transparent_45%)]"
        />
        <div className="container relative z-10 mx-auto grid gap-10 px-6 py-16 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:px-8 lg:py-24">
          <AnimateIn from="left">
            <span className="pill mb-5 inline-flex border border-[#ff6b35]/40 bg-[#ff6b35]/15 text-[#ffb08f]">
              {fill(t.kids.heroBadge)}
            </span>
            <h1 className="mb-5 font-black uppercase leading-none" style={{ fontSize: "clamp(2.8rem,8vw,5.5rem)", letterSpacing: "-0.04em" }}>
              {t.kids.heroTitle1}
              <br />
              <span className="text-[#ff6b35]">{t.kids.heroTitle2}</span>
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-white/65">
              {t.kids.heroSubtitle}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#enrol"
                className="btn-press inline-flex items-center gap-2 rounded-xl bg-[#ff6b35] px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-white hover:bg-[#e55a2b]"
              >
                {t.kids.ctaEnrol} <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#learn"
                className="btn-press inline-flex items-center gap-2 rounded-xl border border-white/15 px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-white/80 hover:bg-white/5"
              >
                {t.kids.ctaLearn}
              </a>
            </div>
          </AnimateIn>

          <AnimateIn from="right">
            <div className="rounded-3xl border border-white/10 bg-[#111]/90 p-6 shadow-2xl backdrop-blur sm:p-8">
              <p className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-white/40">{t.kids.planLabel}</p>
              <p className="mt-3 text-5xl font-black tracking-tight">
                GHS {KIDS_MONTHLY_FEE_GHS}
                <span className="text-lg font-semibold text-white/45">{t.kids.planPriceUnit}</span>
              </p>
              <p className="mt-1 text-sm text-white/50">{t.kids.planPer}</p>
              <ul className="mt-6 space-y-3 text-sm text-white/75">
                {t.kids.planItems.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#ff6b35]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* What they learn */}
      <section id="learn" className="scroll-mt-20 py-14 sm:py-20">
        <div className="container mx-auto px-6 lg:px-8">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[#ff6b35]">{t.kids.learnEyebrow}</p>
          <h2 className="mb-4 text-3xl font-black uppercase tracking-tight sm:text-4xl">{t.kids.learnTitle}</h2>
          <p className="mb-10 max-w-2xl leading-relaxed text-white/55">
            {t.kids.learnSubtitle}
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SKILLS.map(({ icon: Icon, title, text }, index) => (
              <AnimateIn key={title} delay={index * 60}>
                <div className="h-full rounded-2xl border border-white/8 bg-[#111] p-6 transition-colors hover:border-[#ff6b35]/30">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#ff6b35]/10">
                    <Icon className="h-5 w-5 text-[#ff6b35]" />
                  </div>
                  <h3 className="mb-2 text-sm font-black uppercase tracking-tight text-white">{title}</h3>
                  <p className="text-sm leading-relaxed text-white/50">{text}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* Stages */}
      <section className="border-y border-white/6 bg-[#0d0d0d] py-14 sm:py-20">
        <div className="container mx-auto px-6 lg:px-8">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[#ff6b35]">{t.kids.stagesEyebrow}</p>
          <h2 className="mb-10 text-3xl font-black uppercase tracking-tight sm:text-4xl">{t.kids.stagesTitle}</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {STAGES.map((stage, index) => (
              <AnimateIn key={stage.name} delay={index * 80}>
                <div className="relative h-full overflow-hidden rounded-2xl border border-white/8 bg-[#111] p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/40">{stage.label}</p>
                  <h3 className="mt-2 text-2xl font-black uppercase tracking-tight text-[#ff6b35]">{stage.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/55">{stage.text}</p>
                  <span aria-hidden className="absolute -bottom-6 -right-2 text-8xl font-black text-white/[0.04]">
                    {index + 1}
                  </span>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* A session */}
      <section className="py-14 sm:py-20">
        <div className="container mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-2 lg:px-8">
          <AnimateIn from="left">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[#ff6b35]">{t.kids.sessionEyebrow}</p>
            <h2 className="mb-6 text-3xl font-black uppercase tracking-tight sm:text-4xl">{t.kids.sessionTitle}</h2>
            <ol className="space-y-5">
              {SESSION.map(({ time, title, text }) => (
                <li key={title} className="grid grid-cols-[72px_1fr] gap-4">
                  <span className="pt-0.5 text-sm font-black text-[#ff6b35]">{time}</span>
                  <div>
                    <p className="font-bold text-white">{title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-white/50">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </AnimateIn>
          <AnimateIn from="right">
            <div id="guardian-agreement" className="scroll-mt-24 rounded-2xl border border-white/8 bg-[#111] p-6 sm:p-8">
              <div className="mb-4 flex items-center gap-3">
                <ShieldCheck className="h-6 w-6 text-[#ff6b35]" />
                <h3 className="text-lg font-black uppercase tracking-tight">{t.kids.promiseTitle}</h3>
              </div>
              <ul className="space-y-3">
                {PROMISES.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-white/65">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#ff6b35]" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-xs leading-relaxed text-white/40">
                {t.kids.promiseNote}
              </p>
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* Enrol */}
      <section id="enrol" className="relative scroll-mt-20 border-t border-white/6 bg-[#0d0d0d] py-14 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl space-y-5">
            <div className="text-center">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[#ff6b35]">{t.kids.enrolEyebrow}</p>
              <h2 className="text-3xl font-black uppercase tracking-tight sm:text-4xl">{t.kids.enrolTitle}</h2>
              <p className="mx-auto mt-3 max-w-lg text-white/55">
                {t.kids.enrolSubtitle}
              </p>
            </div>
            <AnimateIn>
              <KidsEnrollForm />
            </AnimateIn>
            <AnimateIn delay={80}>
              <ShareSignup
                path="/kids"
                absoluteUrl={`${SITE_URL}/kids`}
                label={t.kids.shareLabel}
                heading={t.kids.shareHeading}
                title="Madina Minis — Kids Basketball Training"
                text={`Kids basketball training at Madina Court (ages ${KIDS_MIN_AGE}–${KIDS_MAX_AGE}). 2 or 3 sessions a week, GHS ${KIDS_MONTHLY_FEE_GHS} a month. Enrol here:`}
              />
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-14 sm:py-20">
        <div className="container mx-auto max-w-3xl px-6 lg:px-8">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[#ff6b35]">{t.kids.faqEyebrow}</p>
          <h2 className="mb-8 text-3xl font-black uppercase tracking-tight">{t.kids.faqTitle}</h2>
          <div className="divide-y divide-white/8 rounded-2xl border border-white/8 bg-[#111]">
            {FAQ.map(({ q, a }) => (
              <details key={q} className="group px-5 py-4 sm:px-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-white">
                  {q}
                  <span className="text-xl leading-none text-[#ff6b35] transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-white/55">{a}</p>
              </details>
            ))}
          </div>
          <p className="mt-8 text-sm text-white/45">
            {t.kids.faqMorePrefix}
            <a href="https://wa.me/233559602056" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#ff6b35] hover:underline">
              {t.kids.faqWhatsapp}
            </a>
            {t.kids.faqOr}
            <Link href="/contact" className="font-semibold text-[#ff6b35] hover:underline">
              {t.kids.faqSend}
            </Link>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
