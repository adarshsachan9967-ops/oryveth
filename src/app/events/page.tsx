import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, MapPin, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { getEvents } from "@/lib/data";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Discover upcoming community events, awareness drives, and volunteer gatherings hosted by ORYVETH.",
};

export default async function EventsPage() {
  const events = await getEvents();

  return (
    <div>
      <PageHero
        title="Community Events & Drives"
        subtitle="Join our upcoming workshops, awareness camps, and volunteer orientations."
        eyebrow="Media & Gatherings"
        breadcrumbs={[{ label: "Events" }]}
      />

      <section className="py-16 lg:py-24 bg-[#FAF8F1]">
        <div className="max-w-6xl mx-auto px-6">
          {events.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 border border-[#123C32]/12 text-center max-w-2xl mx-auto space-y-4">
              <Calendar className="h-10 w-10 text-[#23856D] mx-auto" />
              <h2 className="font-serif text-2xl font-semibold text-[#123C32]">
                No Public Events Scheduled Right Now
              </h2>
              <p className="text-sm text-[#66756F]">
                New community events are published here once dates and venues
                are confirmed in the Admin Panel. Register as a volunteer to
                receive early invitations.
              </p>
              <Link
                href="/volunteer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#123C32] text-[#FAF8F1] text-sm font-semibold"
              >
                <span>Register as Volunteer</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {events.map((ev) => (
                <div
                  key={ev.id}
                  className="bg-white rounded-2xl p-6 border border-[#123C32]/12 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <span className="text-xs uppercase tracking-widest text-[#23856D] font-semibold">
                      {ev.category}
                    </span>
                    <h2 className="font-serif text-xl font-semibold text-[#123C32]">
                      {ev.title}
                    </h2>
                    <div className="text-xs text-[#66756F] space-y-1">
                      <p className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" />
                        {new Date(ev.event_date).toLocaleDateString("en-IN", {
                          dateStyle: "medium",
                        })}
                      </p>
                      <p className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5" />
                        {ev.location}
                      </p>
                    </div>
                    <p className="text-sm text-[#66756F]">{ev.description}</p>
                  </div>
                  <Link
                    href={`/events/${ev.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#123C32]"
                  >
                    <span>Event Details & Registration</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
