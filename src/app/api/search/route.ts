import { NextResponse } from "next/server";
import { getInitiatives, getCampaigns, getBlogPosts } from "@/lib/data";

const staticPages = [
  { title: "About Us", description: "Mission, values, and purpose of ORYVETH", href: "/about-us", type: "Page" as const },
  { title: "Our Story", description: "How ORYVETH began and our commitment to communities", href: "/our-story", type: "Page" as const },
  { title: "Vision & Mission", description: "Guiding philosophy and seven core values", href: "/vision-mission", type: "Page" as const },
  { title: "Become a Volunteer", description: "Apply to volunteer your time and skills", href: "/volunteer", type: "Page" as const },
  { title: "Donate Now", description: "Support ORYVETH initiatives and causes", href: "/donate", type: "Page" as const },
  { title: "Corporate CSR", description: "Corporate social responsibility & partnerships", href: "/corporate-csr", type: "Page" as const },
  { title: "Transparency & Reports", description: "Governance, financial reports & policies", href: "/transparency", type: "Page" as const },
  { title: "Contact Us", description: "Send an inquiry to the ORYVETH team", href: "/contact-us", type: "Page" as const },
];

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = (searchParams.get("q") || "").trim().toLowerCase();

  const [initiatives, campaigns, posts] = await Promise.all([
    getInitiatives(),
    getCampaigns(),
    getBlogPosts(),
  ]);

  const all = [
    ...initiatives.map((i) => ({
      title: i.title,
      description: i.short_description,
      href: `/initiatives/${i.slug}`,
      type: "Initiative" as const,
    })),
    ...campaigns.map((c) => ({
      title: c.title,
      description: c.short_description,
      href: `/causes/${c.slug}`,
      type: "Cause" as const,
    })),
    ...posts.map((p) => ({
      title: p.title,
      description: p.excerpt,
      href: `/blog/${p.slug}`,
      type: "Article" as const,
    })),
    ...staticPages,
  ];

  const results = q
    ? all.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q)
      )
    : all.slice(0, 8);

  return NextResponse.json({ results: results.slice(0, 12) });
}
