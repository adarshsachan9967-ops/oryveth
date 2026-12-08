import Link from "next/link";
import { AlertCircle, ArrowLeft } from "lucide-react";

export default function DonateFailurePage() {
  return (
    <div className="pt-36 pb-24 bg-[#FAF8F1] min-h-screen">
      <div className="max-w-xl mx-auto px-6">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#123C32]/15 text-center space-y-5">
          <AlertCircle className="h-12 w-12 text-red-600 mx-auto" />
          <h1 className="font-serif text-3xl font-semibold text-[#123C32]">
            Transaction Could Not Be Completed
          </h1>
          <p className="text-sm text-[#66756F] leading-relaxed">
            Your payment was not verified or was cancelled. No funds were
            captured. You may try again or reach out to our team if you need
            assistance.
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <Link
              href="/donate"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#123C32] text-[#FAF8F1] text-sm font-semibold"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Try Again</span>
            </Link>
            <Link
              href="/contact-us"
              className="px-6 py-3 rounded-full border border-[#123C32]/25 text-[#123C32] text-sm font-medium"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
