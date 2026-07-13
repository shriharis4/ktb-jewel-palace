"use client";

import { Phone, MessageCircle, MapPin, Send } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";
import { getWhatsAppUrl, getDirectionsUrl } from "@/lib/utils";

export default function MobileBottomBar() {
  const whatsappUrl = getWhatsAppUrl(
    BUSINESS_INFO.whatsappNumber,
    "Hi, I'd like to enquire about jewellery at KTB Jewel Palace."
  );

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gold-200 shadow-[0_-2px_10px_rgba(0,0,0,0.1)]">
      <div className="grid grid-cols-4 divide-x divide-warm-gray-100">
        <a
          href={`tel:${BUSINESS_INFO.phone}`}
          className="flex flex-col items-center justify-center py-2.5 text-warm-gray-600 hover:text-gold-700 active:bg-gold-50 transition-colors"
          aria-label="Call KTB Jewel Palace"
        >
          <Phone size={20} />
          <span className="text-[10px] font-medium mt-1">Call</span>
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-2.5 text-green-600 hover:text-green-700 active:bg-green-50 transition-colors"
          aria-label="WhatsApp KTB Jewel Palace"
        >
          <MessageCircle size={20} />
          <span className="text-[10px] font-medium mt-1">WhatsApp</span>
        </a>
        <a
          href={getDirectionsUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-2.5 text-warm-gray-600 hover:text-gold-700 active:bg-gold-50 transition-colors"
          aria-label="Get directions to KTB Jewel Palace"
        >
          <MapPin size={20} />
          <span className="text-[10px] font-medium mt-1">Directions</span>
        </a>
        <a
          href="#enquiry"
          className="flex flex-col items-center justify-center py-2.5 text-warm-gray-600 hover:text-gold-700 active:bg-gold-50 transition-colors"
          aria-label="Send an enquiry"
        >
          <Send size={20} />
          <span className="text-[10px] font-medium mt-1">Enquire</span>
        </a>
      </div>
    </div>
  );
}
