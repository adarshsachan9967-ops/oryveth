"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Clock,
  ChevronDown,
  Heart,
  Mail,
  Phone,
  MapPin,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import type { BlogPost, SiteSettings } from "@/types";
import { faqItems } from "@/lib/faq-data";

export function BlogFaqCtaNewsletterContactSection({
  posts,
  settings,
}: {
  posts: BlogPost[];
  settings: SiteSettings;
}) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterConsent, setNewsletterConsent] = useState(false);
  const [newsletterState, setNewsletterState] = useState<{
    loading: boolean;
    message: string | null;
    ok: boolean;
  }>({ loading: false, message: null, ok: false });

  const [contactForm, setContactForm] = useState({
    full_name: "",
    email: "",
    category: "General Inquiry",
    subject: "",
    message: "",
    consent_accepted: false,
  });
  const [contactState, setContactState] = useState<{
    loading: boolean;
    message: string | null;
    ok: boolean;
  }>({ loading: false, message: null, ok: false });

  const featured = posts[0];
  const recent = posts.slice(1, 4);

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    setNewsletterState({ loading: true, message: null, ok: false });
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: newsletterEmail,
          consent_accepted: newsletterConsent,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setNewsletterState({
          loading: false,
          message: "Thank you for subscribing to ORYVETH updates.",
          ok: true,
        });
        setNewsletterEmail("");
      } else {
        setNewsletterState({
          loading: false,
          message: data.error || "Unable to subscribe right now.",
          ok: false,
        });
      }
    } catch {
      setNewsletterState({
        loading: false,
        message: "Network error. Please try again.",
        ok: false,
      });
    }
  };

  const handleQuickContact = async (e: React.FormEvent) => {
    e.preventDefault();
    setContactState({ loading: true, message: null, ok: false });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contactForm),
      });
      const data = await res.json();
      if (res.ok) {
        setContactState({
          loading: false,
          message: "Message sent! Our team will respond shortly.",
          ok: true,
        });
        setContactForm({
          full_name: "",
          email: "",
          category: "General Inquiry",
          subject: "",
          message: "",
          consent_accepted: false,
        });
      } else {
        setContactState({
          loading: false,
          message: data.error || "Please check all fields and try again.",
          ok: false,
        });
      }
    } catch {
      setContactState({
        loading: false,
        message: "Network error. Please try again.",
        ok: false,
      });
    }
  };

  return (
    <>
      {/* Section 23: Latest News & Articles */}
      <section className="py-20 lg:py-28 bg-[#FAF8F1] bg-grain">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#23856D] font-semibold">
                Journal & Perspectives
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#123C32] mt-2">
                Latest News & <span className="italic-accent text-[#23856D]">Articles</span>
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#123C32] hover:text-[#23856D] border-b border-[#123C32]/30 pb-1 self-start md:self-auto"
            >
              <span>Read All Articles</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Featured Article */}
            {featured && (
              <article className="lg:col-span-6 rounded-3xl overflow-hidden bg-white border border-[#123C32]/12 flex flex-col justify-between group">
                <div>
                  <div className="relative h-64 sm:h-72 overflow-hidden">
                    <Image
                      src={featured.cover_image_url}
                      alt={featured.cover_image_alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-7 space-y-3">
                    <div className="flex items-center gap-3 text-xs text-[#66756F]">
                      <span className="font-semibold uppercase tracking-wider text-[#23856D]">
                        {featured.category}
                      </span>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {featured.reading_time_minutes} min read
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#123C32] leading-snug">
                      {featured.title}
                    </h3>
                    <p className="text-sm text-[#66756F] leading-relaxed">
                      {featured.excerpt}
                    </p>
                  </div>
                </div>
                <div className="px-7 pb-7 flex items-center justify-between text-xs">
                  <span className="text-[#66756F]">{featured.author_name}</span>
                  <Link
                    href={`/blog/${featured.slug}`}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#123C32] hover:text-[#23856D]"
                  >
                    <span>Read More</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            )}

            {/* Recent Articles */}
            <div className="lg:col-span-6 space-y-5">
              {recent.map((post) => (
                <article
                  key={post.id}
                  className="p-5 rounded-2xl bg-white border border-[#123C32]/12 flex flex-col sm:flex-row gap-5 items-center group"
                >
                  <div className="relative w-full sm:w-40 h-36 sm:h-32 rounded-xl overflow-hidden shrink-0">
                    <Image
                      src={post.cover_image_url}
                      alt={post.cover_image_alt}
                      fill
                      sizes="160px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-2.5 text-[11px] text-[#66756F]">
                      <span className="font-semibold uppercase tracking-wider text-[#23856D]">
                        {post.category}
                      </span>
                      <span>•</span>
                      <span>{post.reading_time_minutes} min read</span>
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-[#123C32] leading-snug">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="hover:text-[#23856D] transition-colors"
                      >
                        {post.title}
                      </Link>
                    </h3>
                    <p className="text-xs text-[#66756F] line-clamp-2">
                      {post.excerpt}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 24: Frequently Asked Questions */}
      <section className="py-20 lg:py-28 bg-[#FFFFFF]">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-[0.2em] text-[#23856D] font-semibold">
              Clarity & Trust
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#123C32] mt-2">
              Frequently Asked <span className="italic-accent text-[#23856D]">Questions</span>
            </h2>
          </div>

          <div className="space-y-3">
            {faqItems.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-2xl border border-[#123C32]/12 bg-[#FAF8F1] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left font-serif text-base sm:text-lg font-semibold text-[#123C32]"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 text-[#23856D] shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 text-sm text-[#66756F] leading-relaxed">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 25: Donation Call to Action */}
      <section className="relative py-24 lg:py-32 bg-[#123C32] text-[#FAF8F1] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&w=1800&q=80"
          alt="Community unity and compassion"
          fill
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#123C32]/95 via-[#123C32]/85 to-[#172521]/90" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center space-y-6">
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
            Give Hope. Create Change.{" "}
            <span className="italic-accent text-[#E9B949]">Inspire Tomorrow.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#FAF8F1]/85 max-w-2xl mx-auto leading-relaxed">
            Every meaningful contribution has the potential to support positive
            change. Join us in building a future filled with dignity,
            opportunity and compassion.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
            <Link
              href="/donate"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#E9B949] text-[#172521] hover:bg-[#d8a738] font-semibold text-sm sm:text-base transition-colors shadow-lg"
            >
              <Heart className="h-4 w-4 fill-[#123C32] text-[#123C32]" />
              <span>Donate Now</span>
            </Link>
            <Link
              href="/causes"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/35 text-[#FAF8F1] hover:bg-white/10 font-medium text-sm sm:text-base transition-colors"
            >
              <span>Support a Cause</span>
            </Link>
            <Link
              href="/volunteer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/35 text-[#FAF8F1] hover:bg-white/10 font-medium text-sm sm:text-base transition-colors"
            >
              <span>Become a Volunteer</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Section 26: Newsletter Subscription */}
      <section className="py-16 bg-[#E9B949] text-[#172521]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-2">
              <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#123C32]">
                Newsletter
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#123C32]">
                Stay Connected With the Change.
              </h2>
              <p className="text-xs text-[#172521]/80">
                Receive thoughtful updates on initiatives, events, and community
                stories.
              </p>
            </div>
            <form
              onSubmit={handleNewsletter}
              className="lg:col-span-7 space-y-3"
            >
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  required
                  type="email"
                  placeholder="Enter your email address"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="flex-1 px-5 py-3.5 rounded-full bg-white text-sm text-[#172521] placeholder:text-[#66756F] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={newsletterState.loading}
                  className="px-7 py-3.5 rounded-full bg-[#123C32] text-[#FAF8F1] hover:bg-[#172521] font-semibold text-sm transition-colors inline-flex items-center justify-center gap-2"
                >
                  {newsletterState.loading && (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  )}
                  <span>Subscribe</span>
                </button>
              </div>
              <label className="flex items-center gap-2 text-xs text-[#172521]/85">
                <input
                  required
                  type="checkbox"
                  checked={newsletterConsent}
                  onChange={(e) => setNewsletterConsent(e.target.checked)}
                  className="accent-[#123C32]"
                />
                <span>
                  I agree to receive periodic email updates from ORYVETH.
                </span>
              </label>
              {newsletterState.message && (
                <p
                  className={`text-xs font-semibold ${
                    newsletterState.ok ? "text-[#123C32]" : "text-red-900"
                  }`}
                >
                  {newsletterState.message}
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Section 27: Contact Preview */}
      <section className="py-20 lg:py-28 bg-[#FAF8F1] bg-grain">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <p className="text-xs uppercase tracking-[0.2em] text-[#23856D] font-semibold">
                Get in Touch
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#123C32]">
                Let’s Create Something{" "}
                <span className="italic-accent text-[#23856D]">Meaningful Together.</span>
              </h2>
              <div className="space-y-4 text-sm text-[#66756F]">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-[#23856D] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-[#123C32]">Address</div>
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
                      className="hover:text-[#123C32] underline-offset-2 hover:underline"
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
                      className="hover:text-[#123C32] underline-offset-2 hover:underline"
                    >
                      {settings.contact_phone || "+91 8859262557"}
                    </a>
                  </div>
                </div>
              </div>
              {settings.google_maps_embed_url && (
                <div className="rounded-2xl overflow-hidden border border-[#123C32]/15 h-48">
                  <iframe
                    src={settings.google_maps_embed_url}
                    title="ORYVETH Office Location"
                    className="w-full h-full border-0"
                    loading="lazy"
                  />
                </div>
              )}
            </div>

            <div className="lg:col-span-7 bg-white rounded-3xl p-7 sm:p-9 border border-[#123C32]/12 shadow-sm">
              <h3 className="font-serif text-2xl font-semibold text-[#123C32] mb-5">
                Quick Contact Form
              </h3>
              {contactState.message && (
                <div
                  className={`mb-4 p-3.5 rounded-xl text-xs flex items-center gap-2 ${
                    contactState.ok
                      ? "bg-[#23856D]/12 text-[#123C32]"
                      : "bg-red-50 text-red-800"
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>{contactState.message}</span>
                </div>
              )}
              <form onSubmit={handleQuickContact} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    required
                    type="text"
                    placeholder="Full Name *"
                    value={contactForm.full_name}
                    onChange={(e) =>
                      setContactForm({
                        ...contactForm,
                        full_name: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F1] border border-[#123C32]/15 text-sm focus:border-[#23856D] focus:outline-none"
                  />
                  <input
                    required
                    type="email"
                    placeholder="Email Address *"
                    value={contactForm.email}
                    onChange={(e) =>
                      setContactForm({ ...contactForm, email: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F1] border border-[#123C32]/15 text-sm focus:border-[#23856D] focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <select
                    value={contactForm.category}
                    onChange={(e) =>
                      setContactForm({
                        ...contactForm,
                        category: e.target.value,
                      })
                    }
                    aria-label="Inquiry category"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F1] border border-[#123C32]/15 text-sm focus:border-[#23856D] focus:outline-none"
                  >
                    <option>General Inquiry</option>
                    <option>Donations</option>
                    <option>Volunteer Opportunities</option>
                    <option>Corporate CSR</option>
                    <option>Partnerships</option>
                    <option>Media Inquiries</option>
                    <option>Community Support</option>
                  </select>
                  <input
                    required
                    type="text"
                    placeholder="Subject *"
                    value={contactForm.subject}
                    onChange={(e) =>
                      setContactForm({
                        ...contactForm,
                        subject: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F1] border border-[#123C32]/15 text-sm focus:border-[#23856D] focus:outline-none"
                  />
                </div>
                <textarea
                  required
                  rows={4}
                  placeholder="Your Message *"
                  value={contactForm.message}
                  onChange={(e) =>
                    setContactForm({ ...contactForm, message: e.target.value })
                  }
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F1] border border-[#123C32]/15 text-sm focus:border-[#23856D] focus:outline-none"
                />
                <label className="flex items-start gap-2.5 text-xs text-[#66756F]">
                  <input
                    required
                    type="checkbox"
                    checked={contactForm.consent_accepted}
                    onChange={(e) =>
                      setContactForm({
                        ...contactForm,
                        consent_accepted: e.target.checked,
                      })
                    }
                    className="mt-0.5 accent-[#123C32]"
                  />
                  <span>
                    I consent to ORYVETH processing my inquiry in accordance with
                    the Privacy Policy.
                  </span>
                </label>
                <button
                  type="submit"
                  disabled={contactState.loading}
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#123C32] text-[#FAF8F1] hover:bg-[#23856D] font-semibold text-sm transition-colors"
                >
                  {contactState.loading && (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  )}
                  <span>Send Message</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
