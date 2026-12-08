import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { VisionMissionValuesSection } from "@/components/home/VisionMissionValuesSection";

export const metadata: Metadata = {
  title: "Our Values",
  description:
    "Humanity, Integrity, Equality, Transparency, Compassion, Sustainability, and Accountability.",
};

export default function OurValuesPage() {
  return (
    <div>
      <PageHero
        title="Our Core Values"
        subtitle="Seven enduring principles that shape every program, partnership, and decision at ORYVETH."
        eyebrow="Principles"
        breadcrumbs={[
          { label: "About Us", href: "/about-us" },
          { label: "Our Values" },
        ]}
      />
      <VisionMissionValuesSection />
    </div>
  );
}
