"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ArrowLeft,
  ArrowRight,
  MapPin,
  ZoomIn,
  Globe2,
} from "lucide-react";
import type { GalleryImage, OperatingLocation } from "@/types";

const galleryCategories = [
  "All",
  "Education",
  "Healthcare",
  "Community Welfare",
  "Environment",
  "Women Empowerment",
  "Volunteer Activities",
  "Events",
];

export function GalleryAndReachSection({
  images,
  locations,
}: {
  images: GalleryImage[];
  locations: OperatingLocation[];
}) {
  const [selectedCat, setSelectedCat] = useState("All");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [activeLoc, setActiveLoc] = useState<OperatingLocation | null>(
    locations[0] || null
  );

  const filtered =
    selectedCat === "All"
      ? images
      : images.filter((img) => img.category === selectedCat);

  const activeLightbox =
    lightboxIdx !== null ? filtered[lightboxIdx] || null : null;

  return (
    <>
      {/* Section 18: Interactive Photo Gallery */}
      <section className="py-20 lg:py-28 bg-[#FAF8F1] bg-grain">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#23856D] font-semibold">
                Visual Archive
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#123C32] mt-2">
                Interactive <span className="italic-accent text-[#23856D]">Photo Gallery</span>
              </h2>
            </div>
            <Link
              href="/gallery"
              className="text-sm font-semibold text-[#123C32] hover:text-[#23856D] border-b border-[#123C32]/30 pb-1 self-start md:self-auto"
            >
              Open Full Gallery
            </Link>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-2 mb-10">
            {galleryCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCat(cat);
                  setLightboxIdx(null);
                }}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
                  selectedCat === cat
                    ? "bg-[#123C32] text-[#FAF8F1]"
                    : "bg-white text-[#66756F] border border-[#123C32]/12 hover:text-[#123C32]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Masonry-style Grid */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
            {filtered.map((img, idx) => (
              <motion.button
                key={img.id}
                type="button"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45 }}
                onClick={() => setLightboxIdx(idx)}
                className="group relative w-full break-inside-avoid rounded-2xl overflow-hidden bg-white border border-[#123C32]/10 block text-left"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={img.image_url}
                    alt={img.alt_text}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-4">
                    <div className="text-white">
                      <span className="text-[10px] uppercase tracking-widest text-[#E9B949]">
                        {img.category}
                      </span>
                      <div className="font-serif text-base font-semibold">
                        {img.title}
                      </div>
                    </div>
                    <ZoomIn className="h-5 w-5 text-white shrink-0" />
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
          <p className="text-xs text-[#66756F] mt-6 italic">
            Note: Illustrative humanitarian photographs represent ORYVETH’s focus
            areas and do not imply depiction of actual ORYVETH beneficiaries
            unless explicitly captioned.
          </p>
        </div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {activeLightbox && lightboxIdx !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/90 z-[80] flex items-center justify-center p-4"
            >
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close lightbox"
                className="absolute top-5 right-5 p-2 rounded-full bg-white/10 text-white hover:bg-white/20"
              >
                <X className="h-6 w-6" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setLightboxIdx(
                    (lightboxIdx - 1 + filtered.length) % filtered.length
                  )
                }
                aria-label="Previous image"
                className="absolute left-4 sm:left-8 p-3 rounded-full bg-white/10 text-white hover:bg-white/20"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>

              <div className="max-w-4xl w-full space-y-4">
                <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-black">
                  <Image
                    src={activeLightbox.image_url}
                    alt={activeLightbox.alt_text}
                    fill
                    className="object-contain"
                  />
                </div>
                <div className="text-center text-white space-y-1">
                  <span className="text-xs uppercase tracking-widest text-[#E9B949]">
                    {activeLightbox.category}
                  </span>
                  <h4 className="font-serif text-xl">{activeLightbox.title}</h4>
                  <p className="text-xs text-white/75">
                    {activeLightbox.caption}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((lightboxIdx + 1) % filtered.length)
                }
                aria-label="Next image"
                className="absolute right-4 sm:right-8 p-3 rounded-full bg-white/10 text-white hover:bg-white/20"
              >
                <ArrowRight className="h-5 w-5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Section 19: Our Reach */}
      <section className="py-20 lg:py-24 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs uppercase tracking-[0.2em] text-[#23856D] font-semibold">
                Geographical Presence
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#123C32]">
                Our <span className="italic-accent text-[#23856D]">Reach</span>
              </h2>
              <p className="text-sm sm:text-base text-[#66756F] leading-relaxed">
                ORYVETH displays only verified operating locations configured
                through the Admin Panel. As community partnerships expand, each
                active district and initiative center appears on this map.
              </p>

              {locations.length === 0 ? (
                <div className="p-6 rounded-2xl bg-[#FAF8F1] border border-[#123C32]/12 space-y-2">
                  <div className="flex items-center gap-2 text-[#123C32] font-semibold text-sm">
                    <Globe2 className="h-4 w-4 text-[#23856D]" />
                    <span>Expanding Community Footprint</span>
                  </div>
                  <p className="text-xs text-[#66756F] leading-relaxed">
                    Verified operating centers and regional partner hubs will
                    appear here once published in the Admin CMS.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {locations.map((loc) => (
                    <button
                      key={loc.id}
                      type="button"
                      onClick={() => setActiveLoc(loc)}
                      className={`w-full text-left p-4 rounded-xl border transition-colors ${
                        activeLoc?.id === loc.id
                          ? "bg-[#123C32] text-[#FAF8F1] border-[#123C32]"
                          : "bg-[#FAF8F1] text-[#172521] border-[#123C32]/12"
                      }`}
                    >
                      <div className="font-semibold text-sm flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-[#E9B949]" />
                        {loc.city}, {loc.state}
                      </div>
                      <p className="text-xs opacity-80 mt-1">{loc.description}</p>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-7 relative h-80 sm:h-96 rounded-3xl bg-[#123C32] text-[#FAF8F1] overflow-hidden border border-[#123C32]/15 flex items-center justify-center p-8">
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-15"
                style={{
                  backgroundImage:
                    "radial-gradient(#E9B949 1.2px, transparent 1.2px)",
                  backgroundSize: "22px 22px",
                }}
              />
              <div className="relative z-10 text-center max-w-md space-y-3">
                <MapPin className="h-10 w-10 text-[#E9B949] mx-auto" />
                <h3 className="font-serif text-2xl font-semibold">
                  {activeLoc
                    ? `${activeLoc.city}, ${activeLoc.state}`
                    : "Verified Location Map Ready"}
                </h3>
                <p className="text-xs text-[#FAF8F1]/75 leading-relaxed">
                  {activeLoc
                    ? activeLoc.description
                    : "Add verified operating locations, state/city tags, and coordinates in the Admin Panel to activate interactive regional markers."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
