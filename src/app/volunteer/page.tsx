import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { VolunteerMultiStepForm } from "@/components/VolunteerMultiStepForm";

export const metadata: Metadata = {
  title: "Become a Volunteer",
  description:
    "Apply to volunteer with ORYVETH Charitable Trust and contribute your time and skills to education, healthcare, and community welfare.",
};

export default function VolunteerPage() {
  return (
    <div>
      <PageHero
        title="Your Time Can Transform Someone’s Life."
        subtitle="Join ORYVETH as a community volunteer, educator, healthcare supporter, or skills-based mentor."
        eyebrow="Get Involved"
        breadcrumbs={[{ label: "Become a Volunteer" }]}
      />
      <section className="py-16 lg:py-24 bg-[#FAF8F1]">
        <div className="max-w-7xl mx-auto px-6">
          <VolunteerMultiStepForm />
        </div>
      </section>
    </div>
  );
}
