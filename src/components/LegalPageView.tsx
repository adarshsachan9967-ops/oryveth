import React from "react";
import Link from "next/link";
import { AlertTriangle, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import type { LegalPageData } from "@/types";

export function LegalPageView({ page }: { page: LegalPageData }) {
  const sections = page.content.split("\n\n");

  return (
    <div>
      <PageHero
        title={page.title}
        subtitle="Governance, transparency, and legal commitments of ORYVETH."
        eyebrow="Legal & Compliance"
        breadcrumbs={[{ label: page.title }]}
      />

      <section className="py-16 lg:py-24 bg-[#FAF8F1]">
        <div className="max-w-4xl mx-auto px-6 space-y-8">
          {page.is_draft_notice_visible && (
            <div className="p-5 rounded-2xl bg-[#E9B949]/20 border border-[#E9B949] text-[#172521] flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-[#123C32] shrink-0 mt-0.5" />
              <div className="text-sm leading-relaxed">
                <strong>Draft Notice for Legal Review:</strong> This{" "}
                {page.title} is a structured template prepared for review and
                customization by qualified legal counsel before production
                publication. All legal text is editable from the Admin Panel.
              </div>
            </div>
          )}

          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#123C32]/12 space-y-6">
            {sections.map((block, idx) => {
              if (block.startsWith("## ")) {
                const [heading, ...rest] = block.split("\n");
                return (
                  <div key={idx} className="space-y-2.5 pt-2">
                    <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#123C32]">
                      {heading.replace("## ", "")}
                    </h2>
                    {rest.length > 0 && (
                      <div className="text-sm sm:text-base text-[#66756F] leading-relaxed whitespace-pre-line">
                        {rest.join("\n")}
                      </div>
                    )}
                  </div>
                );
              }
              return (
                <p
                  key={idx}
                  className="text-sm sm:text-base text-[#66756F] leading-relaxed whitespace-pre-line"
                >
                  {block}
                </p>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-4">
            <Link
              href="/contact-us"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#123C32] hover:text-[#23856D]"
            >
              <span>Questions? Contact Our Team</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/transparency"
              className="text-sm font-medium text-[#66756F] hover:text-[#123C32]"
            >
              Transparency Center
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
