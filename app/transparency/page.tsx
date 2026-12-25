import { FileText, DollarSign, CheckCircle, BarChart3, Receipt, ArrowRight } from "lucide-react";
import Image from "next/image";
import GoogleSheetsEmbed from "@/components/GoogleSheetsEmbed";
import { getMessages } from "@/lib/i18n/server";

export default function Transparency() {
  const { t } = getMessages();
  const tp = t.formPages.transparency;
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-br from-secondary to-primary text-white py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">{tp.heroTitle}</h1>
            <p className="text-xl text-white/90">
              {tp.heroSubtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="bg-muted rounded-xl p-8">
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                {tp.intro1}
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                {tp.intro2}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BOQ Summary */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold mb-8 text-center">{tp.boqTitle}</h2>
            <div className="bg-white rounded-xl p-8 shadow-sm mb-8">
              <div className="flex items-center space-x-3 mb-6">
                <FileText className="w-6 h-6 text-primary" />
                <h3 className="text-2xl font-semibold">{tp.assessmentTitle}</h3>
              </div>
              <p className="text-gray-700 text-lg mb-6">
                {tp.assessmentText}
              </p>
              <div className="bg-muted rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-lg font-semibold">{tp.totalBoq}</span>
                  <span className="text-2xl font-bold text-primary">GHS 37,250</span>
                </div>
                <p className="text-sm text-gray-600">
                  {tp.boqNote}
                </p>
              </div>
            </div>

            {/* BOQ Summary */}
            <div className="bg-white rounded-xl p-8 shadow-sm">
              <h3 className="text-xl font-semibold mb-6">{tp.costSummary}</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 pt-4 border-t-2 border-primary">
                  <span className="text-lg font-bold">{tp.totalProjectCost}</span>
                  <span className="text-lg font-bold text-primary">GHS 37,250</span>
                </div>
              </div>
              <p className="text-sm text-gray-600 mt-4">
                <strong>{tp.summaryNoteLabel}</strong> {tp.summaryNote}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Fundraising Dashboard */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold mb-8 text-center">{tp.dashTitle}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-muted rounded-xl p-6 text-center">
                <div className="text-3xl font-bold text-primary mb-2">GHS 37,250</div>
                <div className="text-gray-600 font-medium">{tp.boqTarget}</div>
              </div>
              <div className="bg-muted rounded-xl p-6 text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">GHS 44,750</div>
                <div className="text-gray-600 font-medium">{tp.amountRaised}</div>
              </div>
              <div className="bg-muted rounded-xl p-6 text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">120%</div>
                <div className="text-gray-600 font-medium">{tp.targetExceeded}</div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-sm">
              <div className="flex items-center space-x-3 mb-6">
                <BarChart3 className="w-6 h-6 text-primary" />
                <h3 className="text-2xl font-semibold">{tp.progressTitle}</h3>
              </div>
              <p className="text-gray-700 mb-6">
                {tp.progress1}
              </p>
              <p className="text-gray-700 mb-6">
                {tp.progress2}
              </p>
              <div className="bg-muted rounded-lg overflow-hidden mb-4">
                <GoogleSheetsEmbed
                  sheetUrl="https://docs.google.com/spreadsheets/d/1fyjItPyghvd5aVZSrrF__4U3gwLQcemCZHu6psPL-BA/edit?gid=609525463#gid=609525463"
                  title={tp.dashboardTitle}
                  height="500px"
                />
              </div>
              <div className="mt-6 pt-6 border-t border-gray-200">
                <p className="text-gray-700 mb-4">
                  {tp.donorsThanks}
                </p>
                <a
                  href="/partners#donors"
                  className="inline-flex items-center space-x-2 text-primary font-semibold hover:underline"
                >
                  <span>{tp.viewDonors}</span>
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
              <div className="bg-muted rounded-lg p-4">
                <div className="w-full bg-gray-200 rounded-full h-4 mb-2">
                  <div className="bg-primary h-4 rounded-full" style={{ width: '120%', maxWidth: '100%' }}></div>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>0%</span>
                  <span>{tp.progressBarLabel}</span>
                  <span>120%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contractor Invoice */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold mb-8 text-center">{tp.invoiceTitle}</h2>
            <div className="bg-white rounded-xl p-8 shadow-sm">
              <div className="flex items-center space-x-3 mb-6">
                <Receipt className="w-6 h-6 text-primary" />
                <h3 className="text-2xl font-semibold">{tp.paymentDocTitle}</h3>
              </div>
              <p className="text-gray-700 text-lg mb-6">
                {tp.paymentDocText}
              </p>
              <div className="bg-muted rounded-lg overflow-hidden">
                <div className="aspect-[3/4] relative">
                  <Image
                    src="/images/journey/proforma-invoice.jpg"
                    alt="Proforma Invoice - Bill of Quantities"
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
              <p className="text-sm text-gray-600 mt-4">
                <strong>{tp.proformaLabel}</strong> {tp.proformaText}
              </p>
              <p className="text-sm text-gray-500 mt-4">
                <strong>{tp.redactNoteLabel}</strong> {tp.redactNote}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Future Transparency */}
      <section className="py-20 bg-secondary text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">{tp.ongoingTitle}</h2>
            <p className="text-xl mb-8 text-white/90">
              {tp.ongoingText}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="px-8 py-4 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark transition-all transform hover:scale-105"
              >
                {tp.requestDocs}
              </a>
              <a
                href="/about"
                className="px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-all"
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

