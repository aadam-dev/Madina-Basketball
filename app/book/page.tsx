import { Calendar, Clock, Users, CheckCircle, ArrowRight } from "lucide-react";
import BookForm from "@/components/forms/BookForm";
import { getMessages } from "@/lib/i18n/server";

export const metadata = {
  title: "Book the Court",
  description:
    "Reserve the Madina Basketball court for a game, practice or event in Libya Quarters, Accra. Check availability and request a booking.",
  alternates: { canonical: "/book" },
};

export default function Book() {
  const { t } = getMessages();
  const tp = t.formPages.book;
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Hero */}
      <section className="relative overflow-hidden court-lines border-b border-white/6 py-20">
        <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-transparent via-[#ff6b35] to-transparent" aria-hidden="true" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-[#ff6b35]">{t.forms.common.brand}</p>
            <h1 className="text-4xl sm:text-5xl font-black uppercase tracking-tight mb-5">{tp.heroTitle}</h1>
            <p className="text-lg text-white/55 leading-relaxed">
              {tp.heroSubtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Booking Info */}
      <section className="py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight mb-8 text-center">{tp.infoTitle}</h2>
            <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-6 sm:p-8">
              <p className="text-white/70 text-lg leading-relaxed mb-8">
                {tp.infoIntro}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="rounded-xl border border-white/8 bg-[#111] p-6">
                  <div className="flex items-center gap-2.5 mb-3">
                    <Clock className="w-5 h-5 text-[#ff6b35]" />
                    <span className="font-bold uppercase tracking-wide text-sm">{tp.timeSlotsTitle}</span>
                  </div>
                  <p className="text-white/60 leading-relaxed">
                    {tp.timeSlotsText}
                  </p>
                </div>
                <div className="rounded-xl border border-white/8 bg-[#111] p-6">
                  <div className="flex items-center gap-2.5 mb-3">
                    <Users className="w-5 h-5 text-[#ff6b35]" />
                    <span className="font-bold uppercase tracking-wide text-sm">{tp.whoCanBookTitle}</span>
                  </div>
                  <p className="text-white/60 leading-relaxed">
                    {tp.whoCanBookText}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Rules */}
      <section className="py-16 sm:py-20 bg-[#0d0d0d] border-y border-white/6">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight mb-8 text-center">{tp.rulesTitle}</h2>
            <div className="rounded-2xl border border-white/8 bg-[#111] p-6 sm:p-8">
              <ul className="space-y-4">
                {tp.rules.map(([label, text]) => (
                  <li key={label} className="flex items-start gap-3 text-white/70 leading-relaxed">
                    <CheckCircle className="w-5 h-5 text-[#ff6b35] mt-0.5 flex-shrink-0" />
                    <span><strong className="font-bold text-white">{label}</strong> {text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center gap-3 mb-6 justify-center">
              <Calendar className="w-6 h-6 text-[#ff6b35]" />
              <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-center">{tp.makeTitle}</h2>
            </div>
            <p className="text-white/55 text-lg mb-10 text-center max-w-2xl mx-auto leading-relaxed">
              {tp.formIntro}
            </p>
            <BookForm />
          </div>
        </div>
      </section>

      {/* Special Bookings */}
      <section className="py-16 sm:py-20 bg-[#0d0d0d] border-y border-white/6">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight mb-8 text-center">{tp.specialTitle}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="rounded-2xl border border-white/8 bg-[#111] p-6 sm:p-7">
                <div className="flex items-center gap-3 mb-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#ff6b35]/12 text-[#ff6b35]">
                    <Users className="w-5 h-5" />
                  </span>
                  <h3 className="text-lg font-bold uppercase tracking-wide">{tp.schoolsTitle}</h3>
                </div>
                <p className="text-white/60 mb-5 leading-relaxed">
                  {tp.schoolsText}
                </p>
                <a
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-[#ff6b35] font-semibold hover:gap-2.5 transition-all"
                >
                  {tp.schoolsCta}
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
              <div className="rounded-2xl border border-white/8 bg-[#111] p-6 sm:p-7">
                <div className="flex items-center gap-3 mb-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#ff6b35]/12 text-[#ff6b35]">
                    <Users className="w-5 h-5" />
                  </span>
                  <h3 className="text-lg font-bold uppercase tracking-wide">{tp.leaguesTitle}</h3>
                </div>
                <p className="text-white/60 mb-5 leading-relaxed">
                  {tp.leaguesText}
                </p>
                <a
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-[#ff6b35] font-semibold hover:gap-2.5 transition-all"
                >
                  {tp.leaguesCta}
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact for Bookings */}
      <section className="relative overflow-hidden court-lines py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight mb-5">{tp.helpTitle}</h2>
            <p className="text-lg mb-9 text-white/55 leading-relaxed">
              {tp.helpText}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="px-8 py-4 bg-[#ff6b35] text-white font-bold uppercase tracking-wide text-sm rounded-xl hover:bg-[#ff5722] transition-all"
              >
                {tp.contactUs}
              </a>
              <a
                href="https://wa.me/233559602056"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-transparent border border-white/20 text-white font-bold uppercase tracking-wide text-sm rounded-xl hover:bg-white/5 hover:border-white/35 transition-all"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
