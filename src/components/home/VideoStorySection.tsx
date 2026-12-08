"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X } from "lucide-react";
import type { VideoItem } from "@/types";

export function VideoStorySection({ video }: { video: VideoItem }) {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section className="relative py-28 lg:py-36 bg-[#172521] text-[#FAF8F1] overflow-hidden">
      <Image
        src={video.poster_url}
        alt={video.title}
        fill
        sizes="100vw"
        className="object-cover opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#123C32]/80 via-[#172521]/65 to-[#123C32]/90" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center space-y-7">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex flex-col items-center gap-6"
        >
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            aria-label="Play video story"
            className="group relative h-20 w-20 sm:h-24 sm:w-24 rounded-full bg-[#E9B949] text-[#172521] flex items-center justify-center shadow-2xl hover:scale-105 transition-transform"
          >
            <span className="absolute inset-0 rounded-full border border-[#E9B949] animate-ping opacity-30" />
            <Play className="h-8 w-8 fill-[#172521] ml-1" />
          </button>

          <p className="text-xs uppercase tracking-[0.22em] text-[#E9B949] font-semibold">
            Cinematic Story • {video.duration}
          </p>
        </motion.div>

        <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
          Change Begins <span className="italic-accent text-[#E9B949]">With Us.</span>
        </h2>

        <p className="text-base sm:text-lg text-[#FAF8F1]/85 max-w-2xl mx-auto leading-relaxed">
          {video.description}
        </p>
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/85 backdrop-blur-sm z-[80] flex items-center justify-center p-4"
          >
            <div className="relative w-full max-w-4xl bg-[#172521] rounded-2xl overflow-hidden shadow-2xl border border-white/15">
              <div className="flex items-center justify-between px-5 py-3 border-b border-white/10">
                <span className="font-serif text-base text-[#FAF8F1]">
                  {video.title}
                </span>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close video modal"
                  className="p-1.5 rounded-lg hover:bg-white/10 text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="aspect-video bg-black">
                <video
                  src={video.video_url}
                  poster={video.poster_url}
                  controls
                  playsInline
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
