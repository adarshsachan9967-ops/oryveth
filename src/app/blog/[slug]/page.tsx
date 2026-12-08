import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Clock, ArrowLeft, Calendar, User } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { getBlogPosts } from "@/lib/data";

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const posts = await getBlogPosts();
  const post = posts.find((p) => p.slug === slug);
  if (!post) return { title: "Article" };

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      images: [post.cover_image_url],
    },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const posts = await getBlogPosts();
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = posts.filter((p) => p.slug !== slug).slice(0, 3);
  const blocks = post.content.split("\n\n");

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: post.cover_image_url,
    datePublished: post.published_at,
    author: {
      "@type": "Organization",
      name: post.author_name,
    },
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <PageHero
        title={post.title}
        subtitle={post.excerpt}
        eyebrow={post.category}
        breadcrumbs={[{ label: "Blog", href: "/blog" }, { label: post.title }]}
        imageUrl={post.cover_image_url}
      />

      <section className="py-16 lg:py-24 bg-[#FAF8F1]">
        <div className="max-w-4xl mx-auto px-6 space-y-8">
          <div className="flex flex-wrap items-center gap-6 text-xs text-[#66756F] pb-4 border-b border-[#123C32]/12">
            <span className="inline-flex items-center gap-1.5">
              <User className="h-4 w-4 text-[#23856D]" />
              {post.author_name}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-[#23856D]" />
              {new Date(post.published_at).toLocaleDateString("en-IN", {
                dateStyle: "long",
              })}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-[#23856D]" />
              {post.reading_time_minutes} min read
            </span>
          </div>

          <div className="relative h-72 sm:h-96 rounded-3xl overflow-hidden shadow-md">
            <Image
              src={post.cover_image_url}
              alt={post.cover_image_alt}
              fill
              sizes="(max-width: 1024px) 100vw, 800px"
              className="object-cover"
            />
          </div>

          <article className="bg-white rounded-3xl p-8 sm:p-12 border border-[#123C32]/12 space-y-5">
            {blocks.map((block, idx) => {
              if (block.startsWith("### ")) {
                return (
                  <h2
                    key={idx}
                    className="font-serif text-2xl font-semibold text-[#123C32] pt-3"
                  >
                    {block.replace("### ", "")}
                  </h2>
                );
              }
              return (
                <p
                  key={idx}
                  className="text-base text-[#172521]/90 leading-relaxed"
                >
                  {block}
                </p>
              );
            })}
          </article>

          <div className="flex items-center justify-between pt-2">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#123C32] hover:text-[#23856D]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to All Articles</span>
            </Link>
            <Link
              href="/volunteer"
              className="px-5 py-2.5 rounded-full bg-[#123C32] text-[#FAF8F1] text-xs font-semibold"
            >
              Get Involved
            </Link>
          </div>

          {/* Related Articles */}
          <div className="pt-10 border-t border-[#123C32]/12 space-y-5">
            <h3 className="font-serif text-2xl font-semibold text-[#123C32]">
              Continue Reading
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {related.map((r) => (
                <Link
                  key={r.id}
                  href={`/blog/${r.slug}`}
                  className="p-5 rounded-2xl bg-white border border-[#123C32]/12 hover:border-[#23856D] transition-colors space-y-2"
                >
                  <span className="text-[11px] uppercase tracking-wider text-[#23856D] font-semibold">
                    {r.category}
                  </span>
                  <h4 className="font-serif text-base font-semibold text-[#123C32]">
                    {r.title}
                  </h4>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
