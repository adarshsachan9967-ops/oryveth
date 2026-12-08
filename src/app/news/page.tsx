import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { getBlogPosts } from "@/lib/data";

export const metadata: Metadata = {
  title: "News & Updates",
  description:
    "Latest announcements, community updates, and editorial stories from ORYVETH Charitable Trust.",
};

export default async function NewsPage() {
  const posts = await getBlogPosts();

  return (
    <div>
      <PageHero
        title="News & Updates"
        subtitle="Stay informed on ORYVETH's community initiatives, announcements, and published articles."
        eyebrow="Media"
        breadcrumbs={[{ label: "News & Updates" }]}
      />
      <section className="py-16 lg:py-24 bg-[#FAF8F1]">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-7">
          {posts.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-2xl overflow-hidden border border-[#123C32]/12 flex flex-col justify-between"
            >
              <div>
                <div className="relative h-52">
                  <Image
                    src={post.cover_image_url}
                    alt={post.cover_image_alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6 space-y-2">
                  <span className="text-xs uppercase tracking-wider text-[#23856D] font-semibold">
                    {post.post_type === "news" ? "Trust Update" : post.category}
                  </span>
                  <h2 className="font-serif text-xl font-semibold text-[#123C32]">
                    {post.title}
                  </h2>
                  <p className="text-sm text-[#66756F]">{post.excerpt}</p>
                </div>
              </div>
              <div className="px-6 pb-6">
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#123C32]"
                >
                  <span>Read Full Story</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
