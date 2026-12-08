"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import type { ImpactStat } from "@/types";

function AnimatedCounter({
  value,
  suffix,
}: {
  value: number;
  suffix: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1400;
    const stepTime = 20;
    const steps = duration / stepTime;
    const increment = value / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {count.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

export function ImpactStatsSection({ stats }: { stats: ImpactStat[] }) {
  return (
    <section
      aria-label="Impact statistics"
      className="relative py-20 lg:py-24 bg-[#123C32] text-[#FAF8F1] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-white/15">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#E9B949] font-semibold">
              Measurable Transparency
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold mt-2">
              Every Number Represents a <span className="italic-accent text-[#E9B949]">Human Story</span>
            </h2>
          </div>
          <p className="text-sm text-[#FAF8F1]/75 max-w-md">
            ORYVETH publishes only verified metrics from active programs.
            Unverified counters remain transparently marked as our journey grows.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-12">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="p-7 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-[#E9B949]/40 transition-colors"
            >
              <div className="text-xs uppercase tracking-widest text-[#FAF8F1]/65 font-medium">
                {stat.label}
              </div>
              <div className="mt-3">
                {stat.is_verified && stat.value !== null ? (
                  <div className="font-serif text-4xl sm:text-5xl font-semibold text-[#E9B949]">
                    <AnimatedCounter
                      value={stat.value}
                      suffix={stat.suffix || ""}
                    />
                  </div>
                ) : (
                  <div className="font-serif italic text-xl sm:text-2xl text-[#E9B949]/90 py-2">
                    {stat.display_placeholder || "Our journey is growing"}
                  </div>
                )}
              </div>
              <div className="mt-3 text-[11px] text-[#FAF8F1]/55">
                {stat.is_verified
                  ? "Verified trust metric"
                  : "Live counter activates upon verified milestone"}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
