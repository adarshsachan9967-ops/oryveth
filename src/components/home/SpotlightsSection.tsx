"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Leaf, Check } from "lucide-react";

export function SpotlightsSection() {
  return (
    <>
      {/* Section 10: Education Spotlight */}
      <section className="py-20 lg:py-28 bg-[#FFFFFF] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6 space-y-6"
            >
              <span className="text-xs uppercase tracking-[0.2em] text-[#23856D] font-semibold">
                Education Spotlight
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#123C32] leading-tight">
                Education Is the Beginning of Every <span className="italic-accent text-[#23856D]">Possibility.</span>
              </h2>
              <p className="text-base text-[#66756F] leading-relaxed">
                Every child deserves more than a seat in a classroom—they deserve
                engaging books, digital readiness, attentive mentors, and a safe
                space to dream boldly.
              </p>
              <div className="grid grid-cols-2 gap-3 pt-2">
                {[
                  "Access to Learning",
                  "School Supplies & Kits",
                  "Digital Literacy",
                  "Scholarships",
                  "Peer & Adult Mentorship",
                  "Holistic Child Development",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-sm text-[#172521] font-medium"
                  >
                    <Check className="h-4 w-4 text-[#23856D] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div className="pt-3">
                <Link
                  href="/initiatives/education"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#123C32] text-[#FAF8F1] hover:bg-[#23856D] text-sm font-semibold transition-colors"
                >
                  <span>Explore Education Initiative</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>

            {/* Editorial Photo Collage */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="relative h-64 sm:h-80 rounded-2xl overflow-hidden shadow-md mt-8"
              >
                <Image
                  src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80"
                  alt="Students learning in a rural classroom"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="relative h-64 sm:h-80 rounded-2xl overflow-hidden shadow-md"
              >
                <Image
                  src="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=900&q=80"
                  alt="Books and learning resources for students"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 11: Healthcare Spotlight */}
      <section className="py-20 lg:py-28 bg-[#FAF8F1] bg-grain">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6 order-2 lg:order-1 relative h-80 sm:h-[440px] rounded-3xl overflow-hidden shadow-xl"
            >
              <Image
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80"
                alt="Medical professionals supporting community wellness"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6 order-1 lg:order-2 space-y-6"
            >
              <span className="text-xs uppercase tracking-[0.2em] text-[#23856D] font-semibold">
                Healthcare Spotlight
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#123C32] leading-tight">
                Health, Hope and <span className="italic-accent text-[#23856D]">Healing</span> for Everyone.
              </h2>
              <p className="text-base text-[#66756F] leading-relaxed">
                Accessible preventive care protects families from avoidable
                health crises. We partner with healthcare volunteers and local
                networks to bring wellness closer to home.
              </p>
              <ul className="space-y-2.5 text-sm text-[#172521]">
                {[
                  "Preventive healthcare awareness & early screening",
                  "Community medical camps & vision checks",
                  "Nutrition, hygiene & sanitation education",
                  "Compassionate support for vulnerable individuals",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <span className="h-2 w-2 rounded-full bg-[#E9B949] mt-1.5 shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <Link
                  href="/initiatives/healthcare"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#123C32] text-[#FAF8F1] hover:bg-[#23856D] text-sm font-semibold transition-colors"
                >
                  <span>Explore Healthcare Initiative</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 12: Women Empowerment Spotlight */}
      <section className="py-20 lg:py-28 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-6 space-y-6"
            >
              <span className="text-xs uppercase tracking-[0.2em] text-[#23856D] font-semibold">
                Women Empowerment Spotlight
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#123C32] leading-tight">
                When Women Rise, <span className="italic-accent text-[#23856D]">Communities Rise.</span>
              </h2>
              <p className="text-base text-[#66756F] leading-relaxed">
                Economic independence and confidence transform entire households.
                Through vocational training, financial literacy, and leadership
                workshops, we nurture self-reliant futures.
              </p>
              <div className="flex flex-wrap gap-2.5">
                {[
                  "Skill Development",
                  "Financial Literacy",
                  "Entrepreneurship",
                  "Educational Access",
                  "Leadership & Awareness",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-1.5 rounded-full bg-[#FAF8F1] border border-[#123C32]/15 text-xs font-semibold text-[#123C32]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="pt-2">
                <Link
                  href="/initiatives/women-empowerment"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#E9B949] text-[#172521] hover:bg-[#d8a738] text-sm font-semibold transition-colors"
                >
                  <span>Discover Women Empowerment</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-6 relative h-80 sm:h-[440px] rounded-3xl overflow-hidden shadow-xl"
            >
              <Image
                src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=1200&q=80"
                alt="Women participating in skill development and entrepreneurship"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 13: Environmental Responsibility */}
      <section className="relative py-20 lg:py-28 bg-[#123C32] text-[#FAF8F1] overflow-hidden">
        {/* Subtle floating leaf decorative accents */}
        <div
          aria-hidden="true"
          className="absolute top-10 right-12 text-[#23856D]/30 animate-float-slow pointer-events-none"
        >
          <Leaf className="h-24 w-24" />
        </div>
        <div
          aria-hidden="true"
          className="absolute bottom-12 left-10 text-[#E9B949]/15 animate-float-slow pointer-events-none"
        >
          <Leaf className="h-16 w-16 rotate-45" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 relative h-80 sm:h-[420px] rounded-3xl overflow-hidden border border-white/15">
              <Image
                src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80"
                alt="Community volunteers planting trees for environmental conservation"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs uppercase tracking-[0.2em] text-[#E9B949] font-semibold">
                Environmental Responsibility
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight">
                Protecting the Planet We Call <span className="italic-accent text-[#E9B949]">Home.</span>
              </h2>
              <p className="text-base text-[#FAF8F1]/80 leading-relaxed">
                Sustainable communities depend on thriving ecosystems. We bring
                residents, schools, and volunteers together to care for trees,
                water, and clean neighborhoods.
              </p>
              <div className="grid grid-cols-2 gap-3 text-sm">
                {[
                  "Native Tree Plantation",
                  "Community Cleanliness Drives",
                  "Waste Management Awareness",
                  "Water Conservation",
                  "Sustainable Living Habits",
                  "Youth Eco-Education",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-[#FAF8F1]/90"
                  >
                    <Leaf className="h-4 w-4 text-[#E9B949] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div className="pt-2">
                <Link
                  href="/initiatives/environment"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#E9B949] text-[#172521] hover:bg-[#d8a738] text-sm font-semibold transition-colors"
                >
                  <span>Explore Green Initiatives</span>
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
