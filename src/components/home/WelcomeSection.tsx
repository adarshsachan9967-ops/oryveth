"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { useSite } from "@/context/SiteContext";

export function WelcomeSection() {
  const { t } = useSite();

  return (
    <section className="py-20 lg:py-28 bg-[#FAF8F1] bg-grain overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Side: Overlapping Humanitarian Photographs */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 relative pb-12 sm:pb-16"
          >
            <div className="relative w-[84%] aspect-[4/5] rounded-2xl overflow-hidden shadow-xl border border-[#123C32]/10">
              <Image
                src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1000&q=80"
                alt="Community members gathered with warmth and solidarity"
                fill
                sizes="(max-width: 1024px) 84vw, 40vw"
                className="object-cover"
              />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="absolute right-0 bottom-0 w-[56%] aspect-square rounded-2xl overflow-hidden shadow-2xl border-4 border-[#FAF8F1]"
            >
              <Image
                src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80"
                alt="Young learner reading in a supportive environment"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </motion.div>

            {/* Decorative Handwritten-style Badge */}
            <div className="absolute -top-4 right-4 sm:right-12 bg-[#123C32] text-[#FAF8F1] px-5 py-3 rounded-2xl shadow-lg border border-[#E9B949]/30">
              <p className="font-serif italic text-base sm:text-lg text-[#E9B949]">
                Hope in Action
              </p>
              <p className="text-[11px] uppercase tracking-widest text-[#FAF8F1]/80">
                Dignity • Purpose
              </p>
            </div>
          </motion.div>

          {/* Right Side: Editorial Content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#23856D]">
              <Sparkles className="h-4 w-4 text-[#E9B949]" />
              <span>{t.welcome.eyebrow}</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#123C32] leading-[1.15]">
              Small Acts of <span className="italic-accent text-[#23856D]">Kindness</span> Can Create Extraordinary Change.
            </h2>

            <div className="space-y-4 text-base sm:text-lg text-[#66756F] leading-relaxed">
              <p>
                ORYVETH is built on the belief that meaningful change begins
                when people come together with compassion and purpose. Our
                mission is to create opportunities, strengthen communities and
                support individuals in building healthier, more dignified and
                hopeful lives.
              </p>
              <p>
                Through education, healthcare, empowerment, environmental
                responsibility and community welfare, we aspire to create
                lasting positive change.
              </p>
            </div>

            {/* Animated handwritten-style SVG flourish */}
            <div className="pt-1">
              <svg
                width="180"
                height="24"
                viewBox="0 0 180 24"
                fill="none"
                aria-hidden="true"
              >
                <motion.path
                  d="M2 16C34 4 68 22 104 10C132 1 154 18 178 8"
                  stroke="#E9B949"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: "easeInOut" }}
                />
              </svg>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <Link
                href="/our-story"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#123C32] text-[#FAF8F1] hover:bg-[#23856D] font-semibold text-sm transition-all shadow-sm"
              >
                <span>{t.welcome.ctaStory}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/vision-mission"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#123C32] hover:text-[#23856D] border-b border-[#123C32]/30 hover:border-[#23856D] pb-1 transition-colors"
              >
                <span>{t.welcome.ctaVision}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
