import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Info, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { getImpactStories } from "@/lib/data";

export const metadata: Metadata = {
  title: "Stories of Hope",
  description:
    "Read inspiring stories of community resilience and positive social transformation.",
};

export default async function StoriesOfHopePage() {
  const stories = await getImpactStories();

  return (
    <div>
      <PageHero
        title="Stories of Hope"
        subtitle="Personal journeys of learning, wellness, and community strength."
        eyebrow="Human Stories"
        breadcrumbs={[{ label: "Stories of Hope" }]}
      />

      <section className="py-16 lg:py-24 bg-[#FAF8F1]">
        <div className="max-w-7xl mx-auto px-6 space-y-10">
          <div className="p-4 rounded-2xl bg-white border border-[#123C32]/15 flex items-start gap-3 text-xs text-[#66756F]">
            <Info className="h-4 w-4 text-[#23856D] shrink-0 mt-0.5" />
            <span>
              Stories currently displayed below are clearly labeled sample
              stories for development preview. Genuine beneficiary stories are
              published only after verified consent through the Admin Panel.
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {stories.map((story) => (
              <article
                key={story.id}
                className="rounded-2xl overflow-hidden bg-white border border-[#123C32]/12 flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-56">
                    <Image
                      src={story.image_url}
                      alt={story.image_alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 space-y-3">
                    <span className="text-[11px] uppercase tracking-widest text-[#23856D] font-semibold">
                      {story.category}
                    </span>
                    <h2 className="font-serif text-2xl font-semibold text-[#123C32]">
                      {story.title}
                    </h2>
                    <p className="text-sm text-[#66756F] leading-relaxed whitespace-pre-line">
                      {story.full_story}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-3 border-t border-[#123C32]/10 flex items-center justify-between text-xs text-[#66756F]">
                  <span>{story.beneficiary_label}</span>
                  <Link
                    href="/donate"
                    className="inline-flex items-center gap-1 font-semibold text-[#123C32] hover:text-[#23856D]"
                  >
                    <span>Support</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
