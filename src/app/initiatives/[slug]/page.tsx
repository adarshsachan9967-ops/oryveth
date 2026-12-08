import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight, Heart, Users } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { getInitiatives, getCampaigns } from "@/lib/data";

export async function generateStaticParams() {
  const initiatives = await getInitiatives();
  return initiatives.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const initiatives = await getInitiatives();
  const item = initiatives.find((i) => i.slug === slug);
  if (!item) return { title: "Initiative" };

  return {
    title: item.title,
    description: item.short_description,
  };
}

export default async function InitiativeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [initiatives, campaigns] = await Promise.all([
    getInitiatives(),
    getCampaigns(),
  ]);
  const initiative = initiatives.find((i) => i.slug === slug);
  if (!initiative) notFound();

  const relatedCampaigns = campaigns.filter(
    (c) => c.initiative_slug === initiative.slug
  );
  const otherInitiatives = initiatives.filter((i) => i.slug !== slug).slice(0, 3);

  return (
    <div>
      <PageHero
        title={initiative.title}
        subtitle={initiative.short_description}
        eyebrow="Core Initiative"
        breadcrumbs={[
          { label: "Our Initiatives", href: "/initiatives" },
          { label: initiative.title },
        ]}
        imageUrl={initiative.hero_image_url}
      />

      <section className="py-16 lg:py-24 bg-[#FAF8F1]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="relative h-72 sm:h-96 rounded-3xl overflow-hidden shadow-lg">
              <Image
                src={initiative.hero_image_url}
                alt={initiative.hero_image_alt}
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover"
              />
            </div>
            <h2 className="font-serif text-3xl font-semibold text-[#123C32]">
              About This Initiative
            </h2>
            <p className="text-base text-[#66756F] leading-relaxed">
              {initiative.full_description}
            </p>

            <div className="bg-white rounded-2xl p-7 border border-[#123C32]/12 space-y-4">
              <h3 className="font-serif text-xl font-semibold text-[#123C32]">
                Key Focus Areas
              </h3>
              <ul className="space-y-3">
                {initiative.key_focus_areas.map((area) => (
                  <li
                    key={area}
                    className="flex items-start gap-3 text-sm text-[#172521]"
                  >
                    <CheckCircle2 className="h-5 w-5 text-[#23856D] shrink-0 mt-0.5" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sidebar CTA & Related */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-[#123C32] text-[#FAF8F1] rounded-3xl p-8 space-y-5">
              <h3 className="font-serif text-2xl font-semibold">
                Support {initiative.title}
              </h3>
              <p className="text-sm text-[#FAF8F1]/80 leading-relaxed">
                Every contribution of time, expertise, or resources helps expand
                this initiative thoughtfully and transparently.
              </p>
              <div className="space-y-3 pt-2">
                <Link
                  href={`/donate?cause=${relatedCampaigns[0]?.slug || ""}`}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[#E9B949] text-[#172521] font-semibold text-sm"
                >
                  <Heart className="h-4 w-4 fill-[#123C32] text-[#123C32]" />
                  <span>Support This Initiative</span>
                </Link>
                <Link
                  href="/volunteer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full border border-white/30 text-[#FAF8F1] font-medium text-sm hover:bg-white/10"
                >
                  <Users className="h-4 w-4" />
                  <span>Volunteer for This Cause</span>
                </Link>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-7 border border-[#123C32]/12 space-y-4">
              <h3 className="font-serif text-xl font-semibold text-[#123C32]">
                Explore Other Initiatives
              </h3>
              <div className="space-y-3">
                {otherInitiatives.map((other) => (
                  <Link
                    key={other.id}
                    href={`/initiatives/${other.slug}`}
                    className="flex items-center justify-between p-3.5 rounded-xl bg-[#FAF8F1] hover:bg-[#123C32] hover:text-white transition-colors group"
                  >
                    <span className="text-sm font-semibold">{other.title}</span>
                    <ArrowRight className="h-4 w-4 text-[#23856D] group-hover:text-[#E9B949]" />
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
