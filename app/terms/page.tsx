import { FileText, Users, Calendar, Shield, AlertTriangle } from "lucide-react";
import Link from "next/link";
import { getMessages } from "@/lib/i18n/server";
import LegalSections from "@/components/LegalSections";

export const metadata = {
  title: "Terms of Service - Madina Basketball",
  description: "Terms of Service for Madina Basketball community court",
};

export default function TermsOfService() {
  const { t } = getMessages();
  const tp = t.legal.terms;

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden court-lines border-b border-white/6 py-16 sm:py-20">
        <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-transparent via-[#ff6b35] to-transparent" aria-hidden="true" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#ff6b35]/12 border border-[#ff6b35]/25 mb-6">
              <FileText className="w-7 h-7 text-[#ff6b35]" />
            </div>
            <h1 className="text-4xl sm:text-5xl font-black uppercase tracking-tight mb-4">{tp.heroTitle}</h1>
            <p className="text-lg text-white/55 leading-relaxed">
              {tp.heroSubtitle}
            </p>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/35 mt-5">
              {tp.lastUpdatedLabel} {tp.lastUpdated}
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-14 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">

            {/* Introduction */}
            <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-6 sm:p-8 mb-10">
              <p className="text-white/75 text-lg leading-relaxed">
                {tp.intro}
              </p>
            </div>

            <LegalSections sections={tp.sections} />

            {/* Contact Information */}
            <div className="rounded-2xl border border-white/8 bg-[#111] p-6 sm:p-8 mb-8">
              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight mb-5">{tp.contactHeading}</h2>
              <p className="text-white/65 mb-6 leading-relaxed">
                {tp.contactIntro}
              </p>
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <p className="text-[0.7rem] font-bold uppercase tracking-widest text-white/40 mb-1">{tp.emailLabel}</p>
                  <Link href="mailto:themadinacourt@gmail.com" className="font-semibold text-[#ff6b35] hover:underline break-all">
                    themadinacourt@gmail.com
                  </Link>
                </div>
                <div>
                  <p className="text-[0.7rem] font-bold uppercase tracking-widest text-white/40 mb-1">{tp.whatsappLabel}</p>
                  <Link href="https://wa.me/233559602056" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#ff6b35] hover:underline">
                    +233 55 960 2056
                  </Link>
                </div>
                <div>
                  <p className="text-[0.7rem] font-bold uppercase tracking-widest text-white/40 mb-1">{tp.addressLabel}</p>
                  <p className="text-white/70">{tp.address}</p>
                </div>
              </div>
            </div>

            {/* Acknowledgment */}
            <div className="border-t border-white/8 pt-8">
              <p className="text-sm text-white/40 text-center leading-relaxed">
                {tp.footerNote}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

