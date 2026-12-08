"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Quote,
  UserCheck,
  Info,
} from "lucide-react";
import type { ImpactStory, SiteSettings } from "@/types";

export function StoriesAndFounderSection({
  stories,
  settings,
}: {
  stories: ImpactStory[];
  settings: SiteSettings;
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const currentStory = stories[activeIdx] || stories[0];

  return (
    <>
      {/* Section 14: Stories of Hope */}
      <section className="py-20 lg:py-28 bg-[#FAF8F1] bg-grain">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#23856D] font-semibold">
                Stories of Hope
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#123C32] mt-2">
                Journeys of <span className="italic-accent text-[#23856D]">Resilience & Dignity</span>
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  setActiveIdx((i) => (i - 1 + stories.length) % stories.length)
                }
                aria-label="Previous story"
                className="h-10 w-10 rounded-full border border-[#123C32]/25 flex items-center justify-center hover:bg-[#123C32] hover:text-white transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setActiveIdx((i) => (i + 1) % stories.length)}
                aria-label="Next story"
                className="h-10 w-10 rounded-full border border-[#123C32]/25 flex items-center justify-center hover:bg-[#123C32] hover:text-white transition-colors"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {currentStory && (
            <motion.div
              key={currentStory.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden bg-white border border-[#123C32]/12 shadow-sm"
            >
              <div className="lg:col-span-5 relative h-72 lg:h-auto min-h-[340px]">
                <Image
                  src={currentStory.image_url}
                  alt={currentStory.image_alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                {currentStory.is_demo && (
                  <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#172521]/85 text-[#E9B949] text-[11px] font-semibold">
                    <Info className="h-3.5 w-3.5" />
                    Sample Story (Development Preview)
                  </span>
                )}
              </div>
              <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <span className="inline-block text-xs uppercase tracking-widest text-[#23856D] font-semibold">
                    {currentStory.category}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#123C32]">
                    {currentStory.title}
                  </h3>
                  <p className="text-base text-[#66756F] leading-relaxed">
                    {currentStory.summary}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#123C32]/10">
                  <span className="text-xs text-[#66756F]">
                    {currentStory.beneficiary_label}
                  </span>
                  <Link
                    href="/stories-of-hope"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#123C32] text-[#FAF8F1] hover:bg-[#23856D] text-xs font-semibold transition-colors"
                  >
                    <span>Read Full Story</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* Section 15: Founder's Message */}
      <section className="py-20 lg:py-28 bg-[#FFFFFF]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center bg-[#FAF8F1] rounded-3xl p-8 sm:p-12 border border-[#123C32]/12">
            {/* Founder Photo Placeholder / Configurable */}
            <div className="lg:col-span-4 flex flex-col items-center text-center">
              <div className="relative w-56 h-64 rounded-2xl overflow-hidden bg-[#123C32]/10 border border-[#123C32]/15 flex items-center justify-center">
                {settings.founder_photo_url ? (
                  <Image
                    src={settings.founder_photo_url}
                    alt={settings.founder_name || "Founder portrait"}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="p-6 text-center space-y-2 text-[#66756F]">
                    <UserCheck className="h-12 w-12 mx-auto text-[#123C32]/40" />
                    <p className="text-xs font-medium">
                      Founder Portrait Configurable in Admin Panel
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-8 space-y-5">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#23856D] font-semibold">
                <Quote className="h-4 w-4 text-[#E9B949]" />
                <span>Founder’s Message</span>
              </div>

              <blockquote className="font-serif text-xl sm:text-2xl lg:text-3xl text-[#123C32] leading-relaxed italic">
                &ldquo;{settings.founder_message}&rdquo;
              </blockquote>

              <div className="pt-4 border-t border-[#123C32]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="font-serif text-lg font-semibold text-[#123C32]">
                    {settings.founder_name || "Founder Profile (Configurable in Admin)"}
                  </div>
                  <div className="text-xs uppercase tracking-wider text-[#66756F]">
                    {settings.founder_designation}
                  </div>
                </div>

                <Link
                  href="/founders-message"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#123C32] hover:text-[#23856D]"
                >
                  <span>Read More</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
