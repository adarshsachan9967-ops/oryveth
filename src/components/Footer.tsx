"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  ArrowUpRight,
} from "lucide-react";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  YoutubeIcon,
} from "@/components/SocialIcons";
import { BrandLogo } from "@/components/BrandLogo";
import { useSite } from "@/context/SiteContext";

export function Footer() {
  const pathname = usePathname();
  const { settings } = useSite();
  const year = new Date().getFullYear();

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="relative bg-[#123C32] text-[#FAF8F1] overflow-hidden no-print pb-20 lg:pb-0">
      {/* Subtle Top Border Accent */}
      <div className="h-1 w-full bg-gradient-to-r from-[#123C32] via-[#E9B949] to-[#23856D]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Brand & Intro */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" aria-label="ORYVETH Home">
              <BrandLogo
                logoUrl={settings.logo_dark_url || settings.logo_url}
                variant="light"
                showTagline
              />
            </Link>
            <p className="text-sm leading-relaxed text-[#FAF8F1]/80 max-w-sm">
              {settings.secondary_tagline} Dedicated to advancing education,
              preventive healthcare, women empowerment, environmental
              stewardship, and compassionate community welfare.
            </p>
            <div className="flex items-center gap-3 pt-1">
              {[
                {
                  key: "facebook",
                  href: settings.social_links?.facebook,
                  icon: FacebookIcon,
                  label: "Facebook",
                },
                {
                  key: "instagram",
                  href: settings.social_links?.instagram,
                  icon: InstagramIcon,
                  label: "Instagram",
                },
                {
                  key: "linkedin",
                  href: settings.social_links?.linkedin,
                  icon: LinkedinIcon,
                  label: "LinkedIn",
                },
                {
                  key: "youtube",
                  href: settings.social_links?.youtube,
                  icon: YoutubeIcon,
                  label: "YouTube",
                },
              ].map((s) => {
                const Icon = s.icon;
                return s.href ? (
                  <a
                    key={s.key}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="h-9 w-9 rounded-full border border-white/15 flex items-center justify-center text-[#FAF8F1]/80 hover:border-[#E9B949] hover:text-[#E9B949] transition-colors"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ) : (
                  <span
                    key={s.key}
                    title={`${s.label} link configurable in Admin`}
                    className="h-9 w-9 rounded-full border border-white/10 flex items-center justify-center text-[#FAF8F1]/35 cursor-default"
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                );
              })}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-serif text-base font-semibold text-[#E9B949]">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF8F1]/80">
              {[
                { label: "About Us", href: "/about-us" },
                { label: "Our Story", href: "/our-story" },
                { label: "Vision & Mission", href: "/vision-mission" },
                { label: "Our Impact", href: "/our-impact" },
                { label: "Transparency", href: "/transparency" },
                { label: "Annual Reports", href: "/annual-reports" },
                { label: "News & Blog", href: "/blog" },
                { label: "FAQs", href: "/faq" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-[#E9B949] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Initiatives */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-serif text-base font-semibold text-[#E9B949]">
              Our Initiatives
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF8F1]/80">
              {[
                { label: "Education", href: "/initiatives/education" },
                { label: "Healthcare", href: "/initiatives/healthcare" },
                {
                  label: "Women Empowerment",
                  href: "/initiatives/women-empowerment",
                },
                { label: "Food Relief", href: "/initiatives/food-relief" },
                { label: "Environment", href: "/initiatives/environment" },
                {
                  label: "Rural Development",
                  href: "/initiatives/rural-development",
                },
                { label: "Elderly Care", href: "/initiatives/elderly-care" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-[#E9B949] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Get Involved */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-serif text-base font-semibold text-[#E9B949]">
              Get Involved
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF8F1]/80">
              {[
                { label: "Donate Now", href: "/donate" },
                { label: "Support a Cause", href: "/causes" },
                { label: "Become a Volunteer", href: "/volunteer" },
                { label: "Partner With Us", href: "/partner-with-us" },
                { label: "Corporate CSR", href: "/corporate-csr" },
                { label: "Stories of Hope", href: "/stories-of-hope" },
                { label: "Upcoming Events", href: "/events" },
                { label: "Photo Gallery", href: "/gallery" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-[#E9B949] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Contact Information */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-serif text-base font-semibold text-[#E9B949]">
              Contact Us
            </h3>
            <ul className="space-y-3 text-sm text-[#FAF8F1]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#E9B949] shrink-0 mt-0.5" />
                <span>
                  {settings.office_address ||
                    "Registered office address configurable via Admin Panel."}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-[#E9B949] shrink-0 mt-0.5" />
                {settings.contact_email ? (
                  <a
                    href={`mailto:${settings.contact_email}`}
                    className="hover:text-[#E9B949] break-all"
                  >
                    {settings.contact_email}
                  </a>
                ) : (
                  <Link href="/contact-us" className="hover:text-[#E9B949]">
                    Use Contact Form
                  </Link>
                )}
              </li>
              {settings.contact_phone && (
                <li className="flex items-start gap-2.5">
                  <Phone className="h-4 w-4 text-[#E9B949] shrink-0 mt-0.5" />
                  <a
                    href={`tel:${settings.contact_phone}`}
                    className="hover:text-[#E9B949]"
                  >
                    {settings.contact_phone}
                  </a>
                </li>
              )}
              {settings.working_hours && (
                <li className="flex items-start gap-2.5">
                  <Clock className="h-4 w-4 text-[#E9B949] shrink-0 mt-0.5" />
                  <span>{settings.working_hours}</span>
                </li>
              )}
            </ul>
            <Link
              href="/contact-us"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#E9B949] hover:underline pt-1"
            >
              Send an Inquiry <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 pt-8 border-t border-white/15 flex flex-col lg:flex-row items-center justify-between gap-4 text-xs text-[#FAF8F1]/70">
          <p>© {year} ORYVETH. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link href="/privacy-policy" className="hover:text-[#E9B949]">
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="hover:text-[#E9B949]"
            >
              Terms & Conditions
            </Link>
            <Link
              href="/donation-refund-policy"
              className="hover:text-[#E9B949]"
            >
              Donation Refund Policy
            </Link>
            <Link href="/cookie-policy" className="hover:text-[#E9B949]">
              Cookie Policy
            </Link>
            <Link href="/disclaimer" className="hover:text-[#E9B949]">
              Disclaimer
            </Link>
            <Link href="/accessibility" className="hover:text-[#E9B949]">
              Accessibility Statement
            </Link>
            <Link href="/sitemap" className="hover:text-[#E9B949]">
              Sitemap
            </Link>
          </div>
        </div>
      </div>

      {/* Oversized Low-Opacity Wordmark Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none w-full overflow-hidden flex justify-center -mb-6 sm:-mb-10"
      >
        <span className="font-serif font-bold tracking-[0.18em] text-[18vw] leading-none text-white/[0.04]">
          ORYVETH
        </span>
      </div>
    </footer>
  );
}
