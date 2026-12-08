"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Phone,
  ChevronDown,
  Search,
  Menu,
  X,
  Heart,
  Globe,
  BookOpen,
  HeartPulse,
  Sparkles,
  Utensils,
  Sprout,
  Home,
  HandHeart,
  ArrowRight,
} from "lucide-react";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  YoutubeIcon,
} from "@/components/SocialIcons";
import { BrandLogo } from "@/components/BrandLogo";
import { useSite } from "@/context/SiteContext";

const aboutLinks = [
  { label: "Our Story", href: "/our-story" },
  { label: "Vision & Mission", href: "/vision-mission" },
  { label: "Founder’s Message", href: "/founders-message" },
  { label: "Board of Trustees", href: "/board-of-trustees" },
  { label: "Our Values", href: "/our-values" },
];

const initiativeLinks = [
  {
    label: "Education & Child Development",
    href: "/initiatives/education",
    desc: "Learning spaces, school kits & mentorship",
    icon: BookOpen,
  },
  {
    label: "Healthcare & Wellness",
    href: "/initiatives/healthcare",
    desc: "Preventive awareness & screening camps",
    icon: HeartPulse,
  },
  {
    label: "Women Empowerment",
    href: "/initiatives/women-empowerment",
    desc: "Vocational skills & financial literacy",
    icon: Sparkles,
  },
  {
    label: "Food & Hunger Relief",
    href: "/initiatives/food-relief",
    desc: "Nutritious community meals & rations",
    icon: Utensils,
  },
  {
    label: "Environmental Sustainability",
    href: "/initiatives/environment",
    desc: "Tree plantation & water stewardship",
    icon: Sprout,
  },
  {
    label: "Rural & Community Development",
    href: "/initiatives/rural-development",
    desc: "Participatory community resilience",
    icon: Home,
  },
  {
    label: "Elderly Care",
    href: "/initiatives/elderly-care",
    desc: "Companionship & senior wellness support",
    icon: HandHeart,
  },
];

const involvedLinks = [
  { label: "Become a Volunteer", href: "/volunteer" },
  { label: "Partner With Us", href: "/partner-with-us" },
  { label: "Corporate CSR", href: "/corporate-csr" },
  { label: "Support a Cause", href: "/causes" },
];

const mediaLinks = [
  { label: "Photo Gallery", href: "/gallery" },
  { label: "Video Gallery", href: "/video-gallery" },
  { label: "News & Updates", href: "/news" },
  { label: "Events", href: "/events" },
  { label: "Blog", href: "/blog" },
];

export function Header() {
  const pathname = usePathname();
  const { lang, setLang, t, settings, setIsSearchOpen } = useSite();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [showAnnouncement, setShowAnnouncement] = useState(true);

  const isHome = pathname === "/";
  const isTransparent = isHome && !scrolled && !openMenu;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 no-print">
      {/* Dynamic Announcement Bar */}
      {settings.announcement_enabled &&
        settings.announcement_text &&
        showAnnouncement && (
          <div className="bg-[#123C32] text-[#FAF8F1] text-xs py-1.5 px-4 border-b border-white/10">
            <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
              <div className="flex-1 text-center truncate">
                {settings.announcement_link ? (
                  <Link
                    href={settings.announcement_link}
                    className="hover:text-[#E9B949] transition-colors inline-flex items-center gap-2"
                  >
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#E9B949]" />
                    <span>{settings.announcement_text}</span>
                  </Link>
                ) : (
                  <span>{settings.announcement_text}</span>
                )}
              </div>
              <button
                type="button"
                onClick={() => setShowAnnouncement(false)}
                aria-label="Dismiss announcement"
                className="text-[#FAF8F1]/70 hover:text-white p-0.5"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}

      {/* Top Information Bar */}
      <div
        className={`hidden lg:block transition-colors duration-300 text-xs ${
          isTransparent
            ? "bg-[#123C32]/65 backdrop-blur-md text-[#FAF8F1]/90 border-b border-white/10"
            : "bg-[#172521] text-[#FAF8F1]/90 border-b border-white/10"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5 text-[#E9B949]" />
              {settings.contact_email ? (
                <a
                  href={`mailto:${settings.contact_email}`}
                  className="hover:text-[#E9B949] transition-colors"
                >
                  {settings.contact_email}
                </a>
              ) : (
                <Link
                  href="/contact-us"
                  className="text-[#FAF8F1]/75 hover:text-[#E9B949] transition-colors"
                >
                  Contact via Official Form (Email configurable in Admin)
                </Link>
              )}
            </span>
            {settings.contact_phone && (
              <a
                href={`tel:${settings.contact_phone}`}
                className="inline-flex items-center gap-1.5 hover:text-[#E9B949] transition-colors"
              >
                <Phone className="h-3.5 w-3.5 text-[#E9B949]" />
                <span>{settings.contact_phone}</span>
              </a>
            )}
          </div>

          <div className="flex items-center gap-5">
            <div className="flex items-center gap-3 text-[#FAF8F1]/80">
              {settings.social_links?.facebook && (
                <a
                  href={settings.social_links.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="hover:text-[#E9B949]"
                >
                  <FacebookIcon className="h-3.5 w-3.5" />
                </a>
              )}
              {settings.social_links?.instagram && (
                <a
                  href={settings.social_links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="hover:text-[#E9B949]"
                >
                  <InstagramIcon className="h-3.5 w-3.5" />
                </a>
              )}
              {settings.social_links?.linkedin && (
                <a
                  href={settings.social_links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="hover:text-[#E9B949]"
                >
                  <LinkedinIcon className="h-3.5 w-3.5" />
                </a>
              )}
              {settings.social_links?.youtube && (
                <a
                  href={settings.social_links.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="hover:text-[#E9B949]"
                >
                  <YoutubeIcon className="h-3.5 w-3.5" />
                </a>
              )}
            </div>

            <div className="h-3.5 w-px bg-white/20" />

            <Link
              href="/volunteer"
              className="hover:text-[#E9B949] transition-colors font-medium"
            >
              {t.nav.volunteer}
            </Link>
            <Link
              href="/causes"
              className="hover:text-[#E9B949] transition-colors font-medium"
            >
              {t.nav.supportMission}
            </Link>

            <button
              type="button"
              onClick={() => setLang(lang === "en" ? "hi" : "en")}
              className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-white/20 hover:border-[#E9B949] hover:text-[#E9B949] transition-colors"
              aria-label="Switch language"
            >
              <Globe className="h-3 w-3" />
              <span>{lang === "en" ? "EN | हिं" : "हिं | EN"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <nav
        aria-label="Main Navigation"
        onMouseLeave={() => setOpenMenu(null)}
        className={`transition-all duration-300 ${
          isTransparent
            ? "bg-gradient-to-b from-[#123C32]/70 to-transparent text-[#FAF8F1]"
            : "bg-[#FAF8F1]/95 backdrop-blur-md text-[#172521] shadow-sm border-b border-[#123C32]/10"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-18 lg:h-20 flex items-center justify-between gap-4">
          <Link href="/" aria-label="ORYVETH Home">
            <BrandLogo
              logoUrl={settings.logo_url}
              variant={isTransparent ? "light" : "dark"}
            />
          </Link>

          {/* Desktop Nav Items */}
          <div className="hidden xl:flex items-center gap-6 text-sm font-medium">
            <Link
              href="/"
              className={`py-2 transition-colors hover:text-[#E9B949] ${
                pathname === "/"
                  ? isTransparent
                    ? "text-[#E9B949]"
                    : "text-[#123C32] font-semibold"
                  : ""
              }`}
            >
              {t.nav.home}
            </Link>

            {/* About Us Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("about")}
            >
              <Link
                href="/about-us"
                className={`inline-flex items-center gap-1 py-2 transition-colors hover:text-[#E9B949] ${
                  pathname?.startsWith("/about-us") ||
                  pathname?.startsWith("/our-") ||
                  pathname?.startsWith("/vision-") ||
                  pathname?.startsWith("/founders-") ||
                  pathname?.startsWith("/board-")
                    ? isTransparent
                      ? "text-[#E9B949]"
                      : "text-[#123C32] font-semibold"
                    : ""
                }`}
              >
                <span>{t.nav.about}</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </Link>
              <AnimatePresence>
                {openMenu === "about" && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.18 }}
                    className="absolute left-0 top-full w-60 bg-[#FFFFFF] text-[#172521] rounded-xl shadow-xl border border-[#123C32]/10 py-2.5 z-50"
                  >
                    {aboutLinks.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="block px-4 py-2 text-sm hover:bg-[#FAF8F1] hover:text-[#123C32] transition-colors"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Our Initiatives Mega Menu */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("initiatives")}
            >
              <Link
                href="/initiatives"
                className={`inline-flex items-center gap-1 py-2 transition-colors hover:text-[#E9B949] ${
                  pathname?.startsWith("/initiatives")
                    ? isTransparent
                      ? "text-[#E9B949]"
                      : "text-[#123C32] font-semibold"
                    : ""
                }`}
              >
                <span>{t.nav.initiatives}</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </Link>
              <AnimatePresence>
                {openMenu === "initiatives" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-1/2 -translate-x-1/2 top-full w-[640px] bg-[#FFFFFF] text-[#172521] rounded-2xl shadow-2xl border border-[#123C32]/12 p-6 z-50"
                  >
                    <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#123C32]/10">
                      <span className="text-xs uppercase tracking-widest text-[#23856D] font-semibold">
                        Seven Pillars of Social Transformation
                      </span>
                      <Link
                        href="/initiatives"
                        className="text-xs font-semibold text-[#123C32] hover:text-[#23856D] inline-flex items-center gap-1"
                      >
                        View All Initiatives
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      {initiativeLinks.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[#FAF8F1] transition-colors group"
                          >
                            <div className="h-9 w-9 rounded-lg bg-[#123C32]/8 text-[#123C32] flex items-center justify-center shrink-0 group-hover:bg-[#123C32] group-hover:text-[#E9B949] transition-colors">
                              <Icon className="h-4 w-4" />
                            </div>
                            <div>
                              <div className="text-sm font-semibold text-[#172521] group-hover:text-[#123C32]">
                                {item.label}
                              </div>
                              <div className="text-xs text-[#66756F]">
                                {item.desc}
                              </div>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/our-impact"
              className={`py-2 transition-colors hover:text-[#E9B949] ${
                pathname === "/our-impact"
                  ? isTransparent
                    ? "text-[#E9B949]"
                    : "text-[#123C32] font-semibold"
                  : ""
              }`}
            >
              {t.nav.impact}
            </Link>

            {/* Get Involved Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("involved")}
            >
              <button
                type="button"
                className="inline-flex items-center gap-1 py-2 transition-colors hover:text-[#E9B949]"
              >
                <span>{t.nav.getInvolved}</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
              <AnimatePresence>
                {openMenu === "involved" && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.18 }}
                    className="absolute left-0 top-full w-56 bg-[#FFFFFF] text-[#172521] rounded-xl shadow-xl border border-[#123C32]/10 py-2.5 z-50"
                  >
                    {involvedLinks.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="block px-4 py-2 text-sm hover:bg-[#FAF8F1] hover:text-[#123C32] transition-colors"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Media Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("media")}
            >
              <button
                type="button"
                className="inline-flex items-center gap-1 py-2 transition-colors hover:text-[#E9B949]"
              >
                <span>{t.nav.media}</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
              <AnimatePresence>
                {openMenu === "media" && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.18 }}
                    className="absolute left-0 top-full w-52 bg-[#FFFFFF] text-[#172521] rounded-xl shadow-xl border border-[#123C32]/10 py-2.5 z-50"
                  >
                    {mediaLinks.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="block px-4 py-2 text-sm hover:bg-[#FAF8F1] hover:text-[#123C32] transition-colors"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/contact-us"
              className={`py-2 transition-colors hover:text-[#E9B949] ${
                pathname === "/contact-us"
                  ? isTransparent
                    ? "text-[#E9B949]"
                    : "text-[#123C32] font-semibold"
                  : ""
              }`}
            >
              {t.nav.contact}
            </Link>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search website"
              className={`p-2 rounded-full transition-colors ${
                isTransparent
                  ? "hover:bg-white/15 text-[#FAF8F1]"
                  : "hover:bg-[#123C32]/10 text-[#123C32]"
              }`}
            >
              <Search className="h-4 w-4" />
            </button>

            <Link
              href="/donate"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E9B949] text-[#172521] hover:bg-[#d8a738] font-semibold text-sm shadow-sm transition-all duration-200 hover:-translate-y-0.5"
            >
              <Heart className="h-4 w-4 fill-[#123C32] text-[#123C32]" />
              <span>{t.nav.donateNow}</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className={`xl:hidden p-2 rounded-lg transition-colors ${
                isTransparent
                  ? "hover:bg-white/15 text-[#FAF8F1]"
                  : "hover:bg-[#123C32]/10 text-[#123C32]"
              }`}
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </nav>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-sm bg-[#FAF8F1] text-[#172521] z-50 flex flex-col shadow-2xl"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-[#123C32]/10">
                <BrandLogo logoUrl={settings.logo_url} variant="dark" />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation drawer"
                  className="p-2 rounded-lg hover:bg-[#123C32]/10"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-6 space-y-2">
                <Link
                  href="/"
                  className="block py-2.5 text-base font-medium border-b border-[#123C32]/8"
                >
                  {t.nav.home}
                </Link>

                {/* Mobile Accordions */}
                {[
                  { key: "about", title: t.nav.about, items: aboutLinks },
                  {
                    key: "initiatives",
                    title: t.nav.initiatives,
                    items: initiativeLinks,
                  },
                  {
                    key: "involved",
                    title: t.nav.getInvolved,
                    items: involvedLinks,
                  },
                  { key: "media", title: t.nav.media, items: mediaLinks },
                ].map((group) => (
                  <div key={group.key} className="border-b border-[#123C32]/8">
                    <button
                      type="button"
                      onClick={() =>
                        setMobileExpanded(
                          mobileExpanded === group.key ? null : group.key
                        )
                      }
                      className="w-full flex items-center justify-between py-2.5 text-base font-medium"
                    >
                      <span>{group.title}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${
                          mobileExpanded === group.key ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {mobileExpanded === group.key && (
                      <div className="pb-3 pl-3 space-y-1.5">
                        {group.items.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            className="block py-1.5 text-sm text-[#66756F] hover:text-[#123C32]"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}

                <Link
                  href="/our-impact"
                  className="block py-2.5 text-base font-medium border-b border-[#123C32]/8"
                >
                  {t.nav.impact}
                </Link>
                <Link
                  href="/transparency"
                  className="block py-2.5 text-base font-medium border-b border-[#123C32]/8"
                >
                  Transparency & Reports
                </Link>
                <Link
                  href="/contact-us"
                  className="block py-2.5 text-base font-medium border-b border-[#123C32]/8"
                >
                  {t.nav.contact}
                </Link>

                <div className="pt-4 flex items-center justify-between">
                  <span className="text-xs uppercase tracking-wider text-[#66756F]">
                    Language
                  </span>
                  <button
                    type="button"
                    onClick={() => setLang(lang === "en" ? "hi" : "en")}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#123C32]/20 text-xs font-semibold"
                  >
                    <Globe className="h-3.5 w-3.5" />
                    <span>{lang === "en" ? "English (Switch to हिंदी)" : "हिंदी (Switch to EN)"}</span>
                  </button>
                </div>
              </div>

              <div className="p-5 border-t border-[#123C32]/10 space-y-2.5 bg-white">
                <Link
                  href="/donate"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[#E9B949] text-[#172521] font-semibold text-sm"
                >
                  <Heart className="h-4 w-4 fill-[#123C32] text-[#123C32]" />
                  <span>{t.nav.donateNow}</span>
                </Link>
                <Link
                  href="/volunteer"
                  className="w-full inline-flex items-center justify-center py-2.5 rounded-full border border-[#123C32] text-[#123C32] font-medium text-sm"
                >
                  {t.nav.volunteer}
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
