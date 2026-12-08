"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Eye,
  Compass,
  ShieldCheck,
  Heart,
  Scale,
  Sprout,
  Users,
  CheckCircle2,
} from "lucide-react";

const coreValues = [
  { name: "Humanity", icon: Users, desc: "Every person deserves warmth and respect." },
  { name: "Integrity", icon: ShieldCheck, desc: "Honest stewardship in every action." },
  { name: "Equality", icon: Scale, desc: "Inclusive opportunity without discrimination." },
  { name: "Transparency", icon: CheckCircle2, desc: "Open governance and clear reporting." },
  { name: "Compassion", icon: Heart, desc: "Empathy translated into practical care." },
  { name: "Sustainability", icon: Sprout, desc: "Long-term ecological & social resilience." },
  { name: "Accountability", icon: Compass, desc: "Measurable responsibility to communities." },
];

export function VisionMissionValuesSection() {
  return (
    <section className="py-20 lg:py-28 bg-[#FAF8F1] bg-grain">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs uppercase tracking-[0.2em] text-[#23856D] font-semibold">
            Guiding Philosophy
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#123C32] mt-2">
            Our Vision, Mission & <span className="italic-accent text-[#23856D]">Values</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Block 1: Our Vision */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 p-8 sm:p-10 rounded-3xl bg-[#123C32] text-[#FAF8F1] flex flex-col justify-between relative overflow-hidden"
          >
            <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-[#23856D]/25 blur-2xl" />
            <div className="relative z-10 space-y-4">
              <div className="h-12 w-12 rounded-2xl bg-[#E9B949]/15 border border-[#E9B949]/40 flex items-center justify-center text-[#E9B949]">
                <Eye className="h-6 w-6" />
              </div>
              <span className="block text-xs uppercase tracking-widest text-[#E9B949] font-semibold">
                Our Vision
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold leading-snug">
                A world where every individual has access to dignity, education,
                healthcare and opportunities to thrive.
              </h3>
            </div>
            <p className="relative z-10 text-sm text-[#FAF8F1]/75 mt-8 pt-6 border-t border-white/15">
              Guided by humanity and equality across every neighborhood we serve.
            </p>
          </motion.div>

          {/* Block 2: Our Mission */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-6 p-8 sm:p-10 rounded-3xl bg-[#FFFFFF] text-[#172521] border border-[#123C32]/12 flex flex-col justify-between relative overflow-hidden"
          >
            <div className="space-y-4">
              <div className="h-12 w-12 rounded-2xl bg-[#123C32]/8 border border-[#123C32]/15 flex items-center justify-center text-[#123C32]">
                <Compass className="h-6 w-6" />
              </div>
              <span className="block text-xs uppercase tracking-widest text-[#23856D] font-semibold">
                Our Mission
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#123C32] leading-snug">
                To work towards sustainable social development through
                compassionate action, community participation and meaningful
                initiatives.
              </h3>
            </div>
            <p className="text-sm text-[#66756F] mt-8 pt-6 border-t border-[#123C32]/10">
              Collaborating with local voices, volunteers, and institutions for lasting change.
            </p>
          </motion.div>

          {/* Block 3: Our 7 Values */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-12 p-8 sm:p-10 rounded-3xl bg-[#FFFFFF] border border-[#123C32]/12"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-8">
              <div>
                <span className="text-xs uppercase tracking-widest text-[#23856D] font-semibold">
                  Our Values
                </span>
                <h3 className="font-serif text-2xl font-semibold text-[#123C32] mt-1">
                  Seven Principles That Anchor Every Decision
                </h3>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-4">
              {coreValues.map((val) => {
                const Icon = val.icon;
                return (
                  <div
                    key={val.name}
                    className="p-4 rounded-2xl bg-[#FAF8F1] border border-[#123C32]/10 hover:border-[#E9B949] transition-colors flex flex-col gap-2.5"
                  >
                    <Icon className="h-5 w-5 text-[#23856D]" />
                    <div className="font-serif text-base font-semibold text-[#123C32]">
                      {val.name}
                    </div>
                    <p className="text-xs text-[#66756F] leading-relaxed">
                      {val.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
