import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroProps {
  title: string;
  subtitle: string;
  eyebrow?: string;
  breadcrumbs: BreadcrumbItem[];
  imageUrl?: string;
}

export function PageHero({
  title,
  subtitle,
  eyebrow,
  breadcrumbs,
  imageUrl = "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1800&q=80",
}: PageHeroProps) {
  return (
    <section className="relative pt-36 lg:pt-44 pb-16 lg:pb-20 bg-[#123C32] text-[#FAF8F1] overflow-hidden">
      <Image
        src={imageUrl}
        alt={title}
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-20"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#123C32] via-[#123C32]/80 to-[#172521]/85" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 space-y-5">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-[#FAF8F1]/70">
          <Link href="/" className="hover:text-[#E9B949] transition-colors">
            Home
          </Link>
          {breadcrumbs.map((b, i) => (
            <React.Fragment key={b.label + i}>
              <ChevronRight className="h-3.5 w-3.5 text-[#E9B949]/70" />
              {b.href ? (
                <Link
                  href={b.href}
                  className="hover:text-[#E9B949] transition-colors"
                >
                  {b.label}
                </Link>
              ) : (
                <span className="text-[#E9B949] font-medium">{b.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>

        {eyebrow && (
          <p className="text-xs uppercase tracking-[0.2em] text-[#E9B949] font-semibold">
            {eyebrow}
          </p>
        )}

        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight max-w-4xl">
          {title}
        </h1>

        <p className="text-base sm:text-lg text-[#FAF8F1]/80 max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
