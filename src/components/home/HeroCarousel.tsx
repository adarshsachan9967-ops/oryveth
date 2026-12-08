"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Pause,
  Play,
  Sparkles,
} from "lucide-react";
import type { HeroBanner } from "@/types";
import { useSite } from "@/context/SiteContext";

export function HeroCarousel({ banners }: { banners: HeroBanner[] }) {
  const { lang, t } = useSite();
  const [current, setCurrent] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const total = banners.length;
  const DURATION = 6500;

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % total);
    setProgress(0);
  }, [total]);

  const prevSlide = useCallback(() => {
    setCurrent((prev) => (prev - 1 + total) % total);
    setProgress(0);
  }, [total]);

  useEffect(() => {
    if (!isPlaying || total <= 1) return;
    const interval = 50;
    const step = (interval / DURATION) * 100;
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev + step >= 100) {
          setCurrent((c) => (c + 1) % total);
          return 0;
        }
        return prev + step;
      });
    }, interval);
    return () => clearInterval(timer);
  }, [isPlaying, total]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    setIsPlaying(false);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) nextSlide();
      else prevSlide();
    }
    touchStartX.current = null;
  };

  const active = banners[current] || banners[0];
  if (!active) return null;

  const heading = lang === "hi" && active.heading_hi ? active.heading_hi : active.heading;
  const description =
    lang === "hi" && active.description_hi ? active.description_hi : active.description;

  return (
    <section
      aria-label="Hero showcase"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full min-h-[90vh] lg:min-h-[96vh] flex items-end pb-16 sm:pb-24 pt-36 overflow-hidden bg-[#123C32]"
    >
      {/* Background Image with Crossfade & Cinematic Zoom */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={{ opacity: 0.35, scale: 1.07 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0.25 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <Image
            src={active.image_url}
            alt={active.image_alt}
            fill
            priority={current === 0}
            sizes="100vw"
            className="object-cover object-center"
          />
          {/* Cinematic Gradient Overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#123C32]/95 via-[#123C32]/55 to-[#123C32]/40" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#172521]/85 via-[#172521]/40 to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id + "-text"}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-[#E9B949]/40 text-[#E9B949] text-xs font-semibold uppercase tracking-[0.16em]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{active.badge}</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-semibold text-[#FAF8F1] leading-[1.08] tracking-tight">
                {heading}
              </h1>

              <p className="text-base sm:text-lg lg:text-xl text-[#FAF8F1]/85 leading-relaxed max-w-2xl">
                {description}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href={active.primary_cta_href}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#E9B949] text-[#172521] hover:bg-[#d8a738] font-semibold text-sm sm:text-base transition-all hover:-translate-y-0.5 shadow-lg"
                >
                  <span>{active.primary_cta_label}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                {active.secondary_cta_label && active.secondary_cta_href && (
                  <Link
                    href={active.secondary_cta_href}
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-[#FAF8F1]/40 bg-white/10 backdrop-blur-sm text-[#FAF8F1] hover:bg-white/20 font-medium text-sm sm:text-base transition-all"
                  >
                    <span>{active.secondary_cta_label}</span>
                  </Link>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel Controls & Progress Indicators */}
        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1 max-w-md">
            <span className="font-serif text-sm text-[#E9B949] font-semibold tabular-nums">
              0{current + 1} / 0{total}
            </span>
            <div className="flex-1 grid grid-cols-5 gap-2">
              {banners.map((b, idx) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => {
                    setCurrent(idx);
                    setProgress(0);
                    setIsPlaying(false);
                  }}
                  aria-label={`Go to slide ${idx + 1}: ${b.badge}`}
                  className="group py-2 text-left"
                >
                  <div className="h-1 w-full rounded-full bg-white/20 overflow-hidden">
                    <div
                      className="h-full bg-[#E9B949] transition-all duration-100"
                      style={{
                        width:
                          idx === current
                            ? `${progress}%`
                            : idx < current
                            ? "100%"
                            : "0%",
                      }}
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                prevSlide();
              }}
              aria-label={t.hero.prev}
              className="h-10 w-10 rounded-full border border-white/25 bg-white/10 hover:bg-white/20 text-[#FAF8F1] flex items-center justify-center transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              aria-label={isPlaying ? t.hero.pause : t.hero.play}
              className="h-10 w-10 rounded-full border border-white/25 bg-white/10 hover:bg-white/20 text-[#FAF8F1] flex items-center justify-center transition-colors"
            >
              {isPlaying ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="h-4 w-4" />
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                nextSlide();
              }}
              aria-label={t.hero.next}
              className="h-10 w-10 rounded-full border border-white/25 bg-white/10 hover:bg-white/20 text-[#FAF8F1] flex items-center justify-center transition-colors"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
