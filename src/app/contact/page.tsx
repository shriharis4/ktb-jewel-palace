import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBottomBar from "@/components/MobileBottomBar";
import WhatsAppButton from "@/components/WhatsAppButton";
import EnquiryForm from "@/components/EnquiryForm";
import { BUSINESS_INFO } from "@/lib/constants";
import { Phone, MapPin, Clock, MessageCircle, Navigation } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact & Store Location",
  description:
    "Visit KTB Jewel Palace at Station Road, Raichur. Call +91 8123535300 or WhatsApp us. Open Mon-Sat 10AM-9PM, Sun 10AM-8PM. Get directions.",
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-ivory pb-16 lg:pb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
          <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-warm-gray-900 mb-2 text-center">
            Visit Our Showroom
          </h1>
          <p className="text-center text-sm sm:text-base text-warm-gray-500 mb-6 sm:mb-10 max-w-lg mx-auto">
            We&apos;d love to welcome you. Walk in anytime during business hours or reach out via phone/WhatsApp.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12">
            {/* Left: Map + Info */}
            <div>
              {/* Map */}
              <div className="rounded-xl overflow-hidden h-[220px] sm:h-[300px] bg-warm-gray-100 mb-4 sm:mb-6">
                <iframe
                  src={BUSINESS_INFO.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="KTB Jewel Palace Location"
                />
              </div>

              {/* Contact Cards */}
              <div className="space-y-3 sm:space-y-4">
                <div className="flex items-start gap-3 sm:gap-4 p-3 sm:p-4 bg-white rounded-xl border border-warm-gray-100">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 bg-gold-100 rounded-full flex items-center justify-center shrink-0">
                    <MapPin size={18} className="text-gold-700" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-warm-gray-800">Address</h3>
                    <p className="text-sm text-warm-gray-600 mt-0.5">
                      {BUSINESS_INFO.address}
                    </p>
                    <p className="text-xs text-warm-gray-400 mt-0.5">({BUSINESS_INFO.landmark})</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 sm:gap-4 p-3 sm:p-4 bg-white rounded-xl border border-warm-gray-100">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 bg-gold-100 rounded-full flex items-center justify-center shrink-0">
                    <Phone size={18} className="text-gold-700" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-warm-gray-800">Phone</h3>
                    <a href={`tel:${BUSINESS_INFO.phone}`} className="text-sm text-gold-700 hover:underline mt-0.5 block">
                      {BUSINESS_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 sm:gap-4 p-3 sm:p-4 bg-white rounded-xl border border-warm-gray-100">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 bg-gold-100 rounded-full flex items-center justify-center shrink-0">
                    <Clock size={18} className="text-gold-700" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-warm-gray-800">Store Hours</h3>
                    <p className="text-sm text-warm-gray-600 mt-0.5">
                      Mon – Sat: {BUSINESS_INFO.hours.weekdays}
                    </p>
                    <p className="text-sm text-warm-gray-600">
                      Sunday: {BUSINESS_INFO.hours.sunday}
                    </p>
                    <p className="text-xs text-green-600 font-medium mt-1">Open all days</p>
                  </div>
                </div>

                {/* Quick Action Buttons */}
                <div className="grid grid-cols-3 gap-2.5 sm:gap-3 pt-2">
                  <a
                    href={`tel:${BUSINESS_INFO.phone}`}
                    className="flex flex-col items-center gap-1.5 p-2.5 sm:p-3 bg-gold-50 rounded-xl hover:bg-gold-100 transition-colors"
                  >
                    <Phone size={18} className="text-gold-700" />
                    <span className="text-[11px] sm:text-xs font-medium text-gold-800">Call</span>
                  </a>
                  <a
                    href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent("Hi, I'd like to visit KTB Jewel Palace. Are you open right now?")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-1.5 p-2.5 sm:p-3 bg-green-50 rounded-xl hover:bg-green-100 transition-colors"
                  >
                    <MessageCircle size={18} className="text-green-600" />
                    <span className="text-[11px] sm:text-xs font-medium text-green-700">WhatsApp</span>
                  </a>
                  <a
                    href="https://www.google.com/maps/dir//KTB+Jewel+Palace,+Station+Road,+Raichur"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-1.5 p-2.5 sm:p-3 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors"
                  >
                    <Navigation size={18} className="text-blue-600" />
                    <span className="text-[11px] sm:text-xs font-medium text-blue-700">Directions</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Enquiry Form */}
            <div>
              <div className="bg-white rounded-xl border border-warm-gray-100 p-4 sm:p-6 lg:p-8">
                <h2 className="font-display text-lg sm:text-xl font-semibold text-warm-gray-800 mb-2">
                  Send Us a Message
                </h2>
                <p className="text-sm text-warm-gray-500 mb-5 sm:mb-6">
                  We&apos;ll respond within 2 hours during business hours.
                </p>
                <EnquiryForm />
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <MobileBottomBar />
      <WhatsAppButton />
    </>
  );
}
