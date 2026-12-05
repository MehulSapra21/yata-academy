"use client";

import { MessageCircle } from "lucide-react";
import { ACADEMY_WHATSAPP } from "@/data/results";

export default function WhatsAppFloat() {
  const whatsappUrl = `https://wa.me/${ACADEMY_WHATSAPP.phoneNumber}?text=${encodeURIComponent(
    ACADEMY_WHATSAPP.defaultMessage
  )}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with YATA on WhatsApp"
      className="group fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-full border border-emerald-400/30 bg-emerald-600 px-4 py-3 text-chalk shadow-2xl shadow-black/50 transition hover:scale-105 hover:bg-emerald-500"
    >
      <MessageCircle className="h-5 w-5 fill-current" />
      <span className="hidden text-xs font-bold uppercase tracking-wider sm:inline">
        Quick Inquiry
      </span>
    </a>
  );
}