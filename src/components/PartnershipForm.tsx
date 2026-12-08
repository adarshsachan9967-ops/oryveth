"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";

export function PartnershipForm({
  defaultType = "Corporate CSR",
}: {
  defaultType?: string;
}) {
  const [form, setForm] = useState({
    organization_name: "",
    contact_person: "",
    email: "",
    phone: "",
    partnership_type: defaultType,
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; msg: string } | null>(
    null
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      const res = await fetch("/api/partnerships", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus({
          ok: true,
          msg: "Partnership inquiry received! Our team will connect with you soon.",
        });
        setForm({
          organization_name: "",
          contact_person: "",
          email: "",
          phone: "",
          partnership_type: defaultType,
          message: "",
        });
      } else {
        setStatus({
          ok: false,
          msg: data.error || "Unable to submit inquiry.",
        });
      }
    } catch {
      setStatus({ ok: false, msg: "Network error. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl p-7 sm:p-10 border border-[#123C32]/12 shadow-sm">
      <h2 className="font-serif text-2xl font-semibold text-[#123C32] mb-2">
        Partnership & CSR Inquiry Form
      </h2>
      <p className="text-xs text-[#66756F] mb-6">
        Share your organization’s goals and our team will coordinate a
        meaningful discussion.
      </p>
      {status && (
        <div
          className={`mb-5 p-4 rounded-xl text-sm flex items-center gap-2 ${
            status.ok
              ? "bg-[#23856D]/12 text-[#123C32]"
              : "bg-red-50 text-red-800"
          }`}
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{status.msg}</span>
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            required
            type="text"
            placeholder="Organization / Company Name *"
            value={form.organization_name}
            onChange={(e) =>
              setForm({ ...form, organization_name: e.target.value })
            }
            className="w-full px-4 py-3 rounded-xl bg-[#FAF8F1] border border-[#123C32]/15 text-sm"
          />
          <input
            required
            type="text"
            placeholder="Contact Person Name *"
            value={form.contact_person}
            onChange={(e) =>
              setForm({ ...form, contact_person: e.target.value })
            }
            className="w-full px-4 py-3 rounded-xl bg-[#FAF8F1] border border-[#123C32]/15 text-sm"
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            required
            type="email"
            placeholder="Official Email *"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-[#FAF8F1] border border-[#123C32]/15 text-sm"
          />
          <input
            required
            type="tel"
            placeholder="Phone Number *"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-[#FAF8F1] border border-[#123C32]/15 text-sm"
          />
        </div>
        <select
          value={form.partnership_type}
          onChange={(e) =>
            setForm({ ...form, partnership_type: e.target.value })
          }
          aria-label="Partnership type"
          className="w-full px-4 py-3 rounded-xl bg-[#FAF8F1] border border-[#123C32]/15 text-sm"
        >
          <option>Corporate CSR</option>
          <option>Employee Volunteering</option>
          <option>Educational Institution Collaboration</option>
          <option>Healthcare Outreach Partner</option>
          <option>Resource / In-Kind Support</option>
        </select>
        <textarea
          required
          rows={4}
          placeholder="Tell us about your proposed collaboration *"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="w-full px-4 py-3 rounded-xl bg-[#FAF8F1] border border-[#123C32]/15 text-sm"
        />
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#123C32] text-[#FAF8F1] hover:bg-[#23856D] font-semibold text-sm transition-colors"
        >
          {loading && <Loader2 className="h-4 w-4 animate-spin" />}
          <span>Submit Partnership Inquiry</span>
        </button>
      </form>
    </div>
  );
}
