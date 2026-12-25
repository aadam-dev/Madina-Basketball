import { Calendar, Clock, DollarSign, Users, CheckCircle, Phone } from "lucide-react";
import BookForm from "@/components/forms/BookForm";
import { getMessages } from "@/lib/i18n/server";

export default function Book() {
  const { t } = getMessages();
  const tp = t.formPages.book;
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

      {/* Booking Info */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold mb-8 text-center">{tp.infoTitle}</h2>
            <div className="bg-muted rounded-xl p-8 mb-8">
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                {tp.infoIntro}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-lg">
                  <div className="flex items-center space-x-2 mb-3">
                    <Clock className="w-5 h-5 text-primary" />
                    <span className="font-semibold">{tp.timeSlotsTitle}</span>
                  </div>
                  <p className="text-gray-600">
                    {tp.timeSlotsText}
                  </p>
                </div>
                <div className="bg-white p-6 rounded-lg">
                  <div className="flex items-center space-x-2 mb-3">
                    <Users className="w-5 h-5 text-primary" />
                    <span className="font-semibold">{tp.whoCanBookTitle}</span>
                  </div>
                  <p className="text-gray-600">
                    {tp.whoCanBookText}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Rules */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold mb-8 text-center">{tp.rulesTitle}</h2>
            <div className="bg-white rounded-xl p-8 shadow-sm">
              <ul className="space-y-4 text-gray-700">
                {tp.rules.map(([label, text]) => (
                  <li key={label} className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary mr-3 mt-1 flex-shrink-0" />
                    <span><strong>{label}</strong> {text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold mb-8 text-center">{tp.makeTitle}</h2>
            <div className="bg-muted rounded-xl p-8">
              <div className="flex items-center space-x-3 mb-6">
                <Calendar className="w-6 h-6 text-primary" />
                <h3 className="text-2xl font-semibold">{tp.formHeading}</h3>
              </div>
              <p className="text-gray-700 text-lg mb-8">
                {tp.formIntro}
              </p>

              <div className="bg-white rounded-lg p-6 sm:p-8 shadow-sm">
                <BookForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Special Bookings */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold mb-8 text-center">{tp.specialTitle}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <div className="flex items-center space-x-3 mb-4">
                  <Users className="w-6 h-6 text-primary" />
                  <h3 className="text-xl font-semibold">{tp.schoolsTitle}</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  {tp.schoolsText}
                </p>
                <a
                  href="/contact"
                  className="text-primary font-medium hover:underline inline-flex items-center"
                >
                  {tp.schoolsCta}
                  <Phone className="w-4 h-4 ml-1" />
                </a>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <div className="flex items-center space-x-3 mb-4">
                  <Users className="w-6 h-6 text-primary" />
                  <h3 className="text-xl font-semibold">{tp.leaguesTitle}</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  {tp.leaguesText}
                </p>
                <a
                  href="/contact"
                  className="text-primary font-medium hover:underline inline-flex items-center"
                >
                  {tp.leaguesCta}
                  <Phone className="w-4 h-4 ml-1" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact for Bookings */}
      <section className="py-20 bg-secondary text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">{tp.helpTitle}</h2>
            <p className="text-xl mb-8 text-white/90">
              {tp.helpText}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="px-8 py-4 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark transition-all transform hover:scale-105"
              >
                {tp.contactUs}
              </a>
              <a
                href="https://wa.me/233559602056"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-all"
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

