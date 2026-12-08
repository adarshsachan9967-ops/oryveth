"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Calendar,
  MapPin,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Users,
} from "lucide-react";
import type { TrustEvent } from "@/types";

export function VolunteerAndEventsSection({
  events,
}: {
  events: TrustEvent[];
}) {
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    phone: "",
    city: "",
    state: "",
    preferred_initiative: "Education & Child Development",
    motivation: "",
    consent_accepted: false,
    website_hp: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{
    ok: boolean;
    message: string;
    ref?: string;
  } | null>(null);

  const [eventFilter, setEventFilter] = useState("All");
  const categories = ["All", "Education", "Healthcare", "Environment", "Community"];

  const filteredEvents =
    eventFilter === "All"
      ? events
      : events.filter((e) => e.category.toLowerCase().includes(eventFilter.toLowerCase()));

  const handleQuickSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setResult(null);
    try {
      const res = await fetch("/api/volunteer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (res.ok) {
        setResult({
          ok: true,
          message: "Application received! Thank you for stepping forward.",
          ref: data.reference_number,
        });
        setFormData({
          full_name: "",
          email: "",
          phone: "",
          city: "",
          state: "",
          preferred_initiative: "Education & Child Development",
          motivation: "",
          consent_accepted: false,
          website_hp: "",
        });
      } else {
        setResult({
          ok: false,
          message: data.error || "Please check your details and try again.",
        });
      }
    } catch {
      setResult({
        ok: false,
        message: "Network error. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* Section 16: Become a Volunteer */}
      <section className="py-20 lg:py-28 bg-[#123C32] text-[#FAF8F1]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-6 space-y-6"
            >
              <span className="text-xs uppercase tracking-[0.2em] text-[#E9B949] font-semibold">
                Become a Volunteer
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight">
                Your Time Can Transform Someone’s <span className="italic-accent text-[#E9B949]">Life.</span>
              </h2>
              <p className="text-base text-[#FAF8F1]/80 leading-relaxed">
                Whether you are a student, professional, educator or someone who
                simply wants to make a difference, your skills and time can
                contribute to meaningful social change.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  href="/volunteer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#E9B949] text-[#172521] hover:bg-[#d8a738] text-sm font-semibold transition-colors"
                >
                  <span>Full Volunteer Application</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/initiatives"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/30 text-[#FAF8F1] hover:bg-white/10 text-sm font-medium transition-colors"
                >
                  <span>Explore Opportunities</span>
                </Link>
              </div>
              <div className="relative h-60 rounded-2xl overflow-hidden mt-6 border border-white/15">
                <Image
                  src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1000&q=80"
                  alt="Volunteers working together in community service"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>
            </motion.div>

            {/* Quick Animated Volunteer Registration Form */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-6 bg-[#FAF8F1] text-[#172521] rounded-3xl p-7 sm:p-9 shadow-xl"
            >
              <div className="flex items-center gap-2 text-[#123C32] mb-2">
                <Users className="h-5 w-5 text-[#23856D]" />
                <h3 className="font-serif text-2xl font-semibold">
                  Quick Volunteer Registration
                </h3>
              </div>
              <p className="text-xs text-[#66756F] mb-6">
                Submit your interest below and receive an application reference number.
              </p>

              {result && (
                <div
                  className={`mb-5 p-4 rounded-xl text-sm flex items-start gap-2.5 ${
                    result.ok
                      ? "bg-[#23856D]/12 text-[#123C32] border border-[#23856D]/30"
                      : "bg-red-50 text-red-800 border border-red-200"
                  }`}
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium">{result.message}</p>
                    {result.ref && (
                      <p className="text-xs mt-1 font-semibold">
                        Reference ID: {result.ref}
                      </p>
                    )}
                  </div>
                </div>
              )}

              <form onSubmit={handleQuickSubmit} className="space-y-4">
                <input
                  type="text"
                  name="website_hp"
                  value={formData.website_hp}
                  onChange={(e) =>
                    setFormData({ ...formData, website_hp: e.target.value })
                  }
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    required
                    type="text"
                    placeholder="Full Name *"
                    value={formData.full_name}
                    onChange={(e) =>
                      setFormData({ ...formData, full_name: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#123C32]/15 text-sm focus:border-[#23856D] focus:outline-none"
                  />
                  <input
                    required
                    type="email"
                    placeholder="Email Address *"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#123C32]/15 text-sm focus:border-[#23856D] focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <input
                    required
                    type="tel"
                    placeholder="Mobile Number *"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#123C32]/15 text-sm focus:border-[#23856D] focus:outline-none"
                  />
                  <input
                    required
                    type="text"
                    placeholder="City *"
                    value={formData.city}
                    onChange={(e) =>
                      setFormData({ ...formData, city: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#123C32]/15 text-sm focus:border-[#23856D] focus:outline-none"
                  />
                  <input
                    required
                    type="text"
                    placeholder="State *"
                    value={formData.state}
                    onChange={(e) =>
                      setFormData({ ...formData, state: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#123C32]/15 text-sm focus:border-[#23856D] focus:outline-none"
                  />
                </div>
                <select
                  value={formData.preferred_initiative}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      preferred_initiative: e.target.value,
                    })
                  }
                  aria-label="Preferred initiative"
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#123C32]/15 text-sm focus:border-[#23856D] focus:outline-none"
                >
                  <option>Education & Child Development</option>
                  <option>Healthcare & Wellness</option>
                  <option>Women Empowerment</option>
                  <option>Food & Hunger Relief</option>
                  <option>Environmental Sustainability</option>
                  <option>Rural & Community Development</option>
                  <option>Elderly Care</option>
                </select>
                <textarea
                  required
                  rows={3}
                  placeholder="Share why you'd like to volunteer with ORYVETH *"
                  value={formData.motivation}
                  onChange={(e) =>
                    setFormData({ ...formData, motivation: e.target.value })
                  }
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#123C32]/15 text-sm focus:border-[#23856D] focus:outline-none"
                />
                <label className="flex items-start gap-2.5 text-xs text-[#66756F]">
                  <input
                    required
                    type="checkbox"
                    checked={formData.consent_accepted}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        consent_accepted: e.target.checked,
                      })
                    }
                    className="mt-0.5 accent-[#123C32]"
                  />
                  <span>
                    I consent to ORYVETH storing my volunteer application details
                    for coordination in accordance with the Privacy Policy.
                  </span>
                </label>
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[#123C32] text-[#FAF8F1] hover:bg-[#23856D] font-semibold text-sm transition-colors disabled:opacity-60"
                >
                  {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                  <span>
                    {submitting ? "Submitting..." : "Join as a Volunteer"}
                  </span>
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 17: Upcoming Events */}
      <section className="py-20 lg:py-28 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#23856D] font-semibold">
                Community Gatherings
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#123C32] mt-2">
                Upcoming <span className="italic-accent text-[#23856D]">Events</span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setEventFilter(cat)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                    eventFilter === cat
                      ? "bg-[#123C32] text-[#FAF8F1]"
                      : "bg-[#FAF8F1] text-[#66756F] hover:text-[#123C32]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {filteredEvents.length === 0 ? (
            <div className="rounded-3xl bg-[#FAF8F1] border border-[#123C32]/12 p-10 sm:p-14 text-center max-w-3xl mx-auto space-y-4">
              <Calendar className="h-10 w-10 text-[#23856D] mx-auto" />
              <h3 className="font-serif text-2xl font-semibold text-[#123C32]">
                No Public Events Scheduled Right Now
              </h3>
              <p className="text-sm text-[#66756F] max-w-lg mx-auto leading-relaxed">
                Upcoming community drives, awareness camps, and volunteer
                orientations are published here as soon as dates are confirmed
                through the Admin Panel. Subscribe to our newsletter or register
                as a volunteer to be notified first.
              </p>
              <div className="pt-2 flex flex-wrap justify-center gap-3">
                <Link
                  href="/volunteer"
                  className="px-5 py-2.5 rounded-full bg-[#123C32] text-[#FAF8F1] text-xs font-semibold"
                >
                  Register as a Volunteer
                </Link>
                <Link
                  href="/events"
                  className="px-5 py-2.5 rounded-full border border-[#123C32]/25 text-[#123C32] text-xs font-semibold"
                >
                  View Events Page
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredEvents.map((ev) => (
                <div
                  key={ev.id}
                  className="rounded-2xl bg-[#FAF8F1] border border-[#123C32]/12 overflow-hidden flex flex-col justify-between"
                >
                  <div className="p-6 space-y-3">
                    <span className="text-[11px] uppercase tracking-widest text-[#23856D] font-semibold">
                      {ev.category}
                    </span>
                    <h3 className="font-serif text-xl font-semibold text-[#123C32]">
                      {ev.title}
                    </h3>
                    <div className="text-xs text-[#66756F] space-y-1">
                      <p className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-[#23856D]" />
                        {new Date(ev.event_date).toLocaleDateString("en-IN", {
                          dateStyle: "medium",
                        })}
                      </p>
                      <p className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[#23856D]" />
                        {ev.location}
                      </p>
                    </div>
                    <p className="text-sm text-[#66756F] line-clamp-2">
                      {ev.description}
                    </p>
                  </div>
                  <div className="px-6 pb-6">
                    <Link
                      href={`/events/${ev.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#123C32] hover:text-[#23856D]"
                    >
                      <span>Register & View Details</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
