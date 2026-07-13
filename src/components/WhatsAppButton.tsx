"use client";

import { MessageCircle } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";
import { getWhatsAppUrl } from "@/lib/utils";

interface WhatsAppButtonProps {
  message?: string;
  productName?: string;
  className?: string;
}

export default function WhatsAppButton({
  message,
  productName,
  className,
}: WhatsAppButtonProps) {
  const defaultMessage = productName
    ? `Hi, I'm interested in "${productName}" from KTB Jewel Palace. Could you share more details?`
    : "Hi, I'd like to enquire about jewellery at KTB Jewel Palace.";

  const url = getWhatsAppUrl(BUSINESS_INFO.whatsappNumber, message || defaultMessage);

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={className || "hidden lg:flex fixed bottom-6 right-6 z-50 items-center gap-2 px-5 py-3 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-200 group"}
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={20} className="group-hover:scale-110 transition-transform" />
      <span className="text-sm font-medium">WhatsApp Us</span>
    </a>
  );
}
