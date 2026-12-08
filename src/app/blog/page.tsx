import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Clock, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { getBlogPosts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Blog & Perspectives",
  description:
    "Read original essays and community perspectives on education, preventive healthcare, volunteering, women empowerment, and environmental conservation.",
};

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <div>
      <PageHero
        title="Journal & Perspectives"
        subtitle="Original reflections on community welfare, preventive health, education, and compassionate action."
        eyebrow="ORYVETH Editorial"
        breadcrumbs={[{ label: "Blog" }]}
      />

      <section className="py-16 lg:py-24 bg-[#FAF8F1]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {posts.map((post) => (
            <article
              key={post.id}
              className="rounded-2xl overflow-hidden bg-white border border-[#123C32]/12 flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={post.cover_image_url}
                    alt={post.cover_image_alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-2.5 text-xs text-[#66756F]">
                    <span className="font-semibold uppercase tracking-wider text-[#23856D]">
                      {post.category}
                    </span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {post.reading_time_minutes} min read
                    </span>
                  </div>
                  <h2 className="font-serif text-2xl font-semibold text-[#123C32] leading-snug">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="hover:text-[#23856D] transition-colors"
                    >
                      {post.title}
                    </Link>
                  </h2>
                  <p className="text-sm text-[#66756F] leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </div>
              <div className="px-6 pb-6 pt-3 border-t border-[#123C32]/10 flex items-center justify-between text-xs">
                <span className="text-[#66756F]">
                  {new Date(post.published_at).toLocaleDateString("en-IN", {
                    dateStyle: "medium",
                  })}
                </span>
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#123C32] hover:text-[#23856D]"
                >
                  <span>Read Article</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
