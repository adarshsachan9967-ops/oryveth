import type { MetadataRoute } from "next";
import { getInitiatives, getCampaigns, getBlogPosts } from "@/lib/data";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.oryveth.co.in";
  const now = new Date();

  const staticRoutes = [
    "",
    "/about-us",
    "/our-story",
    "/vision-mission",
    "/founders-message",
    "/board-of-trustees",
    "/our-values",
    "/initiatives",
    "/our-impact",
    "/stories-of-hope",
    "/causes",
    "/donate",
    "/volunteer",
    "/partner-with-us",
    "/corporate-csr",
    "/events",
    "/gallery",
    "/video-gallery",
    "/news",
    "/blog",
    "/annual-reports",
    "/transparency",
    "/contact-us",
    "/faq",
    "/privacy-policy",
    "/terms-and-conditions",
    "/donation-refund-policy",
    "/cookie-policy",
    "/disclaimer",
    "/accessibility",
    "/sitemap",
  ];

  const [initiatives, campaigns, posts] = await Promise.all([
    getInitiatives(),
    getCampaigns(),
    getBlogPosts(),
  ]);

  return [
    ...staticRoutes.map((route) => ({
      url: `${baseUrl}${route}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1.0 : 0.8,
    })),
    ...initiatives.map((i) => ({
      url: `${baseUrl}/initiatives/${i.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...campaigns.map((c) => ({
      url: `${baseUrl}/causes/${c.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...posts.map((p) => ({
      url: `${baseUrl}/blog/${p.slug}`,
      lastModified: new Date(p.published_at),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
