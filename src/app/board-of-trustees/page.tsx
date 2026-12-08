import type { Metadata } from "next";
import Link from "next/link";
import { Users, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Board of Trustees",
  description:
    "Governance and Board of Trustees directory for ORYVETH Charitable Trust.",
};

interface Trustee {
  id: string;
  full_name: string;
  designation: string;
  bio: string | null;
}

export default async function BoardOfTrusteesPage() {
  const supabase = await createServerSupabaseClient();
  let trustees: Trustee[] = [];
  if (supabase) {
    const { data } = await supabase
      .from("trustees")
      .select("id, full_name, designation, bio")
      .eq("is_published", true)
      .order("sort_order", { ascending: true });
    if (data) trustees = data as Trustee[];
  }

  return (
    <div>
      <PageHero
        title="Board of Trustees"
        subtitle="Stewardship, ethical governance, and collective leadership guiding ORYVETH."
        eyebrow="Governance"
        breadcrumbs={[
          { label: "About Us", href: "/about-us" },
          { label: "Board of Trustees" },
        ]}
      />

      <section className="py-16 lg:py-24 bg-[#FAF8F1]">
        <div className="max-w-6xl mx-auto px-6">
          {trustees.length === 0 ? (
            <div className="bg-white rounded-3xl p-10 sm:p-14 border border-[#123C32]/12 text-center max-w-3xl mx-auto space-y-4">
              <Users className="h-10 w-10 text-[#23856D] mx-auto" />
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#123C32]">
                Trustee Directory Configurable via Admin Panel
              </h2>
              <p className="text-sm sm:text-base text-[#66756F] leading-relaxed">
                In accordance with ORYVETH’s commitment to factual accuracy,
                trustee profiles, biographies, and designations are published
                here only after being verified and added through the Admin Panel.
              </p>
              <div className="pt-3 flex justify-center gap-3">
                <Link
                  href="/transparency"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#123C32] text-[#FAF8F1] text-sm font-semibold"
                >
                  <ShieldCheck className="h-4 w-4 text-[#E9B949]" />
                  <span>View Transparency Center</span>
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {trustees.map((t) => (
                <div
                  key={t.id}
                  className="bg-white rounded-2xl p-7 border border-[#123C32]/12 space-y-3"
                >
                  <h3 className="font-serif text-xl font-semibold text-[#123C32]">
                    {t.full_name}
                  </h3>
                  <p className="text-xs uppercase tracking-wider text-[#23856D] font-semibold">
                    {t.designation}
                  </p>
                  {t.bio && (
                    <p className="text-sm text-[#66756F] leading-relaxed">
                      {t.bio}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
