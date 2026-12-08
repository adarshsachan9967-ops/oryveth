import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Heart, ArrowLeft, Info } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { getCampaigns } from "@/lib/data";

export async function generateStaticParams() {
  const campaigns = await getCampaigns();
  return campaigns.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const campaigns = await getCampaigns();
  const c = campaigns.find((item) => item.slug === slug);
  return {
    title: c ? c.title : "Cause Details",
    description: c?.short_description,
  };
}

export default async function CauseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const campaigns = await getCampaigns();
  const cause = campaigns.find((c) => c.slug === slug);
  if (!cause) notFound();

  return (
    <div>
      <PageHero
        title={cause.title}
        subtitle={cause.short_description}
        eyebrow="Featured Cause"
        breadcrumbs={[
          { label: "Causes", href: "/causes" },
          { label: cause.title },
        ]}
        imageUrl={cause.image_url}
      />

      <section className="py-16 lg:py-24 bg-[#FAF8F1]">
        <div className="max-w-5xl mx-auto px-6 space-y-8">
          {cause.is_demo && (
            <div className="p-4 rounded-2xl bg-[#E9B949]/20 border border-[#E9B949] text-sm text-[#172521] flex items-start gap-3">
              <Info className="h-5 w-5 text-[#123C32] shrink-0 mt-0.5" />
              <span>
                <strong>Sample Campaign Blueprint:</strong> Fundraising targets
                and live amounts are configurable in the Admin Panel. No
                fictitious donation totals are displayed.
              </span>
            </div>
          )}

          <div className="bg-white rounded-3xl overflow-hidden border border-[#123C32]/12 shadow-sm">
            <div className="relative h-80 sm:h-96">
              <Image
                src={cause.image_url}
                alt={cause.image_alt}
                fill
                sizes="100vw"
                className="object-cover"
              />
            </div>
            <div className="p-8 sm:p-12 space-y-6">
              <h2 className="font-serif text-3xl font-semibold text-[#123C32]">
                Campaign Overview
              </h2>
              <p className="text-base text-[#66756F] leading-relaxed">
                {cause.full_description}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-4">
                <Link
                  href={`/donate?cause=${cause.slug}`}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#E9B949] text-[#172521] font-semibold text-sm"
                >
                  <Heart className="h-4 w-4 fill-[#123C32] text-[#123C32]" />
                  <span>Support This Cause</span>
                </Link>
                <Link
                  href="/causes"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#123C32]/25 text-[#123C32] text-sm font-medium"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back to All Causes</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
