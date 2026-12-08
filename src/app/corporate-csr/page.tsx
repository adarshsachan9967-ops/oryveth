import type { Metadata } from "next";
import Link from "next/link";
import { Building2, CheckCircle2, Info } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { PartnershipForm } from "@/components/PartnershipForm";

export const metadata: Metadata = {
  title: "Corporate CSR",
  description:
    "Explore Corporate Social Responsibility collaborations, employee volunteering, and community programs with ORYVETH.",
};

export default function CorporateCsrPage() {
  return (
    <div>
      <PageHero
        title="Stronger Together. Greater Impact."
        subtitle="Collaborate with ORYVETH on structured social impact initiatives and employee engagement."
        eyebrow="Corporate CSR"
        breadcrumbs={[{ label: "Corporate CSR" }]}
      />

      <section className="py-16 lg:py-24 bg-[#FAF8F1]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#23856D] font-semibold">
              <Building2 className="h-4 w-4" />
              <span>Collaboration Pathways</span>
            </div>
            <h2 className="font-serif text-3xl font-semibold text-[#123C32]">
              How Organizations Partner With ORYVETH
            </h2>
            <ul className="space-y-3 text-sm text-[#172521]">
              {[
                "Education & digital literacy center support",
                "Preventive healthcare & community screening camps",
                "Employee volunteering & skill-mentorship days",
                "Women entrepreneurship & vocational cohorts",
                "Environmental plantation & clean-up drives",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-5 w-5 text-[#23856D] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="p-4 rounded-2xl bg-white border border-[#123C32]/15 text-xs text-[#66756F] flex items-start gap-2.5">
              <Info className="h-4 w-4 text-[#23856D] shrink-0 mt-0.5" />
              <span>
                Statutory CSR registration & tax exemption eligibility are
                published in our{" "}
                <Link href="/transparency" className="text-[#123C32] underline">
                  Transparency Center
                </Link>{" "}
                once verified.
              </span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <PartnershipForm defaultType="Corporate CSR" />
          </div>
        </div>
      </section>
    </div>
  );
}
