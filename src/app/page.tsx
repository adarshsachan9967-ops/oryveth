import React from "react";
import {
  getSiteSettings,
  getHeroBanners,
  getInitiatives,
  getCampaigns,
  getImpactStats,
  getImpactStories,
  getEvents,
  getGalleryImages,
  getBlogPosts,
  getTestimonials,
  getDownloadableDocuments,
  defaultVideos,
  defaultOperatingLocations,
} from "@/lib/data";
import { HeroCarousel } from "@/components/home/HeroCarousel";
import { MissionStrip } from "@/components/home/MissionStrip";
import { WelcomeSection } from "@/components/home/WelcomeSection";
import { ImpactStatsSection } from "@/components/home/ImpactStatsSection";
import { InitiativesSection } from "@/components/home/InitiativesSection";
import { VisionMissionValuesSection } from "@/components/home/VisionMissionValuesSection";
import { FeaturedCausesSection } from "@/components/home/FeaturedCausesSection";
import { VideoStorySection } from "@/components/home/VideoStorySection";
import { HowWeCreateChangeSection } from "@/components/home/HowWeCreateChangeSection";
import { Interactive3DImpactPrism } from "@/components/home/Interactive3DImpactPrism";
import { SpotlightsSection } from "@/components/home/SpotlightsSection";
import { StoriesAndFounderSection } from "@/components/home/StoriesAndFounderSection";
import { VolunteerAndEventsSection } from "@/components/home/VolunteerAndEventsSection";
import { GalleryAndReachSection } from "@/components/home/GalleryAndReachSection";
import { CsrTransparencyTestimonialsSection } from "@/components/home/CsrTransparencyTestimonialsSection";
import { BlogFaqCtaNewsletterContactSection } from "@/components/home/BlogFaqCtaNewsletterContactSection";

export default async function HomePage() {
  const [
    settings,
    banners,
    initiatives,
    campaigns,
    stats,
    stories,
    events,
    galleryImages,
    posts,
    testimonials,
    documents,
  ] = await Promise.all([
    getSiteSettings(),
    getHeroBanners(),
    getInitiatives(),
    getCampaigns(),
    getImpactStats(),
    getImpactStories(),
    getEvents(),
    getGalleryImages(),
    getBlogPosts(),
    getTestimonials(),
    getDownloadableDocuments(),
  ]);

  return (
    <div className="w-full">
      {/* Section 01: Cinematic Hero Carousel */}
      <HeroCarousel banners={banners} />

      {/* Section 02: Animated Mission Statement Strip */}
      <MissionStrip />

      {/* Section 03: Welcome to ORYVETH */}
      <WelcomeSection />

      {/* Section 04: Impact Statistics */}
      <ImpactStatsSection stats={stats} />

      {/* Section 05: Our Core Initiatives */}
      <InitiativesSection initiatives={initiatives} />

      {/* Section 06: Vision, Mission & Values */}
      <VisionMissionValuesSection />

      {/* Section 07: Featured Causes */}
      <FeaturedCausesSection campaigns={campaigns} />

      {/* Section 08: Cinematic Video Story */}
      <VideoStorySection video={defaultVideos[0]} />

      {/* Section 09: How We Create Change */}
      <HowWeCreateChangeSection />

      {/* 3D Interactive Ecosystem of Change */}
      <Interactive3DImpactPrism />

      {/* Sections 10, 11, 12, 13: Education, Healthcare, Women Empowerment & Environment Spotlights */}
      <SpotlightsSection />

      {/* Sections 14 & 15: Stories of Hope & Founder's Message */}
      <StoriesAndFounderSection stories={stories} settings={settings} />

      {/* Sections 16 & 17: Become a Volunteer & Upcoming Events */}
      <VolunteerAndEventsSection events={events} />

      {/* Sections 18 & 19: Interactive Photo Gallery & Our Reach */}
      <GalleryAndReachSection
        images={galleryImages}
        locations={defaultOperatingLocations}
      />

      {/* Sections 20, 21 & 22: Corporate CSR, Transparency & Testimonials */}
      <CsrTransparencyTestimonialsSection
        documents={documents}
        testimonials={testimonials}
      />

      {/* Sections 23, 24, 25, 26 & 27: Blog/News, FAQ, Donation CTA, Newsletter & Contact Preview */}
      <BlogFaqCtaNewsletterContactSection posts={posts} settings={settings} />
    </div>
  );
}
