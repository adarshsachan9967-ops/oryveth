import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { PartnershipForm } from "@/components/PartnershipForm";

export const metadata: Metadata = {
  title: "Partner With Us",
  description:
    "Collaborate with ORYVETH on community development, educational programs, healthcare camps, and environmental drives.",
};

export default function PartnerWithUsPage() {
  return (
    <div>
      <PageHero
        title="Partner With Us"
        subtitle="Building meaningful alliances with institutions, nonprofits, educators, and community leaders."
        eyebrow="Collaborate"
        breadcrumbs={[{ label: "Partner With Us" }]}
      />
      <section className="py-16 lg:py-24 bg-[#FAF8F1]">
        <div className="max-w-4xl mx-auto px-6">
          <PartnershipForm defaultType="Educational Institution Collaboration" />
        </div>
      </section>
    </div>
  );
}
