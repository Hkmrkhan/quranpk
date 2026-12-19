"use client";

import { FaWhatsapp } from "react-icons/fa";
import { SITE_CONFIG } from "@/data/site";

export default function FloatingWhatsApp() {
  return (
    <a
      href={SITE_CONFIG.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Hafiz Huzaifa on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-sage-800 text-cream-50 border border-gold-400/70 shadow-xl hover:bg-sage-700 hover:scale-105 transition-all duration-300 group"
    >
      <FaWhatsapp className="w-5 h-5 text-gold-400 group-hover:scale-110 transition-transform" />
      <span className="text-xs sm:text-sm font-extrabold hidden sm:inline">
        Chat on WhatsApp
      </span>
    </a>
  );
}
