import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { VisionMissionValuesSection } from "@/components/home/VisionMissionValuesSection";
import { HowWeCreateChangeSection } from "@/components/home/HowWeCreateChangeSection";

export const metadata: Metadata = {
  title: "Vision & Mission",
  description:
    "Explore ORYVETH's vision, mission, and seven core values guiding social transformation.",
};

export default function VisionMissionPage() {
  return (
    <div>
      <PageHero
        title="Vision, Mission & Purpose"
        subtitle="Empowering Lives. Inspiring Hope. Transforming Communities."
        eyebrow="Guiding Compass"
        breadcrumbs={[
          { label: "About Us", href: "/about-us" },
          { label: "Vision & Mission" },
        ]}
      />
      <VisionMissionValuesSection />
      <HowWeCreateChangeSection />
    </div>
  );
}
