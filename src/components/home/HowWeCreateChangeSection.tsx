"use client";

import React from "react";
import { motion } from "framer-motion";
import { SearchCheck, Lightbulb, HandHelping, BarChart3 } from "lucide-react";
import { Tilt3DCard } from "@/components/ui/Tilt3DCard";

const steps = [
  {
    num: "01",
    title: "Understand Community Needs",
    desc: "We listen directly to families, educators, elders, and local leaders to identify root challenges with humility and respect.",
    icon: SearchCheck,
  },
  {
    num: "02",
    title: "Develop Meaningful Solutions",
    desc: "Together with specialists and volunteers, we co-design practical, culturally grounded programs tailored to local realities.",
    icon: Lightbulb,
  },
  {
    num: "03",
    title: "Take Compassionate Action",
    desc: "We mobilize resources, volunteers, and community participation to deliver consistent support with dignity.",
    icon: HandHelping,
  },
  {
    num: "04",
    title: "Measure & Sustain Impact",
    desc: "We track verified outcomes, publish transparent reports, and nurture local ownership so positive change endures.",
    icon: BarChart3,
  },
];

export function HowWeCreateChangeSection() {
  return (
    <section className="py-20 lg:py-28 bg-[#FAF8F1] bg-grain">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs uppercase tracking-[0.2em] text-[#23856D] font-semibold">
            Our Approach
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#123C32] mt-2">
            How We <span className="italic-accent text-[#23856D]">Create Change</span>
          </h2>
        </div>

        <div className="relative">
          {/* Connecting line on desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-px bg-[#123C32]/15"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.1 }}
                  className="relative"
                >
                  <Tilt3DCard
                    intensity={9}
                    className="bg-white p-7 rounded-2xl border border-[#123C32]/10 shadow-sm flex flex-col gap-4"
                  >
                    <div
                      style={{ transform: "translateZ(20px)" }}
                      className="flex items-center justify-between"
                    >
                      <div className="h-12 w-12 rounded-2xl bg-[#123C32] text-[#E9B949] flex items-center justify-center shadow-sm">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-serif text-3xl font-semibold text-[#123C32]/20">
                        {step.num}
                      </span>
                    </div>
                    <h3
                      style={{ transform: "translateZ(14px)" }}
                      className="font-serif text-xl font-semibold text-[#123C32]"
                    >
                      {step.title}
                    </h3>
                    <p className="text-sm text-[#66756F] leading-relaxed">
                      {step.desc}
                    </p>
                  </Tilt3DCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
