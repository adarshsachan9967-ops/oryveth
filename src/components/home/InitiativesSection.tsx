"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  BookOpen,
  HeartPulse,
  Sparkles,
  Utensils,
  Sprout,
  Home,
  HandHeart,
  ArrowRight,
} from "lucide-react";
import type { Initiative } from "@/types";
import { Tilt3DCard } from "@/components/ui/Tilt3DCard";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  BookOpen,
  HeartPulse,
  Sparkles,
  Utensils,
  Sprout,
  Home,
  HandHeart,
};

export function InitiativesSection({
  initiatives,
}: {
  initiatives: Initiative[];
}) {
  return (
    <section className="py-20 lg:py-28 bg-[#FFFFFF]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.2em] text-[#23856D] font-semibold">
              Our Core Initiatives
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#123C32] mt-2 leading-tight">
              Creating Change Where It <span className="italic-accent text-[#23856D]">Matters Most.</span>
            </h2>
          </div>
          <Link
            href="/initiatives"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#123C32] hover:text-[#23856D] border-b border-[#123C32]/30 pb-1 self-start md:self-auto"
          >
            <span>Explore All 7 Initiatives</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          {initiatives.map((item, idx) => {
            const Icon = iconMap[item.icon_name] || Sparkles;
            const colSpan =
              idx === 0
                ? "lg:col-span-7"
                : idx === 1
                ? "lg:col-span-5"
                : idx === 2 || idx === 3 || idx === 4
                ? "lg:col-span-4"
                : "lg:col-span-6";

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: (idx % 3) * 0.08 }}
                className={`${colSpan}`}
              >
                <Tilt3DCard
                  intensity={7}
                  className="group relative rounded-2xl overflow-hidden bg-[#FAF8F1] border border-[#123C32]/12 hover:border-[#23856D]/50 transition-colors flex flex-col"
                >
                  <article className="flex-1 flex flex-col">
                <div className="relative h-60 sm:h-64 overflow-hidden">
                  <Image
                    src={item.hero_image_url}
                    alt={item.hero_image_alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#123C32]/80 via-[#123C32]/20 to-transparent" />
                  <div className="absolute top-4 left-4 h-11 w-11 rounded-xl bg-[#FAF8F1]/95 text-[#123C32] flex items-center justify-center shadow-sm">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="text-[11px] uppercase tracking-widest text-[#E9B949] font-semibold">
                      Pillar 0{idx + 1}
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-semibold text-white mt-0.5">
                      {item.title}
                    </h3>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <p className="text-sm text-[#66756F] leading-relaxed">
                    {item.short_description}
                  </p>
                  <Link
                    href={`/initiatives/${item.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#123C32] group-hover:text-[#23856D] transition-colors"
                  >
                    <span>Explore More</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1.5" />
                  </Link>
                </div>
                  </article>
                </Tilt3DCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
