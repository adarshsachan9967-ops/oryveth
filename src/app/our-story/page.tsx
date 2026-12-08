import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { WelcomeSection } from "@/components/home/WelcomeSection";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Discover the story and founding purpose behind ORYVETH Charitable Trust.",
};

export default function OurStoryPage() {
  return (
    <div>
      <PageHero
        title="Our Story"
        subtitle="How a shared conviction in dignity, empathy, and community participation shaped ORYVETH."
        eyebrow="About Us"
        breadcrumbs={[
          { label: "About Us", href: "/about-us" },
          { label: "Our Story" },
        ]}
      />

      <WelcomeSection />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6 space-y-6 text-base text-[#66756F] leading-relaxed">
          <h2 className="font-serif text-3xl font-semibold text-[#123C32]">
            Rooted in Listening, Built for Continuity
          </h2>
          <p>
            ORYVETH began with a simple observation: across communities, many
            families possess extraordinary resilience yet face everyday barriers
            to quality education, preventive healthcare, livelihood skills, and
            environmental well-being.
          </p>
          <p>
            Rather than duplicating fragmented efforts, ORYVETH was established
            to unite volunteers, educators, medical professionals, and
            supporters around seven interconnected pillars of social welfare—each
            designed to respect local voices and build lasting self-reliance.
          </p>
          <div className="pt-4 flex flex-wrap gap-4">
            <Link
              href="/initiatives"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#123C32] text-[#FAF8F1] text-sm font-semibold"
            >
              <span>Explore Our Initiatives</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/volunteer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#123C32]/25 text-[#123C32] text-sm font-semibold"
            >
              <span>Join as a Volunteer</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
