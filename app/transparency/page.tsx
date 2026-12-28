import { FileText, BarChart3, Receipt, ArrowRight } from "lucide-react";
import Image from "next/image";
import GoogleSheetsEmbed from "@/components/GoogleSheetsEmbed";
import { getMessages } from "@/lib/i18n/server";

export const metadata = {
  title: "Transparency",
  description:
    "Where the money goes: Madina Basketball's open fundraising, bill of quantities and spending for the community court renovation in Accra.",
  alternates: { canonical: "/transparency" },
};

export default function Transparency() {
  const { t } = getMessages();
  const tp = t.formPages.transparency;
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

      {/* Introduction */}
      <section className="py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-6 sm:p-8 space-y-5">
              <p className="text-white/70 text-lg leading-relaxed">
                {tp.intro1}
              </p>
              <p className="text-white/70 text-lg leading-relaxed">
                {tp.intro2}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BOQ Summary */}
      <section className="py-16 sm:py-20 bg-[#0d0d0d] border-y border-white/6">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight mb-8 text-center">{tp.boqTitle}</h2>
            <div className="rounded-2xl border border-white/8 bg-[#111] p-6 sm:p-8 mb-6">
              <div className="flex items-center gap-3 mb-5">
                <FileText className="w-6 h-6 text-[#ff6b35]" />
                <h3 className="text-xl font-bold uppercase tracking-wide">{tp.assessmentTitle}</h3>
              </div>
              <p className="text-white/70 text-lg mb-6 leading-relaxed">
                {tp.assessmentText}
              </p>
              <div className="rounded-xl border border-white/8 bg-white/[0.03] p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-lg font-semibold text-white/80">{tp.totalBoq}</span>
                  <span className="text-2xl font-black text-[#ff6b35]">GHS 37,250</span>
                </div>
                <p className="text-sm text-white/50 leading-relaxed">
                  {tp.boqNote}
                </p>
              </div>
            </div>

            {/* Cost Summary */}
            <div className="rounded-2xl border border-white/8 bg-[#111] p-6 sm:p-8">
              <h3 className="text-lg font-bold uppercase tracking-wide mb-5">{tp.costSummary}</h3>
              <div className="flex justify-between items-center py-4 border-t-2 border-[#ff6b35]/70">
                <span className="text-lg font-bold">{tp.totalProjectCost}</span>
                <span className="text-lg font-black text-[#ff6b35]">GHS 37,250</span>
              </div>
              <p className="text-sm text-white/50 mt-4 leading-relaxed">
                <strong className="text-white/70">{tp.summaryNoteLabel}</strong> {tp.summaryNote}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Fundraising Dashboard */}
      <section className="py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight mb-8 text-center">{tp.dashTitle}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="rounded-2xl border border-white/8 bg-[#111] p-6 text-center">
                <div className="text-3xl font-black text-white mb-1.5">GHS 37,250</div>
                <div className="text-white/50 text-sm font-semibold uppercase tracking-wide">{tp.boqTarget}</div>
              </div>
              <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.06] p-6 text-center">
                <div className="text-3xl font-black text-emerald-400 mb-1.5">GHS 44,750</div>
                <div className="text-white/50 text-sm font-semibold uppercase tracking-wide">{tp.amountRaised}</div>
              </div>
              <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.06] p-6 text-center">
                <div className="text-3xl font-black text-emerald-400 mb-1.5">120%</div>
                <div className="text-white/50 text-sm font-semibold uppercase tracking-wide">{tp.targetExceeded}</div>
              </div>
            </div>
            <div className="rounded-2xl border border-white/8 bg-[#111] p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-5">
                <BarChart3 className="w-6 h-6 text-[#ff6b35]" />
                <h3 className="text-xl font-bold uppercase tracking-wide">{tp.progressTitle}</h3>
              </div>
              <p className="text-white/70 mb-4 leading-relaxed">
                {tp.progress1}
              </p>
              <p className="text-white/70 mb-6 leading-relaxed">
                {tp.progress2}
              </p>
              <div className="rounded-xl overflow-hidden mb-6 border border-white/8">
                <GoogleSheetsEmbed
                  sheetUrl="https://docs.google.com/spreadsheets/d/1fyjItPyghvd5aVZSrrF__4U3gwLQcemCZHu6psPL-BA/edit?gid=609525463#gid=609525463"
                  title={tp.dashboardTitle}
                  height="500px"
                />
              </div>
              {/* Progress bar */}
              <div className="rounded-xl border border-white/8 bg-white/[0.03] p-5 mb-6">
                <div className="w-full bg-white/10 rounded-full h-3 mb-2 overflow-hidden">
                  <div className="bg-gradient-to-r from-[#ff6b35] to-emerald-400 h-3 rounded-full" style={{ width: '100%' }}></div>
                </div>
                <div className="flex justify-between text-xs font-semibold text-white/50 uppercase tracking-wide">
                  <span>0%</span>
                  <span>{tp.progressBarLabel}</span>
                  <span className="text-emerald-400">120%</span>
                </div>
              </div>
              <div className="pt-6 border-t border-white/8">
                <p className="text-white/70 mb-4 leading-relaxed">
                  {tp.donorsThanks}
                </p>
                <a
                  href="/partners#donors"
                  className="inline-flex items-center gap-1.5 text-[#ff6b35] font-semibold hover:gap-2.5 transition-all"
                >
                  <span>{tp.viewDonors}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contractor Invoice */}
      <section className="py-16 sm:py-20 bg-[#0d0d0d] border-y border-white/6">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight mb-8 text-center">{tp.invoiceTitle}</h2>
            <div className="rounded-2xl border border-white/8 bg-[#111] p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-5">
                <Receipt className="w-6 h-6 text-[#ff6b35]" />
                <h3 className="text-xl font-bold uppercase tracking-wide">{tp.paymentDocTitle}</h3>
              </div>
              <p className="text-white/70 text-lg mb-6 leading-relaxed">
                {tp.paymentDocText}
              </p>
              <div className="rounded-xl overflow-hidden border border-white/8 bg-white">
                <div className="aspect-[3/4] relative">
                  <Image
                    src="/images/journey/proforma-invoice.jpg"
                    alt="Proforma Invoice - Bill of Quantities"
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
              <p className="text-sm text-white/55 mt-4 leading-relaxed">
                <strong className="text-white/75">{tp.proformaLabel}</strong> {tp.proformaText}
              </p>
              <p className="text-sm text-white/40 mt-3 leading-relaxed">
                <strong className="text-white/60">{tp.redactNoteLabel}</strong> {tp.redactNote}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Future Transparency */}
      <section className="relative overflow-hidden court-lines py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight mb-5">{tp.ongoingTitle}</h2>
            <p className="text-lg mb-9 text-white/55 leading-relaxed">
              {tp.ongoingText}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="px-8 py-4 bg-[#ff6b35] text-white font-bold uppercase tracking-wide text-sm rounded-xl hover:bg-[#ff5722] transition-all"
              >
                {tp.requestDocs}
              </a>
              <a
                href="/about"
                className="px-8 py-4 bg-transparent border border-white/20 text-white font-bold uppercase tracking-wide text-sm rounded-xl hover:bg-white/5 hover:border-white/35 transition-all"
              >
                {tp.learnMore}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
