"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, ArrowRight, Info } from "lucide-react";
import type { Campaign } from "@/types";

export function FeaturedCausesSection({
  campaigns,
}: {
  campaigns: Campaign[];
}) {
  return (
    <section className="py-20 lg:py-28 bg-[#FFFFFF]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.2em] text-[#23856D] font-semibold">
              Featured Causes
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#123C32] mt-2 leading-tight">
              Be the Reason Someone <span className="italic-accent text-[#23856D]">Believes in Tomorrow.</span>
            </h2>
          </div>
          <Link
            href="/causes"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#123C32] hover:text-[#23856D] border-b border-[#123C32]/30 pb-1 self-start md:self-auto"
          >
            <span>View All Causes</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {campaigns.slice(0, 6).map((cause, idx) => {
            const hasTarget = cause.target_amount > 0 && !cause.is_demo;
            const pct = hasTarget
              ? Math.min(
                  100,
                  Math.round((cause.raised_amount / cause.target_amount) * 100)
                )
              : 0;

            return (
              <motion.div
                key={cause.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: (idx % 3) * 0.08 }}
                className="rounded-2xl overflow-hidden bg-[#FAF8F1] border border-[#123C32]/12 flex flex-col justify-between group"
              >
                <div>
                  <div className="relative h-56 overflow-hidden">
                    <Image
                      src={cause.image_url}
                      alt={cause.image_alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    {cause.is_demo && (
                      <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#172521]/85 text-[#E9B949] text-[10px] font-semibold uppercase tracking-wider backdrop-blur-sm">
                        <Info className="h-3 w-3" />
                        Sample Campaign Blueprint
                      </span>
                    )}
                  </div>

                  <div className="p-6 space-y-3">
                    <h3 className="font-serif text-xl font-semibold text-[#123C32]">
                      {cause.title}
                    </h3>
                    <p className="text-sm text-[#66756F] leading-relaxed">
                      {cause.short_description}
                    </p>

                    {/* Progress Bar */}
                    <div className="pt-3 space-y-2">
                      <div className="h-2 w-full rounded-full bg-[#123C32]/10 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${pct}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.9, ease: "easeOut" }}
                          className="h-full rounded-full bg-[#23856D]"
                        />
                      </div>
                      {hasTarget ? (
                        <div className="flex items-center justify-between text-xs font-medium text-[#172521]">
                          <span>
                            Raised: ₹{cause.raised_amount.toLocaleString("en-IN")}
                          </span>
                          <span className="text-[#66756F]">
                            Goal: ₹{cause.target_amount.toLocaleString("en-IN")}
                          </span>
                        </div>
                      ) : (
                        <div className="text-xs text-[#66756F] italic">
                          Goal & live fundraising figures configurable via Admin Panel
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 flex items-center gap-3">
                  <Link
                    href={`/donate?cause=${cause.slug}`}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full bg-[#123C32] text-[#FAF8F1] hover:bg-[#23856D] text-xs font-semibold transition-colors"
                  >
                    <Heart className="h-3.5 w-3.5 text-[#E9B949]" />
                    <span>Support This Cause</span>
                  </Link>
                  <Link
                    href={`/causes/${cause.slug}`}
                    className="py-2.5 px-4 rounded-full border border-[#123C32]/25 text-[#123C32] hover:bg-[#123C32]/5 text-xs font-semibold transition-colors"
                  >
                    View Details
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
