"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Printer, ArrowRight } from "lucide-react";

function SuccessContent() {
  const params = useSearchParams();
  const receipt = params.get("receipt") || "ORY-TEST-0001";
  const amount = params.get("amount") || "1000";
  const name = params.get("name") || "Supporter";
  const mode = params.get("mode") || "test";

  return (
    <div className="pt-36 pb-24 bg-[#FAF8F1] min-h-screen">
      <div className="max-w-2xl mx-auto px-6">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#123C32]/15 shadow-sm space-y-6">
          <div className="flex items-center gap-3 text-[#23856D]">
            <CheckCircle2 className="h-8 w-8" />
            <span className="text-xs uppercase tracking-widest font-semibold">
              {mode === "test" ? "Test Mode Acknowledgment" : "Contribution Verified"}
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#123C32]">
            Thank You, {name}.
          </h1>

          <p className="text-sm text-[#66756F] leading-relaxed">
            Your contribution acknowledgment has been recorded.{" "}
            {mode === "test" &&
              "Note: This receipt was generated in Test Mode; no real monetary charge was processed."}
          </p>

          <div className="p-6 rounded-2xl bg-[#FAF8F1] border border-[#123C32]/12 space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-[#66756F]">Acknowledgment No.</span>
              <span className="font-semibold text-[#123C32]">{receipt}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#66756F]">Amount</span>
              <span className="font-semibold text-[#123C32]">
                ₹{Number(amount).toLocaleString("en-IN")}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#66756F]">Date</span>
              <span className="font-semibold text-[#123C32]">
                {new Date().toLocaleDateString("en-IN", { dateStyle: "long" })}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#66756F]">Organization</span>
              <span className="font-semibold text-[#123C32]">ORYVETH</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2 no-print">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#123C32] text-[#FAF8F1] text-sm font-semibold"
            >
              <Printer className="h-4 w-4" />
              <span>Print Acknowledgment</span>
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#123C32]/25 text-[#123C32] text-sm font-medium"
            >
              <span>Return Home</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DonateSuccessPage() {
  return (
    <Suspense fallback={<div className="pt-40 text-center">Loading receipt...</div>}>
      <SuccessContent />
    </Suspense>
  );
}
