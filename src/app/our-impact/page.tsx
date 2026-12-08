import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ImpactStatsSection } from "@/components/home/ImpactStatsSection";
import { HowWeCreateChangeSection } from "@/components/home/HowWeCreateChangeSection";
import { getImpactStats } from "@/lib/data";

export const metadata: Metadata = {
  title: "Our Impact",
  description:
    "Explore ORYVETH's verified social impact metrics and transparent community reporting.",
};

export default async function OurImpactPage() {
  const stats = await getImpactStats();

  return (
    <div>
      <PageHero
        title="Measuring What Matters Most"
        subtitle="ORYVETH reports only verified community metrics. Every milestone is backed by transparent records."
        eyebrow="Our Impact"
        breadcrumbs={[{ label: "Our Impact" }]}
      />
      <ImpactStatsSection stats={stats} />
      <HowWeCreateChangeSection />
    </div>
  );
}
