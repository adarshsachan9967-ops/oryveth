import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { getInitiatives, getCampaigns, getBlogPosts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Sitemap",
  description: "Complete directory of pages on the ORYVETH Charitable Trust website.",
};

export default async function SitemapHtmlPage() {
  const [initiatives, campaigns, posts] = await Promise.all([
    getInitiatives(),
    getCampaigns(),
    getBlogPosts(),
  ]);

  const groups = [
    {
      title: "About & Governance",
      links: [
        { label: "Home", href: "/" },
        { label: "About Us", href: "/about-us" },
        { label: "Our Story", href: "/our-story" },
        { label: "Vision & Mission", href: "/vision-mission" },
        { label: "Founder’s Message", href: "/founders-message" },
        { label: "Board of Trustees", href: "/board-of-trustees" },
        { label: "Our Values", href: "/our-values" },
        { label: "Our Impact", href: "/our-impact" },
        { label: "Transparency", href: "/transparency" },
        { label: "Annual Reports", href: "/annual-reports" },
      ],
    },
    {
      title: "Our Initiatives",
      links: [
        { label: "All Initiatives", href: "/initiatives" },
        ...initiatives.map((i) => ({
          label: i.title,
          href: `/initiatives/${i.slug}`,
        })),
      ],
    },
    {
      title: "Get Involved & Media",
      links: [
        { label: "Donate Now", href: "/donate" },
        { label: "Causes", href: "/causes" },
        ...campaigns.map((c) => ({
          label: c.title,
          href: `/causes/${c.slug}`,
        })),
        { label: "Become a Volunteer", href: "/volunteer" },
        { label: "Partner With Us", href: "/partner-with-us" },
        { label: "Corporate CSR", href: "/corporate-csr" },
        { label: "Stories of Hope", href: "/stories-of-hope" },
        { label: "Events", href: "/events" },
        { label: "Photo Gallery", href: "/gallery" },
        { label: "Video Gallery", href: "/video-gallery" },
        { label: "News & Updates", href: "/news" },
        { label: "Contact Us", href: "/contact-us" },
        { label: "FAQ", href: "/faq" },
      ],
    },
    {
      title: "Journal & Legal",
      links: [
        { label: "All Blog Articles", href: "/blog" },
        ...posts.map((p) => ({ label: p.title, href: `/blog/${p.slug}` })),
        { label: "Privacy Policy", href: "/privacy-policy" },
        { label: "Terms & Conditions", href: "/terms-and-conditions" },
        { label: "Donation Refund Policy", href: "/donation-refund-policy" },
        { label: "Cookie Policy", href: "/cookie-policy" },
        { label: "Disclaimer", href: "/disclaimer" },
        { label: "Accessibility Statement", href: "/accessibility" },
      ],
    },
  ];

  return (
    <div>
      <PageHero
        title="Website Sitemap"
        subtitle="Navigate every section, initiative, article, and governance resource on ORYVETH."
        eyebrow="Directory"
        breadcrumbs={[{ label: "Sitemap" }]}
      />
      <section className="py-16 lg:py-24 bg-[#FAF8F1]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {groups.map((g) => (
            <div
              key={g.title}
              className="bg-white rounded-2xl p-6 border border-[#123C32]/12 space-y-4"
            >
              <h2 className="font-serif text-xl font-semibold text-[#123C32]">
                {g.title}
              </h2>
              <ul className="space-y-2 text-sm text-[#66756F]">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="hover:text-[#123C32] hover:underline"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
