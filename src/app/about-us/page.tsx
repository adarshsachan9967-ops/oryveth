import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { VisionMissionValuesSection } from "@/components/home/VisionMissionValuesSection";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about ORYVETH, our charitable mission, core values, governance philosophy, and commitment to community transformation.",
};

export default function AboutUsPage() {
  return (
    <div>
      <PageHero
        title="Compassion Guided by Purpose and Accountability."
        subtitle="ORYVETH is a charitable trust committed to creating dignified opportunities across education, healthcare, women empowerment, and environmental sustainability."
        eyebrow="About ORYVETH"
        breadcrumbs={[{ label: "About Us" }]}
      />

      <section className="py-16 lg:py-24 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs uppercase tracking-[0.2em] text-[#23856D] font-semibold">
              Who We Are
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#123C32]">
              Together, We Create a Better Tomorrow.
            </h2>
            <p className="text-base text-[#66756F] leading-relaxed">
              ORYVETH was envisioned as a bridge between compassionate citizens,
              dedicated volunteers, and communities seeking meaningful,
              sustainable support. Rather than offering short-term fixes, we
              focus on long-term human dignity—listening first, partnering
              respectfully, and reporting transparently.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
              {[
                { label: "Our Story", href: "/our-story" },
                { label: "Vision & Mission", href: "/vision-mission" },
                { label: "Founder’s Message", href: "/founders-message" },
                { label: "Board of Trustees", href: "/board-of-trustees" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="p-4 rounded-xl bg-[#FAF8F1] border border-[#123C32]/12 hover:border-[#23856D] flex items-center justify-between text-sm font-semibold text-[#123C32] transition-colors"
                >
                  <span>{item.label}</span>
                  <ArrowRight className="h-4 w-4 text-[#23856D]" />
                </Link>
              ))}
            </div>
          </div>
          <div className="lg:col-span-6 relative h-80 sm:h-[420px] rounded-3xl overflow-hidden shadow-xl">
            <Image
              src="https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&w=1200&q=80"
              alt="Community collaboration and shared purpose"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <VisionMissionValuesSection />
    </div>
  );
}
