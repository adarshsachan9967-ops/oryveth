import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Calendar, MapPin, ArrowLeft } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { getEvents } from "@/lib/data";

export const metadata: Metadata = {
  title: "Event Details",
};

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const events = await getEvents();
  const ev = events.find((e) => e.slug === slug);
  if (!ev) notFound();

  return (
    <div>
      <PageHero
        title={ev.title}
        subtitle={ev.category}
        eyebrow="Community Event"
        breadcrumbs={[{ label: "Events", href: "/events" }, { label: ev.title }]}
      />
      <section className="py-16 bg-[#FAF8F1]">
        <div className="max-w-3xl mx-auto px-6 bg-white rounded-3xl p-8 border border-[#123C32]/12 space-y-5">
          <div className="flex flex-wrap gap-6 text-sm text-[#66756F]">
            <span className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-[#23856D]" />
              {new Date(ev.event_date).toLocaleString("en-IN")}
            </span>
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#23856D]" />
              {ev.location}
            </span>
          </div>
          <p className="text-base text-[#172521] leading-relaxed">
            {ev.description}
          </p>
          <Link
            href="/events"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#123C32]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Events</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
