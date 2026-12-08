"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight, ArrowLeft, Loader2 } from "lucide-react";

export function VolunteerMultiStepForm() {
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successRef, setSuccessRef] = useState<string | null>(null);

  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    city: "",
    state: "",
    occupation: "",
    education: "",
    skills: "",
    preferred_initiative: "Education & Child Development",
    availability: "Weekends (4–6 hours)",
    previous_experience: "",
    motivation: "",
    consent_accepted: false,
    website_hp: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/volunteer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        setSuccessRef(data.reference_number);
      } else {
        setError(data.error || "Please review your details and try again.");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (successRef) {
    return (
      <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#123C32]/12 text-center space-y-5 max-w-2xl mx-auto">
        <CheckCircle2 className="h-12 w-12 text-[#23856D] mx-auto" />
        <h2 className="font-serif text-3xl font-semibold text-[#123C32]">
          Application Submitted
        </h2>
        <p className="text-sm text-[#66756F] leading-relaxed">
          Thank you for applying to volunteer with ORYVETH. Your application has
          been recorded securely and our Volunteer Coordinator will review it
          shortly.
        </p>
        <div className="inline-block px-6 py-3 rounded-2xl bg-[#FAF8F1] border border-[#123C32]/15">
          <span className="text-xs uppercase tracking-wider text-[#66756F] block">
            Application Reference Number
          </span>
          <span className="font-serif text-2xl font-semibold text-[#123C32]">
            {successRef}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl p-7 sm:p-10 border border-[#123C32]/12 shadow-sm max-w-3xl mx-auto">
      {/* Stepper */}
      <div className="flex items-center justify-between mb-8 pb-5 border-b border-[#123C32]/10">
        {[
          { num: 1, label: "Personal Info" },
          { num: 2, label: "Skills & Initiative" },
          { num: 3, label: "Motivation & Consent" },
        ].map((s) => (
          <div key={s.num} className="flex items-center gap-2">
            <span
              className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-semibold ${
                step >= s.num
                  ? "bg-[#123C32] text-[#E9B949]"
                  : "bg-[#FAF8F1] text-[#66756F]"
              }`}
            >
              0{s.num}
            </span>
            <span
              className={`hidden sm:inline text-xs font-semibold ${
                step >= s.num ? "text-[#123C32]" : "text-[#66756F]"
              }`}
            >
              {s.label}
            </span>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <input
          type="text"
          name="website_hp"
          value={form.website_hp}
          onChange={(e) => setForm({ ...form, website_hp: e.target.value })}
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
        />

        {step === 1 && (
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <h2 className="font-serif text-2xl font-semibold text-[#123C32]">
              Personal & Contact Information
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                required
                type="text"
                placeholder="Full Name *"
                value={form.full_name}
                onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[#FAF8F1] border border-[#123C32]/15 text-sm"
              />
              <input
                required
                type="email"
                placeholder="Email Address *"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[#FAF8F1] border border-[#123C32]/15 text-sm"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <input
                required
                type="tel"
                placeholder="Mobile Number *"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[#FAF8F1] border border-[#123C32]/15 text-sm"
              />
              <input
                required
                type="text"
                placeholder="City *"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[#FAF8F1] border border-[#123C32]/15 text-sm"
              />
              <input
                required
                type="text"
                placeholder="State *"
                value={form.state}
                onChange={(e) => setForm({ ...form, state: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[#FAF8F1] border border-[#123C32]/15 text-sm"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Current Occupation"
                value={form.occupation}
                onChange={(e) => setForm({ ...form, occupation: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[#FAF8F1] border border-[#123C32]/15 text-sm"
              />
              <input
                type="text"
                placeholder="Educational Background"
                value={form.education}
                onChange={(e) => setForm({ ...form, education: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[#FAF8F1] border border-[#123C32]/15 text-sm"
              />
            </div>
            <div className="flex justify-end pt-3">
              <button
                type="button"
                onClick={() => {
                  if (
                    !form.full_name ||
                    !form.email ||
                    !form.phone ||
                    !form.city ||
                    !form.state
                  ) {
                    setError("Please fill all required fields in Step 1.");
                    return;
                  }
                  setError(null);
                  setStep(2);
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#123C32] text-[#FAF8F1] text-sm font-semibold"
              >
                <span>Next Step</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <h2 className="font-serif text-2xl font-semibold text-[#123C32]">
              Skills, Initiative & Availability
            </h2>
            <input
              type="text"
              placeholder="Key Skills (e.g., Teaching, Medical, Design, Logistics)"
              value={form.skills}
              onChange={(e) => setForm({ ...form, skills: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-[#FAF8F1] border border-[#123C32]/15 text-sm"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <select
                value={form.preferred_initiative}
                onChange={(e) =>
                  setForm({ ...form, preferred_initiative: e.target.value })
                }
                aria-label="Preferred initiative"
                className="w-full px-4 py-3 rounded-xl bg-[#FAF8F1] border border-[#123C32]/15 text-sm"
              >
                <option>Education & Child Development</option>
                <option>Healthcare & Wellness</option>
                <option>Women Empowerment</option>
                <option>Food & Hunger Relief</option>
                <option>Environmental Sustainability</option>
                <option>Rural & Community Development</option>
                <option>Elderly Care & Social Support</option>
              </select>

              <select
                value={form.availability}
                onChange={(e) =>
                  setForm({ ...form, availability: e.target.value })
                }
                aria-label="Availability"
                className="w-full px-4 py-3 rounded-xl bg-[#FAF8F1] border border-[#123C32]/15 text-sm"
              >
                <option>Weekends (4–6 hours)</option>
                <option>Weekdays (Flexible)</option>
                <option>Event-Based / Project Drives</option>
                <option>Remote / Skills-Based Support</option>
              </select>
            </div>
            <textarea
              rows={3}
              placeholder="Previous Volunteering Experience (if any)"
              value={form.previous_experience}
              onChange={(e) =>
                setForm({ ...form, previous_experience: e.target.value })
              }
              className="w-full px-4 py-3 rounded-xl bg-[#FAF8F1] border border-[#123C32]/15 text-sm"
            />
            <div className="flex justify-between pt-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#123C32]/25 text-sm font-medium"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back</span>
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#123C32] text-[#FAF8F1] text-sm font-semibold"
              >
                <span>Next Step</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <h2 className="font-serif text-2xl font-semibold text-[#123C32]">
              Motivation & Consent
            </h2>
            <textarea
              required
              rows={4}
              placeholder="Tell us what motivates you to volunteer with ORYVETH *"
              value={form.motivation}
              onChange={(e) => setForm({ ...form, motivation: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-[#FAF8F1] border border-[#123C32]/15 text-sm"
            />
            <label className="flex items-start gap-2.5 text-xs text-[#66756F]">
              <input
                required
                type="checkbox"
                checked={form.consent_accepted}
                onChange={(e) =>
                  setForm({ ...form, consent_accepted: e.target.checked })
                }
                className="mt-0.5 accent-[#123C32]"
              />
              <span>
                I confirm the information provided is accurate and consent to
                ORYVETH processing my volunteer application in accordance with
                the Privacy Policy.
              </span>
            </label>
            <div className="flex justify-between pt-3">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#123C32]/25 text-sm font-medium"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back</span>
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#E9B949] text-[#172521] font-semibold text-sm"
              >
                {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                <span>Submit Application</span>
              </button>
            </div>
          </motion.div>
        )}

        {error && (
          <p className="text-xs font-medium text-red-700 pt-2">{error}</p>
        )}
      </form>
    </div>
  );
}
