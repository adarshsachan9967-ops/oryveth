"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Building2,
  FileCheck2,
  Download,
  Lock,
  ArrowRight,
  Quote,
} from "lucide-react";
import type { DownloadableDocument, Testimonial } from "@/types";

export function CsrTransparencyTestimonialsSection({
  documents,
  testimonials,
}: {
  documents: DownloadableDocument[];
  testimonials: Testimonial[];
}) {
  return (
    <>
      {/* Section 20: Corporate CSR & Partnerships */}
      <section className="py-20 lg:py-28 bg-[#FAF8F1] bg-grain">
        <div className="max-w-7xl mx-auto px-6">
          <div className="rounded-3xl bg-[#123C32] text-[#FAF8F1] p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#E9B949] font-semibold">
                <Building2 className="h-4 w-4" />
                <span>Corporate CSR & Partnerships</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight">
                Stronger Together. <span className="italic-accent text-[#E9B949]">Greater Impact.</span>
              </h2>
              <p className="text-base text-[#FAF8F1]/80 leading-relaxed">
                We welcome values-aligned businesses, educational institutions,
                and community organizations to collaborate with ORYVETH through
                structured social impact programs and employee volunteering.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#FAF8F1]/90">
                {[
                  "Corporate Social Responsibility Projects",
                  "Employee Volunteering Programs",
                  "Community Development Initiatives",
                  "Educational & Digital Literacy Support",
                  "Preventive Healthcare Outreach",
                  "Environmental & Resource Partnerships",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E9B949]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-white/8 backdrop-blur-sm border border-white/15 rounded-2xl p-7 space-y-4">
              <h3 className="font-serif text-2xl font-semibold">
                Explore a Partnership
              </h3>
              <p className="text-xs text-[#FAF8F1]/75 leading-relaxed">
                Note: CSR eligibility and statutory compliance documentation
                are shared only after formal verification and publication in our
                Transparency section.
              </p>
              <div className="space-y-3 pt-2">
                <Link
                  href="/corporate-csr"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-[#E9B949] text-[#172521] hover:bg-[#d8a738] text-sm font-semibold transition-colors"
                >
                  <span>Become a CSR Partner</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/partner-with-us"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full border border-white/30 text-[#FAF8F1] hover:bg-white/10 text-sm font-medium transition-colors"
                >
                  <span>Submit Partnership Inquiry</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 21: Transparency & Accountability */}
      <section className="py-20 lg:py-28 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#23856D] font-semibold">
                Governance & Trust
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#123C32] mt-2">
                Transparency & <span className="italic-accent text-[#23856D]">Accountability</span>
              </h2>
            </div>
            <Link
              href="/transparency"
              className="text-sm font-semibold text-[#123C32] hover:text-[#23856D] border-b border-[#123C32]/30 pb-1 self-start md:self-auto"
            >
              View Governance Center
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {documents.map((doc) => (
              <motion.div
                key={doc.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="p-6 rounded-2xl bg-[#FAF8F1] border border-[#123C32]/12 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <FileCheck2 className="h-5 w-5 text-[#23856D]" />
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#66756F]">
                      {doc.fiscal_year}
                    </span>
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-[#123C32]">
                    {doc.title}
                  </h3>
                  <p className="text-xs text-[#66756F] leading-relaxed">
                    {doc.description}
                  </p>
                </div>

                {doc.is_published && doc.file_url ? (
                  <a
                    href={doc.file_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#123C32] hover:text-[#23856D]"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download Document {doc.file_size ? `(${doc.file_size})` : ""}</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#66756F] italic">
                    <Lock className="h-3.5 w-3.5" />
                    <span>Available once uploaded in Admin Panel</span>
                  </span>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 22: Testimonials (Hidden in production unless genuine verified testimonials exist) */}
      {testimonials.length > 0 && (
        <section className="py-20 lg:py-24 bg-[#FAF8F1]">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="text-xs uppercase tracking-[0.2em] text-[#23856D] font-semibold">
                Community Voices
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#123C32] mt-2">
                Words From Our Community
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((item) => (
                <div
                  key={item.id}
                  className="p-7 rounded-2xl bg-white border border-[#123C32]/12 space-y-4"
                >
                  <Quote className="h-6 w-6 text-[#E9B949]" />
                  <p className="text-sm text-[#172521] leading-relaxed italic">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <div className="pt-3 border-t border-[#123C32]/10">
                    <div className="font-serif text-base font-semibold text-[#123C32]">
                      {item.author_name}
                    </div>
                    <div className="text-xs text-[#66756F]">
                      {item.designation}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
