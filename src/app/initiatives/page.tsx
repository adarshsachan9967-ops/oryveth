import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { InitiativesSection } from "@/components/home/InitiativesSection";
import { HowWeCreateChangeSection } from "@/components/home/HowWeCreateChangeSection";
import { getInitiatives } from "@/lib/data";

export const metadata: Metadata = {
  title: "Our Initiatives",
  description:
    "Explore ORYVETH's seven core initiatives across education, healthcare, women empowerment, food relief, environment, rural development, and elderly care.",
};

export default async function InitiativesPage() {
  const initiatives = await getInitiatives();

  return (
    <div>
      <PageHero
        title="Our Core Initiatives"
        subtitle="Seven interconnected pillars of social welfare designed for dignity, community participation, and lasting impact."
        eyebrow="Areas of Action"
        breadcrumbs={[{ label: "Our Initiatives" }]}
      />
      <InitiativesSection initiatives={initiatives} />
      <HowWeCreateChangeSection />
    </div>
  );
}
