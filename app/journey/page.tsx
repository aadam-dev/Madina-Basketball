import { Calendar, CheckCircle, DollarSign, Users, Trophy, ArrowRight, FileText } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import GoogleSheetsEmbed from "@/components/GoogleSheetsEmbed";
import JourneyTimeline from "@/components/JourneyTimeline";
import AnimateIn from "@/components/AnimateIn";
import SafeImage from "@/components/SafeImage";
import { getVideo } from "@/lib/videos";
import { getMessages } from "@/lib/i18n/server";

const TIMELINE_PHASES = [
  "planning", "planning", "planning", "planning",
  "renovation", "renovation",
  "active", "active", "active", "active", "active",
] as const;

export const metadata = {
  title: "Our Journey",
  description:
    "From an abandoned lot to an active community court: the fundraising, renovation and launch story of Madina Basketball in Libya Quarters, Accra.",
  alternates: { canonical: "/journey" },
};

export default function Journey() {
  const { t } = getMessages();
  const timelineEvents = t.journey.timeline.map((e, i) => ({
    date: e.date,
    title: e.title,
    description: e.description,
    phase: TIMELINE_PHASES[i],
    href: e.href || undefined,
    linkLabel: e.linkLabel || undefined,
    isToday: i === t.journey.timeline.length - 1,
  }));
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">

      {/* ── Hero ── */}
      <section className="relative overflow-hidden court-lines border-b border-white/6 min-h-[340px] lg:min-h-[440px]">
        <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-transparent via-[#ff6b35] to-transparent" />

        {/* Hero — split before/after on desktop */}
        <div className="hidden lg:flex absolute right-0 top-0 h-full w-[48%] pointer-events-none">
          {/* Before (left half of image strip) */}
          <div className="relative w-1/2 h-full grayscale brightness-50">
            <SafeImage
              src="/images/journey/before/abandoned-court.jpg"
              alt="Before renovation"
              fill
              priority
              className="object-cover object-center"
            />
          </div>
          {/* After (right half) */}
          <div className="relative w-1/2 h-full">
            <Image
              src="/images/journey/after/hero-court.jpg"
              alt="After renovation"
              fill
              priority
              className="object-cover object-center"
            />
          </div>
          {/* Overlay fades */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/50 to-[#0a0a0a]/5" />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0a0a0a] to-transparent" />
          {/* Before/After labels */}
          <div className="absolute top-6 left-[6%] text-[0.6rem] font-black uppercase tracking-widest text-white/40 bg-black/40 backdrop-blur-sm px-2 py-1 rounded">{t.journey.beforeLabel.split(" ")[0]}</div>
          <div className="absolute top-6 right-6 text-[0.6rem] font-black uppercase tracking-widest text-[#ff6b35] bg-black/40 backdrop-blur-sm px-2 py-1 rounded border border-[#ff6b35]/30">{t.journey.afterLabel.split(" ")[0]}</div>
          {/* Divider line */}
          <div className="absolute top-0 left-1/2 h-full w-px bg-white/15" />
        </div>

        <div className="container mx-auto px-6 lg:px-8 py-16 lg:py-24 relative z-10">
          <div className="max-w-xl">
            <span className="pill bg-[#ff6b35]/15 text-[#ff6b35] border border-[#ff6b35]/30 mb-5 inline-flex">
              {t.journey.heroBadge}
            </span>
            <h1
              className="font-black uppercase leading-none mb-5"
              style={{ fontSize: "clamp(2.8rem,8vw,6rem)", letterSpacing: "-0.04em" }}
            >
              {t.journey.heroTitle1}<br />
              <span className="text-[#ff6b35]">{t.journey.heroBroken}</span>{t.journey.heroBuilt}
            </h1>
            <p className="text-white/55 max-w-xl text-base leading-relaxed">
              {t.journey.heroSubtitle}
            </p>
          </div>
        </div>
      </section>

      {/* ── Before / After ── */}
      <section className="py-12 sm:py-16 lg:py-20 bg-[#0d0d0d]">
        <div className="container mx-auto px-6 lg:px-8 max-w-6xl">
          <p className="text-[#ff6b35] font-bold text-xs uppercase tracking-[0.25em] mb-3">{t.journey.visualEyebrow}</p>
          <h2 className="text-3xl font-black uppercase tracking-tight mb-12">{t.journey.visualTitle}</h2>

          {/* Before */}
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-1 h-6 bg-[#004e89] rounded-full" />
              <h3 className="text-sm font-black uppercase tracking-tight text-white/60">{t.journey.beforeLabel}</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative aspect-video rounded-xl overflow-hidden bg-[#111] border border-white/8">
                <SafeImage
                  src="/images/journey/before/abandoned-court.jpg"
                  alt="Before renovation"
                  fill className="object-cover"
                />
              </div>
              <div className="relative aspect-video rounded-xl overflow-hidden bg-[#111] border border-white/8">
                <video src="/videos/compressed/engineers-at-work.mp4" controls className="w-full h-full object-contain" preload="metadata" />
              </div>
              <div className="relative aspect-video rounded-xl overflow-hidden bg-[#111] border border-white/8">
                <video src="/videos/compressed/before-renovation-1.mp4" controls className="w-full h-full object-contain" preload="metadata" />
              </div>
            </div>
          </div>

          {/* After */}
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-1 h-6 bg-green-500 rounded-full" />
              <h3 className="text-sm font-black uppercase tracking-tight text-white/60">{t.journey.afterLabel}</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative aspect-video rounded-xl overflow-hidden bg-[#111] border border-white/8">
                <video src="/videos/compressed/b4launch.MOV" controls className="w-full h-full object-contain" preload="metadata" />
              </div>
              <div className="relative aspect-video rounded-xl overflow-hidden bg-[#111] border border-white/8">
                <Image
                  src="/images/journey/after/completed-evening.jpg"
                  alt="Completed court, evening"
                  fill className="object-cover" unoptimized
                />
              </div>
              <div className="relative aspect-video rounded-xl overflow-hidden bg-[#111] border border-white/8">
                <video src="/videos/compressed/afternumber3.MOV" controls className="w-full h-full object-contain" preload="metadata" />
              </div>
            </div>
          </div>

          {/* Transformation video */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-1 h-6 bg-[#ff6b35] rounded-full" />
              <h3 className="text-sm font-black uppercase tracking-tight text-white/60">{t.journey.fullLabel}</h3>
            </div>
            <div className="max-w-4xl">
              <div className="aspect-video rounded-xl overflow-hidden bg-[#111] border border-white/8">
                {getVideo("capcut-edit")?.videoId ? (
                  <YouTubeEmbed
                    videoId={getVideo("capcut-edit")!.videoId}
                    title={getVideo("capcut-edit")!.title}
                    className="rounded-xl"
                  />
                ) : (
                  <video src="/videos/compressed/before-renovation-2.mp4" controls className="w-full h-full object-contain" preload="metadata" />
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Interactive Timeline ── */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-6 lg:px-8">
          <AnimateIn>
            <div className="text-center mb-6">
              <p className="text-[#ff6b35] font-bold text-xs uppercase tracking-[0.25em] mb-3">{t.journey.timelineEyebrow}</p>
              <h2 className="text-3xl font-black uppercase tracking-tight">{t.journey.timelineTitle}</h2>
              <p className="text-white/35 mt-3 text-sm">{t.journey.timelineHint}</p>
            </div>
          </AnimateIn>
          <JourneyTimeline events={timelineEvents} />
        </div>
      </section>

      {/* ── Launch Game ── */}
      <section className="py-12 sm:py-16 lg:py-20 bg-[#0d0d0d]">
        <div className="container mx-auto px-6 lg:px-8 max-w-5xl">
          <AnimateIn>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center bg-[#111] border border-white/8 rounded-2xl p-8 md:p-10">
              <div>
                <p className="text-[#ff6b35] font-bold text-xs uppercase tracking-[0.25em] mb-3">{t.journey.launchEyebrow}</p>
                <h2 className="text-3xl font-black uppercase tracking-tight mb-4">{t.journey.launchTitle}</h2>
                <p className="text-white/60 leading-relaxed mb-4">
                  {t.journey.launchText}
                </p>
                <Link
                  href="/media"
                  className="inline-flex items-center gap-2 text-[#ff6b35] font-bold text-sm uppercase tracking-wider hover:gap-3 transition-all"
                >
                  {t.journey.launchLink} <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="relative aspect-video rounded-xl overflow-hidden group">
                <Image
                  src="/images/events/launch-day/event-poster.jpg"
                  alt="Madina vs Kawukudi launch game poster"
                  fill className="object-cover group-hover:scale-105 transition-transform duration-500" unoptimized
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                  <Link
                    href="/media"
                    className="px-5 py-2.5 bg-[#ff6b35] text-white font-bold text-sm rounded-lg hover:bg-[#e55a2b] transition-colors uppercase tracking-wider shadow-xl"
                  >
                    {t.journey.launchGallery}
                  </Link>
                </div>
              </div>
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* ── Project Leads Announcement ── */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-6 lg:px-8 max-w-4xl">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-10 h-10 bg-[#ff6b35]/10 rounded-xl flex items-center justify-center">
              <Users className="w-5 h-5 text-[#ff6b35]" />
            </div>
            <div>
              <p className="text-[#ff6b35] font-bold text-xs uppercase tracking-[0.25em]">{t.journey.updateEyebrow}</p>
              <h2 className="text-2xl font-black uppercase tracking-tight">{t.journey.updateTitle}</h2>
            </div>
          </div>
          <p className="text-white/50 text-sm mb-6 max-w-xl">
            {t.journey.updateText}
          </p>
          <div className="bg-[#111] border border-white/8 rounded-2xl overflow-hidden max-w-sm">
            <div className="aspect-[3/4] relative">
              <Image
                src="/images/journey/project-leads-announcement.jpg"
                alt="Project Leads Announcement"
                fill className="object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Fundraising Info Sheet ── */}
      <section className="py-12 sm:py-16 lg:py-20 bg-[#0d0d0d]">
        <div className="container mx-auto px-6 lg:px-8 max-w-5xl">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-10 h-10 bg-[#ff6b35]/10 rounded-xl flex items-center justify-center">
              <FileText className="w-5 h-5 text-[#ff6b35]" />
            </div>
            <div>
              <p className="text-[#ff6b35] font-bold text-xs uppercase tracking-[0.25em]">{t.journey.docEyebrow}</p>
              <h2 className="text-2xl font-black uppercase tracking-tight">{t.journey.docTitle}</h2>
            </div>
          </div>
          <p className="text-white/50 text-sm mb-6 max-w-xl">
            {t.journey.docText}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { src: "/images/journey/fundraising-info-sheet-1.jpg", label: t.journey.page1 },
              { src: "/images/journey/fundraising-info-sheet-2.jpg", label: t.journey.page2 },
            ].map(({ src, label }) => (
              <div key={label} className="bg-[#111] border border-white/8 rounded-2xl overflow-hidden">
                <div className="aspect-[3/4] relative">
                  <Image src={src} alt={`Fundraising Info Sheet, ${label}`} fill className="object-contain" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Financial Transparency ── */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-6 lg:px-8 max-w-6xl">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-10 h-10 bg-[#ff6b35]/10 rounded-xl flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-[#ff6b35]" />
            </div>
            <div>
              <p className="text-[#ff6b35] font-bold text-xs uppercase tracking-[0.25em]">{t.journey.finEyebrow}</p>
              <h2 className="text-2xl font-black uppercase tracking-tight">{t.journey.finTitle}</h2>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-[#111] border border-white/8 rounded-2xl p-6">
              <h3 className="text-white font-black uppercase text-sm tracking-tight mb-2">{t.journey.boqTitle}</h3>
              <p className="text-white/50 text-sm mb-5">
                {t.journey.boqTextBefore}
                <strong className="text-[#ff6b35]">{t.journey.boqAmount}</strong>
              </p>
              <div className="bg-[#0d0d0d] rounded-xl overflow-hidden">
                <div className="aspect-[3/4] relative">
                  <Image
                    src="/images/journey/proforma-invoice.jpg"
                    alt="Proforma Invoice, Bill of Quantities"
                    fill className="object-contain"
                  />
                </div>
              </div>
              <p className="text-white/20 text-xs mt-2 text-center">{t.journey.boqNote}</p>
            </div>
            <div className="bg-[#111] border border-white/8 rounded-2xl p-6">
              <h3 className="text-white font-black uppercase text-sm tracking-tight mb-2">{t.journey.dashTitle}</h3>
              <p className="text-white/50 text-sm mb-5">
                {t.journey.dashText}
              </p>
              <GoogleSheetsEmbed
                sheetUrl="https://docs.google.com/spreadsheets/d/1fyjItPyghvd5aVZSrrF__4U3gwLQcemCZHu6psPL-BA/edit?gid=609525463#gid=609525463"
                title="Fundraising Dashboard"
                height="600px"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Key Achievements ── */}
      <section className="py-12 sm:py-16 lg:py-20 bg-[#0d0d0d]">
        <div className="container mx-auto px-6 lg:px-8 max-w-4xl">
          <AnimateIn>
            <p className="text-[#ff6b35] font-bold text-xs uppercase tracking-[0.25em] mb-3 text-center">{t.journey.resultsEyebrow}</p>
            <h2 className="text-3xl font-black uppercase tracking-tight mb-10 text-center">{t.journey.resultsTitle}</h2>
          </AnimateIn>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {t.journey.stats.map(({ value, label }, i) => (
              <AnimateIn key={label} delay={i * 80}>
                <div className="bg-[#111] border border-white/8 rounded-2xl py-8 px-4 text-center hover:border-[#ff6b35]/30 transition-colors">
                  <div className="w-8 h-8 bg-green-500/15 border border-green-500/30 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                  </div>
                  <div className="text-2xl font-black text-white mb-1">{value}</div>
                  <div className="text-white/35 text-xs uppercase tracking-wider font-bold">{label}</div>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-[#ff6b35] py-16">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-black uppercase tracking-tight mb-4 text-white">{t.journey.ctaTitle}</h2>
          <p className="text-white/80 max-w-md mx-auto mb-8 text-sm">
            {t.journey.ctaText}
          </p>
          <Link
            href="/transparency"
            className="inline-flex items-center gap-2 px-8 py-3 bg-white text-[#ff6b35] font-bold text-sm rounded-lg hover:bg-white/90 transition-colors uppercase tracking-wider"
          >
            {t.journey.ctaBtn} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

    </div>
  );
}
