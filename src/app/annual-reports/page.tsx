import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { getDownloadableDocuments } from "@/lib/data";
import { FileCheck2, Download, Lock } from "lucide-react";

export const metadata: Metadata = {
  title: "Annual Reports",
  description:
    "Download ORYVETH's published annual reports and program reviews.",
};

export default async function AnnualReportsPage() {
  const docs = await getDownloadableDocuments();
  const reports = docs.filter((d) =>
    ["annual_report", "financial_statement", "utilization_report"].includes(
      d.category
    )
  );

  return (
    <div>
      <PageHero
        title="Annual Reports"
        subtitle="Yearly reviews of our community programs, stewardship, and financial governance."
        eyebrow="Accountability"
        breadcrumbs={[{ label: "Annual Reports" }]}
      />
      <section className="py-16 lg:py-24 bg-[#FAF8F1]">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {reports.map((doc) => (
            <div
              key={doc.id}
              className="bg-white rounded-2xl p-7 border border-[#123C32]/12 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <FileCheck2 className="h-5 w-5 text-[#23856D]" />
                  <span className="text-xs font-semibold text-[#66756F]">
                    {doc.fiscal_year}
                  </span>
                </div>
                <h2 className="font-serif text-xl font-semibold text-[#123C32]">
                  {doc.title}
                </h2>
                <p className="text-sm text-[#66756F]">{doc.description}</p>
              </div>
              {doc.is_published && doc.file_url ? (
                <a
                  href={doc.file_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#123C32]"
                >
                  <Download className="h-4 w-4" />
                  <span>Download PDF</span>
                </a>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-xs text-[#66756F] italic">
                  <Lock className="h-3.5 w-3.5" />
                  <span>Available once uploaded in Admin Panel</span>
                </span>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
