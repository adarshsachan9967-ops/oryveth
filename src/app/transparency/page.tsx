import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CsrTransparencyTestimonialsSection } from "@/components/home/CsrTransparencyTestimonialsSection";
import { getDownloadableDocuments } from "@/lib/data";

export const metadata: Metadata = {
  title: "Transparency & Governance",
  description:
    "Access ORYVETH's governance policies, registration records, financial statements, and utilization reports.",
};

export default async function TransparencyPage() {
  const docs = await getDownloadableDocuments();

  return (
    <div>
      <PageHero
        title="Transparency & Accountability"
        subtitle="Trust is earned through open records, ethical governance, and honest communication."
        eyebrow="Governance"
        breadcrumbs={[{ label: "Transparency" }]}
      />
      <CsrTransparencyTestimonialsSection documents={docs} testimonials={[]} />
    </div>
  );
}
