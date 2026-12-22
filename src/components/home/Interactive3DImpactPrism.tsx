"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  BookOpen,
  HeartPulse,
  Sparkles,
  Sprout,
  ArrowRight,
  Compass,
} from "lucide-react";
import { Tilt3DCard } from "@/components/ui/Tilt3DCard";

const dimensions = [
  {
    id: "education",
    num: "01",
    title: "Education & Youth",
    subtitle: "Learning spaces, books & digital literacy",
    stat: "Foundational Equity",
    href: "/initiatives/education",
    icon: BookOpen,
    accent: "#E9B949",
  },
  {
    id: "healthcare",
    num: "02",
    title: "Preventive Care",
    subtitle: "Wellness awareness & screening camps",
    stat: "Community Health",
    href: "/initiatives/healthcare",
    icon: HeartPulse,
    accent: "#23856D",
  },
  {
    id: "women",
    num: "03",
    title: "Women Leadership",
    subtitle: "Vocational skills & financial independence",
    stat: "Self-Reliance",
    href: "/initiatives/women-empowerment",
    icon: Sparkles,
    accent: "#E9B949",
  },
  {
    id: "environment",
    num: "04",
    title: "Living Earth",
    subtitle: "Tree stewardship & water conservation",
    stat: "Sustainability",
    href: "/initiatives/environment",
    icon: Sprout,
    accent: "#23856D",
  },
];

export function Interactive3DImpactPrism() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = dimensions[activeIdx];

  return (
    <section
      aria-label="3D Interactive Ecosystem of Change"
      className="relative py-24 lg:py-32 bg-[#172521] text-[#FAF8F1] overflow-hidden"
    >
      {/* 3D Ambient Orbital Rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
          className="w-[680px] h-[680px] rounded-full border border-[#E9B949]/10 border-dashed"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 64, repeat: Infinity, ease: "linear" }}
          className="absolute w-[920px] h-[920px] rounded-full border border-[#23856D]/15"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Interactive 3D Orbital Stage */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/8 border border-[#E9B949]/35 text-[#E9B949] text-xs font-semibold uppercase tracking-[0.18em]">
              <Compass className="h-3.5 w-3.5" />
              <span>3D Ecosystem of Change</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight">
              Four Interconnected{" "}
              <span className="italic-accent text-[#E9B949]">Dimensions</span> of
              Dignity.
            </h2>

            <p className="text-sm sm:text-base text-[#FAF8F1]/75 leading-relaxed">
              Hover or select any pillar to explore how education, health,
              women’s independence, and ecological care reinforce one another in
              every community we serve.
            </p>

            {/* Active Dimension Spotlight */}
            <Tilt3DCard
              intensity={8}
              className="rounded-3xl bg-gradient-to-br from-[#123C32] to-[#0e2c25] border border-[#E9B949]/30 p-7 shadow-2xl"
            >
              <div style={{ transform: "translateZ(26px)" }} className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-widest text-[#E9B949] font-semibold">
                    {current.stat}
                  </span>
                  <span className="font-serif text-2xl text-white/30 font-semibold">
                    {current.num}
                  </span>
                </div>
                <h3 className="font-serif text-2xl font-semibold text-white">
                  {current.title}
                </h3>
                <p className="text-sm text-[#FAF8F1]/80">{current.subtitle}</p>
                <Link
                  href={current.href}
                  className="inline-flex items-center gap-2 pt-2 text-xs font-semibold uppercase tracking-wider text-[#E9B949] hover:underline"
                >
                  <span>Explore Pillar</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Tilt3DCard>
          </div>

          {/* Right: 2x2 3D Depth Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {dimensions.map((dim, idx) => {
              const Icon = dim.icon;
              const isActive = idx === activeIdx;
              return (
                <Tilt3DCard key={dim.id} intensity={12}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIdx(idx)}
                    onClick={() => setActiveIdx(idx)}
                    className={`w-full h-full text-left p-7 rounded-3xl border transition-all duration-300 flex flex-col justify-between gap-6 ${
                      isActive
                        ? "bg-[#123C32] border-[#E9B949] shadow-2xl"
                        : "bg-white/[0.04] border-white/12 hover:border-white/30"
                    }`}
                  >
                    <div
                      style={{ transform: "translateZ(24px)" }}
                      className="flex items-center justify-between w-full"
                    >
                      <div
                        className="h-12 w-12 rounded-2xl flex items-center justify-center"
                        style={{
                          backgroundColor: isActive
                            ? "#E9B949"
                            : "rgba(255,255,255,0.08)",
                          color: isActive ? "#172521" : "#E9B949",
                        }}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="font-serif text-3xl font-semibold text-white/20">
                        {dim.num}
                      </span>
                    </div>

                    <div
                      style={{ transform: "translateZ(18px)" }}
                      className="space-y-1.5"
                    >
                      <div className="text-[11px] uppercase tracking-widest text-[#E9B949] font-semibold">
                        {dim.stat}
                      </div>
                      <h3 className="font-serif text-xl font-semibold text-[#FAF8F1]">
                        {dim.title}
                      </h3>
                      <p className="text-xs text-[#FAF8F1]/70 leading-relaxed">
                        {dim.subtitle}
                      </p>
                    </div>
                  </button>
                </Tilt3DCard>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
