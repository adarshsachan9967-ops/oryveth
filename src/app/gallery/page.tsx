import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { GalleryAndReachSection } from "@/components/home/GalleryAndReachSection";
import { getGalleryImages, defaultOperatingLocations } from "@/lib/data";

export const metadata: Metadata = {
  title: "Photo Gallery",
  description:
    "Browse ORYVETH's interactive photo archive across education, healthcare, environment, women empowerment, and community welfare.",
};

export default async function GalleryPage() {
  const images = await getGalleryImages();

  return (
    <div>
      <PageHero
        title="Photo Gallery"
        subtitle="Visual storytelling across our seven core pillars of social transformation."
        eyebrow="Media Archive"
        breadcrumbs={[{ label: "Photo Gallery" }]}
      />
      <GalleryAndReachSection
        images={images}
        locations={defaultOperatingLocations}
      />
    </div>
  );
}
