import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { FeaturedCausesSection } from "@/components/home/FeaturedCausesSection";
import { getCampaigns } from "@/lib/data";

export const metadata: Metadata = {
  title: "Support a Cause",
  description:
    "Explore ORYVETH's community campaigns and initiatives across education, healthcare, food relief, women empowerment, and environment.",
};

export default async function CausesPage() {
  const campaigns = await getCampaigns();

  return (
    <div>
      <PageHero
        title="Support a Cause"
        subtitle="Explore our campaign blueprints and active community programs configurable from the ORYVETH Admin Panel."
        eyebrow="Campaigns"
        breadcrumbs={[{ label: "Causes" }]}
      />
      <FeaturedCausesSection campaigns={campaigns} />
    </div>
  );
}
