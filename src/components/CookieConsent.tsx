"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ShieldCheck, X } from "lucide-react";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const saved = localStorage.getItem("oryveth_cookie_consent");
    if (!saved) {
      const timer = setTimeout(() => setVisible(true), 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleChoice = (choice: "essential" | "all") => {
    localStorage.setItem("oryveth_cookie_consent", choice);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="fixed bottom-20 lg:bottom-5 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-md z-50 bg-[#172521] text-[#FAF8F1] rounded-2xl p-5 shadow-2xl border border-white/15 no-print"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 text-[#E9B949] text-xs font-semibold uppercase tracking-wider">
          <ShieldCheck className="h-4 w-4" />
          <span>Privacy & Cookies</span>
        </div>
        <button
          type="button"
          onClick={() => handleChoice("essential")}
          aria-label="Close cookie banner"
          className="text-[#FAF8F1]/60 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
      <p className="text-xs text-[#FAF8F1]/80 leading-relaxed mt-2">
        ORYVETH uses essential cookies for language preferences and core site
        functionality. Optional analytics are only enabled with your consent.{" "}
        <Link href="/cookie-policy" className="text-[#E9B949] underline">
          Cookie Policy
        </Link>
      </p>
      <div className="flex items-center gap-2.5 mt-4">
        <button
          type="button"
          onClick={() => handleChoice("all")}
          className="px-4 py-1.5 rounded-full bg-[#E9B949] text-[#172521] text-xs font-semibold hover:bg-[#d8a738] transition-colors"
        >
          Accept All
        </button>
        <button
          type="button"
          onClick={() => handleChoice("essential")}
          className="px-4 py-1.5 rounded-full border border-white/25 text-[#FAF8F1] text-xs font-medium hover:bg-white/10 transition-colors"
        >
          Essential Only
        </button>
      </div>
    </div>
  );
}
