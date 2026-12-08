"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Heart,
  ShieldCheck,
  AlertTriangle,
  Loader2,
  CreditCard,
  Smartphone,
  Landmark,
} from "lucide-react";
import type { Campaign } from "@/types";

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void;
    };
  }
}

const presetAmounts = [500, 1000, 2500, 5000, 10000];

export function DonationForm({
  campaigns,
  initialCauseSlug = "",
  paymentMode = "test",
}: {
  campaigns: Campaign[];
  initialCauseSlug?: string;
  paymentMode?: "test" | "live" | "disabled";
}) {
  const router = useRouter();
  const [frequency, setFrequency] = useState<"one_time" | "monthly">("one_time");
  const [selectedCause, setSelectedCause] = useState(
    initialCauseSlug || campaigns[0]?.slug || "general-fund"
  );
  const [amount, setAmount] = useState<number>(1000);
  const [customAmount, setCustomAmount] = useState<string>("");
  const [donorName, setDonorName] = useState("");
  const [donorEmail, setDonorEmail] = useState("");
  const [donorPhone, setDonorPhone] = useState("");
  const [donorAddress, setDonorAddress] = useState("");
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [consent, setConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const effectiveAmount =
    customAmount.trim() !== "" ? Number(customAmount) : amount;

  const selectedCauseObj = campaigns.find((c) => c.slug === selectedCause);

  const handleDonate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!effectiveAmount || effectiveAmount < 100 || isNaN(effectiveAmount)) {
      setError("Please enter a valid amount (minimum ₹100).");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/donations/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          frequency,
          cause_slug: selectedCause,
          amount: effectiveAmount,
          donor_name: donorName,
          donor_email: donorEmail,
          donor_phone: donorPhone,
          donor_address: donorAddress,
          is_anonymous: isAnonymous,
          consent_accepted: consent,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to initiate contribution.");
        setLoading(false);
        return;
      }

      // If Razorpay script & live/test key are present, open Razorpay Checkout
      if (data.razorpay_key && window.Razorpay && !data.simulated) {
        const rzp = new window.Razorpay({
          key: data.razorpay_key,
          amount: data.amount_paise,
          currency: "INR",
          name: "ORYVETH Charitable Trust",
          description: `Test Mode Contribution — ${
            selectedCauseObj?.title || "General Welfare"
          }`,
          order_id: data.order_id,
          prefill: {
            name: donorName,
            email: donorEmail,
            contact: donorPhone,
          },
          theme: { color: "#123C32" },
          handler: async (response: {
            razorpay_order_id: string;
            razorpay_payment_id: string;
            razorpay_signature: string;
          }) => {
            const verifyRes = await fetch("/api/donations/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                donation_id: data.donation_id,
                ...response,
              }),
            });
            const verifyData = await verifyRes.json();
            if (verifyRes.ok && verifyData.verified) {
              router.push(
                `/donate/success?receipt=${encodeURIComponent(
                  verifyData.receipt_number
                )}&amount=${effectiveAmount}&name=${encodeURIComponent(
                  donorName
                )}`
              );
            } else {
              router.push("/donate/failure");
            }
          },
        });
        rzp.open();
        setLoading(false);
        return;
      }

      // Simulated Test Mode fallback when Razorpay keys are not yet configured
      const verifyRes = await fetch("/api/donations/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          donation_id: data.donation_id,
          razorpay_order_id: data.order_id,
          razorpay_payment_id: `pay_test_${Date.now()}`,
          razorpay_signature: data.demo_signature || "test_mode_verified",
          simulated: true,
        }),
      });
      const verifyData = await verifyRes.json();
      if (verifyRes.ok && verifyData.verified) {
        router.push(
          `/donate/success?receipt=${encodeURIComponent(
            verifyData.receipt_number
          )}&amount=${effectiveAmount}&name=${encodeURIComponent(
            donorName
          )}&mode=test`
        );
      } else {
        router.push("/donate/failure");
      }
    } catch {
      setError("Network error while processing request.");
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      {/* Left Form */}
      <form
        onSubmit={handleDonate}
        className="lg:col-span-7 bg-white rounded-3xl p-7 sm:p-10 border border-[#123C32]/12 shadow-sm space-y-7"
      >
        {/* Test Mode Disclosure */}
        <div className="p-4 rounded-2xl bg-[#E9B949]/20 border border-[#E9B949] text-xs sm:text-sm text-[#172521] flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-[#123C32] shrink-0 mt-0.5" />
          <div>
            <strong>
              {paymentMode === "test" ? "Test Mode Active:" : "Compliance Notice:"}
            </strong>{" "}
            Online payments remain in test mode until ORYVETH finalizes trust
            banking, KYC, and payment gateway credentials. No real funds are
            charged in test mode, and tax deductions are not claimed unless
            verified approvals are published.
          </div>
        </div>

        {/* Frequency */}
        <div className="space-y-2.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#23856D]">
            1. Choose Contribution Frequency
          </label>
          <div className="grid grid-cols-2 gap-3">
            {[
              { id: "one_time", label: "One-Time Donation" },
              { id: "monthly", label: "Monthly Support" },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() =>
                  setFrequency(opt.id as "one_time" | "monthly")
                }
                className={`py-3 px-4 rounded-xl text-sm font-semibold border transition-colors ${
                  frequency === opt.id
                    ? "bg-[#123C32] text-[#FAF8F1] border-[#123C32]"
                    : "bg-[#FAF8F1] text-[#172521] border-[#123C32]/15 hover:border-[#123C32]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Cause Selection */}
        <div className="space-y-2.5">
          <label
            htmlFor="cause-select"
            className="text-xs font-semibold uppercase tracking-wider text-[#23856D]"
          >
            2. Select a Cause
          </label>
          <select
            id="cause-select"
            value={selectedCause}
            onChange={(e) => setSelectedCause(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-[#FAF8F1] border border-[#123C32]/15 text-sm focus:border-[#23856D] focus:outline-none"
          >
            <option value="general-fund">Where It Is Needed Most (General Welfare)</option>
            {campaigns.map((c) => (
              <option key={c.id} value={c.slug}>
                {c.title}
              </option>
            ))}
          </select>
        </div>

        {/* Amount Selection */}
        <div className="space-y-3">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#23856D]">
            3. Select Amount (INR)
          </label>
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5">
            {presetAmounts.map((amt) => (
              <button
                key={amt}
                type="button"
                onClick={() => {
                  setAmount(amt);
                  setCustomAmount("");
                }}
                className={`py-2.5 px-3 rounded-xl text-sm font-semibold border transition-colors ${
                  customAmount === "" && amount === amt
                    ? "bg-[#E9B949] text-[#172521] border-[#E9B949]"
                    : "bg-[#FAF8F1] text-[#123C32] border-[#123C32]/15 hover:border-[#123C32]"
                }`}
              >
                ₹{amt.toLocaleString("en-IN")}
              </button>
            ))}
          </div>
          <input
            type="number"
            min={100}
            placeholder="Or enter custom amount (₹)"
            value={customAmount}
            onChange={(e) => setCustomAmount(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-[#FAF8F1] border border-[#123C32]/15 text-sm focus:border-[#23856D] focus:outline-none"
          />
        </div>

        {/* Donor Details */}
        <div className="space-y-4">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#23856D]">
            4. Your Details
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              required
              type="text"
              placeholder="Full Name *"
              value={donorName}
              onChange={(e) => setDonorName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-[#FAF8F1] border border-[#123C32]/15 text-sm focus:border-[#23856D] focus:outline-none"
            />
            <input
              required
              type="email"
              placeholder="Email Address *"
              value={donorEmail}
              onChange={(e) => setDonorEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-[#FAF8F1] border border-[#123C32]/15 text-sm focus:border-[#23856D] focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              required
              type="tel"
              placeholder="Mobile Number *"
              value={donorPhone}
              onChange={(e) => setDonorPhone(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-[#FAF8F1] border border-[#123C32]/15 text-sm focus:border-[#23856D] focus:outline-none"
            />
            <input
              type="text"
              placeholder="City / Address (Optional)"
              value={donorAddress}
              onChange={(e) => setDonorAddress(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-[#FAF8F1] border border-[#123C32]/15 text-sm focus:border-[#23856D] focus:outline-none"
            />
          </div>

          <label className="flex items-center gap-2.5 text-xs text-[#66756F]">
            <input
              type="checkbox"
              checked={isAnonymous}
              onChange={(e) => setIsAnonymous(e.target.checked)}
              className="accent-[#123C32]"
            />
            <span>Keep my name anonymous in public donor acknowledgments.</span>
          </label>

          <label className="flex items-start gap-2.5 text-xs text-[#66756F]">
            <input
              required
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-0.5 accent-[#123C32]"
            />
            <span>
              I confirm this is a voluntary test-mode submission and consent to
              ORYVETH’s Privacy Policy and Donation Refund Policy.
            </span>
          </label>
        </div>

        {error && (
          <div className="p-3.5 rounded-xl bg-red-50 text-red-800 text-xs font-medium">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full inline-flex items-center justify-center gap-2.5 py-4 rounded-full bg-[#E9B949] text-[#172521] hover:bg-[#d8a738] font-semibold text-base transition-colors shadow-md disabled:opacity-60"
        >
          {loading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <Heart className="h-5 w-5 fill-[#123C32] text-[#123C32]" />
          )}
          <span>
            {loading
              ? "Processing..."
              : `Proceed (Test Mode) — ₹${(effectiveAmount || 0).toLocaleString(
                  "en-IN"
                )}`}
          </span>
        </button>
      </form>

      {/* Right Summary Sidebar */}
      <aside className="lg:col-span-5 space-y-6">
        <div className="bg-[#123C32] text-[#FAF8F1] rounded-3xl p-8 space-y-5">
          <h2 className="font-serif text-2xl font-semibold">
            Contribution Summary
          </h2>
          <div className="space-y-3 text-sm border-y border-white/15 py-5">
            <div className="flex justify-between">
              <span className="text-[#FAF8F1]/75">Frequency</span>
              <span className="font-semibold capitalize">
                {frequency.replace("_", " ")}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#FAF8F1]/75">Selected Cause</span>
              <span className="font-semibold text-right">
                {selectedCauseObj?.title || "General Welfare"}
              </span>
            </div>
            <div className="flex justify-between text-base pt-2">
              <span className="text-[#E9B949] font-semibold">Total Amount</span>
              <span className="font-serif text-2xl font-semibold text-[#E9B949]">
                ₹{(effectiveAmount || 0).toLocaleString("en-IN")}
              </span>
            </div>
          </div>

          <div className="space-y-3 text-xs text-[#FAF8F1]/80">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#E9B949]" />
              <span>Server-side order creation & HMAC signature verification</span>
            </div>
            <p className="pt-1 text-[#FAF8F1]/65">
              Supported payment methods (based on gateway configuration):
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/10">
                <Smartphone className="h-3.5 w-3.5" /> UPI
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/10">
                <CreditCard className="h-3.5 w-3.5" /> Cards
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/10">
                <Landmark className="h-3.5 w-3.5" /> NetBanking
              </span>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
