"use client";

import React, { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  CheckCircle2,
  Loader2,
  MessageCircle,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { useSite } from "@/context/SiteContext";

const inquiryCategories = [
  "General Inquiries",
  "Donations",
  "Volunteer Opportunities",
  "Corporate CSR",
  "Partnerships",
  "Media Inquiries",
  "Community Support",
];

export default function ContactUsPage() {
  const { settings } = useSite();
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    category: "General Inquiries",
    subject: "",
    message: "",
    consent_accepted: false,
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
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus({
          ok: true,
          msg: "Thank you for reaching out. Your inquiry has been recorded and our team will respond shortly.",
        });
        setForm({
          full_name: "",
          email: "",
          phone: "",
          category: "General Inquiries",
          subject: "",
          message: "",
          consent_accepted: false,
        });
      } else {
        setStatus({
          ok: false,
          msg: data.error || "Please check your details and try again.",
        });
      }
    } catch {
      setStatus({ ok: false, msg: "Network error. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <PageHero
        title="Let’s Create Something Meaningful Together."
        subtitle="Reach out to ORYVETH for general questions, volunteering, partnerships, donations, or community support."
        eyebrow="Contact Us"
        breadcrumbs={[{ label: "Contact Us" }]}
      />

      <section className="py-16 lg:py-24 bg-[#FAF8F1]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-8 border border-[#123C32]/12 space-y-6">
              <h2 className="font-serif text-2xl font-semibold text-[#123C32]">
                Organization Contact
              </h2>
              <div className="space-y-4 text-sm text-[#66756F]">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-[#23856D] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-[#123C32]">
                      Office Address
                    </div>
                    <p>
                      {settings.office_address ||
                        "G112, 1st Floor, Commercial Complex, Park Town, Shahpur Bamheta, Ghaziabad - 201002, Uttar Pradesh"}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-[#23856D] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-[#123C32]">Email</div>
                    <a
                      href={`mailto:${
                        settings.contact_email || "Oryvethfoundation@gmail.com"
                      }`}
                      className="hover:text-[#123C32] hover:underline"
                    >
                      {settings.contact_email || "Oryvethfoundation@gmail.com"}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-[#23856D] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-[#123C32]">Mobile</div>
                    <a
                      href={`tel:${(
                        settings.contact_phone || "+918859262557"
                      ).replace(/\s+/g, "")}`}
                      className="hover:text-[#123C32] hover:underline"
                    >
                      {settings.contact_phone || "+91 8859262557"}
                    </a>
                  </div>
                </div>
                {settings.working_hours && (
                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-[#23856D] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-[#123C32]">
                        Working Hours
                      </div>
                      <p>{settings.working_hours}</p>
                    </div>
                  </div>
                )}
              </div>

              {settings.whatsapp_enabled && settings.whatsapp_number && (
                <a
                  href={`https://wa.me/${settings.whatsapp_number.replace(
                    /[^0-9]/g,
                    ""
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#23856D] text-white text-xs font-semibold"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Message on WhatsApp</span>
                </a>
              )}
            </div>

            {settings.google_maps_embed_url && (
              <div className="rounded-3xl overflow-hidden border border-[#123C32]/12 h-64">
                <iframe
                  src={settings.google_maps_embed_url}
                  title="ORYVETH Office Map"
                  className="w-full h-full border-0"
                  loading="lazy"
                />
              </div>
            )}
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 border border-[#123C32]/12 shadow-sm">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#123C32] mb-2">
              Send an Inquiry
            </h2>
            <p className="text-xs text-[#66756F] mb-6">
              Select the category that best matches your inquiry so it reaches
              the right team.
            </p>

            {/* Inquiry Category Pills */}
            <div className="flex flex-wrap gap-2 mb-6">
              {inquiryCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setForm({ ...form, category: cat })}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                    form.category === cat
                      ? "bg-[#123C32] text-[#FAF8F1]"
                      : "bg-[#FAF8F1] text-[#66756F] hover:text-[#123C32]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {status && (
              <div
                className={`mb-5 p-4 rounded-xl text-sm flex items-center gap-2 ${
                  status.ok
                    ? "bg-[#23856D]/12 text-[#123C32]"
                    : "bg-red-50 text-red-800"
                }`}
              >
                <CheckCircle2 className="h-5 w-5 shrink-0" />
                <span>{status.msg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  required
                  type="text"
                  placeholder="Full Name *"
                  value={form.full_name}
                  onChange={(e) =>
                    setForm({ ...form, full_name: e.target.value })
                  }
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
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="tel"
                  placeholder="Mobile Number"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[#FAF8F1] border border-[#123C32]/15 text-sm"
                />
                <input
                  required
                  type="text"
                  placeholder="Subject *"
                  value={form.subject}
                  onChange={(e) =>
                    setForm({ ...form, subject: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl bg-[#FAF8F1] border border-[#123C32]/15 text-sm"
                />
              </div>
              <textarea
                required
                rows={5}
                placeholder="Your Message *"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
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
                  I consent to ORYVETH storing and reviewing my inquiry in
                  accordance with the Privacy Policy.
                </span>
              </label>
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#123C32] text-[#FAF8F1] hover:bg-[#23856D] font-semibold text-sm transition-colors"
              >
                {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                <span>Submit Inquiry</span>
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
