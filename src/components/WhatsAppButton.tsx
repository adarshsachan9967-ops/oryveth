"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { useSite } from "@/context/SiteContext";

export function WhatsAppButton() {
  const { settings } = useSite();

  if (!settings.whatsapp_enabled || !settings.whatsapp_number) {
    return null;
  }

  const cleanPhone = settings.whatsapp_number.replace(/[^0-9]/g, "");
  if (!cleanPhone) return null;

  return (
    <a
      href={`https://wa.me/${cleanPhone}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-20 lg:bottom-6 left-5 z-40 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#23856D] text-white shadow-lg hover:bg-[#123C32] transition-all text-xs font-semibold no-print"
    >
      <MessageCircle className="h-4 w-4" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
