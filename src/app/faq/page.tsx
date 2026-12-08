import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { faqItems } from "@/lib/faq-data";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about ORYVETH Charitable Trust, volunteering, donations, governance, and partnerships.",
};

export default function FaqPage() {
  return (
    <div>
      <PageHero
        title="Frequently Asked Questions"
        subtitle="Clear, honest answers about our mission, volunteering, reporting, and support channels."
        eyebrow="Help & Clarity"
        breadcrumbs={[{ label: "FAQ" }]}
      />
      <section className="py-16 lg:py-24 bg-[#FAF8F1]">
        <div className="max-w-4xl mx-auto px-6 space-y-4">
          {faqItems.map((item) => (
            <div
              key={item.q}
              className="bg-white rounded-2xl p-6 border border-[#123C32]/12 space-y-2"
            >
              <h2 className="font-serif text-xl font-semibold text-[#123C32]">
                {item.q}
              </h2>
              <p className="text-sm text-[#66756F] leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
