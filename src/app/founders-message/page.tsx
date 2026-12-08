import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Quote, UserCheck, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { getSiteSettings } from "@/lib/data";

export const metadata: Metadata = {
  title: "Founder’s Message",
  description:
    "Read the founding message and purpose of ORYVETH Charitable Trust.",
};

export default async function FoundersMessagePage() {
  const settings = await getSiteSettings();

  return (
    <div>
      <PageHero
        title="Founder’s Message"
        subtitle="A reflection on compassion, shared responsibility, and building a more inclusive society."
        eyebrow="Leadership"
        breadcrumbs={[
          { label: "About Us", href: "/about-us" },
          { label: "Founder’s Message" },
        ]}
      />

      <section className="py-16 lg:py-24 bg-[#FAF8F1]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-white rounded-3xl p-8 sm:p-14 border border-[#123C32]/12 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
            <div className="md:col-span-4 flex flex-col items-center text-center">
              <div className="relative w-56 h-64 rounded-2xl overflow-hidden bg-[#FAF8F1] border border-[#123C32]/15 flex items-center justify-center">
                {settings.founder_photo_url ? (
                  <Image
                    src={settings.founder_photo_url}
                    alt={settings.founder_name || "Founder"}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="p-6 text-center space-y-2 text-[#66756F]">
                    <UserCheck className="h-12 w-12 mx-auto text-[#123C32]/40" />
                    <p className="text-xs">
                      Founder portrait configurable in Admin Panel
                    </p>
                  </div>
                )}
              </div>
              <div className="mt-4">
                <h2 className="font-serif text-xl font-semibold text-[#123C32]">
                  {settings.founder_name || "Founder Name (Configurable in Admin)"}
                </h2>
                <p className="text-xs uppercase tracking-wider text-[#66756F] mt-1">
                  {settings.founder_designation}
                </p>
              </div>
            </div>

            <div className="md:col-span-8 space-y-5">
              <Quote className="h-8 w-8 text-[#E9B949]" />
              <p className="font-serif text-xl sm:text-2xl text-[#123C32] italic leading-relaxed">
                &ldquo;{settings.founder_message}&rdquo;
              </p>
              <p className="text-sm sm:text-base text-[#66756F] leading-relaxed">
                Every initiative at ORYVETH is built on a simple promise: that
                compassion must be matched with accountability. Whether you join
                us as a volunteer, partner, educator, or supporter, your
                presence helps weave hope into everyday life.
              </p>
              <div className="pt-4">
                <Link
                  href="/volunteer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#123C32] text-[#FAF8F1] text-sm font-semibold"
                >
                  <span>Join Our Mission</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
