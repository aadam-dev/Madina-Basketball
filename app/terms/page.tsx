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
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-secondary to-primary text-white py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-6">
              <FileText className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">{tp.heroTitle}</h1>
            <p className="text-xl text-white/90">
              {tp.heroSubtitle}
            </p>
            <p className="text-sm text-white/80 mt-4">
              {tp.lastUpdatedLabel} {tp.lastUpdated}
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto prose prose-lg max-w-none">

            {/* Introduction */}
            <div className="bg-muted rounded-xl p-8 mb-8">
              <p className="text-gray-700 text-lg leading-relaxed">
                {tp.intro}
              </p>
            </div>

            <LegalSections sections={tp.sections} />

            {/* Contact Information */}
            <div className="bg-muted rounded-xl p-8 mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">{tp.contactHeading}</h2>
              <p className="text-gray-700 mb-6">
                {tp.contactIntro}
              </p>
              <div className="space-y-4">
                <div>
                  <p className="font-semibold text-gray-900 mb-1">{tp.emailLabel}</p>
                  <Link href="mailto:themadinacourt@gmail.com" className="text-primary hover:underline">
                    themadinacourt@gmail.com
                  </Link>
                </div>
                <div>
                  <p className="font-semibold text-gray-900 mb-1">{tp.whatsappLabel}</p>
                  <Link href="https://wa.me/233559602056" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                    +233 55 960 2056
                  </Link>
                </div>
                <div>
                  <p className="font-semibold text-gray-900 mb-1">{tp.addressLabel}</p>
                  <p className="text-gray-700">{tp.address}</p>
                </div>
              </div>
            </div>

            {/* Acknowledgment */}
            <div className="border-t border-gray-200 pt-8 mt-8">
              <p className="text-sm text-gray-600 text-center">
                {tp.footerNote}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

