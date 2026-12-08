import type { Metadata } from "next";
import Script from "next/script";
import { PageHero } from "@/components/PageHero";
import { DonationForm } from "@/components/DonationForm";
import { getCampaigns, getSiteSettings } from "@/lib/data";

export const metadata: Metadata = {
  title: "Donate Now",
  description:
    "Support ORYVETH Charitable Trust initiatives. Currently operating in Test Mode until organization banking and compliance approvals are finalized.",
};

export default async function DonatePage({
  searchParams,
}: {
  searchParams: Promise<{ cause?: string }>;
}) {
  const [{ cause }, campaigns, settings] = await Promise.all([
    searchParams,
    getCampaigns(),
    getSiteSettings(),
  ]);

  return (
    <div>
      <Script
        src="https://checkout.razorpay.com/v1/checkout.js"
        strategy="lazyOnload"
      />
      <PageHero
        title="Support Our Mission"
        subtitle="Every thoughtful contribution helps build stronger, healthier, and more hopeful communities."
        eyebrow="Make a Difference"
        breadcrumbs={[{ label: "Donate" }]}
      />
      <section className="py-16 lg:py-24 bg-[#FAF8F1]">
        <div className="max-w-7xl mx-auto px-6">
          <DonationForm
            campaigns={campaigns}
            initialCauseSlug={cause || ""}
            paymentMode={settings.payment_mode}
          />
        </div>
      </section>
    </div>
  );
}
