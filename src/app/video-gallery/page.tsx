import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { VideoStorySection } from "@/components/home/VideoStorySection";
import { defaultVideos } from "@/lib/data";

export const metadata: Metadata = {
  title: "Video Gallery",
  description:
    "Watch humanitarian stories, initiative spotlights, and community messages from ORYVETH.",
};

export default function VideoGalleryPage() {
  return (
    <div>
      <PageHero
        title="Video Gallery"
        subtitle="Stories of compassion, resilience, and shared action."
        eyebrow="Media Archive"
        breadcrumbs={[{ label: "Video Gallery" }]}
      />
      <VideoStorySection video={defaultVideos[0]} />
    </div>
  );
}
