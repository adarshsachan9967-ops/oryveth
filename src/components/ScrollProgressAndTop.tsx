"use client";

import React, { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowUp } from "lucide-react";

export function ScrollProgressAndTop() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Top Scroll Progress Line */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-[#E9B949] origin-left z-[60] pointer-events-none no-print"
      />

      {/* Back to Top Button */}
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="fixed bottom-20 lg:bottom-6 right-5 z-40 h-11 w-11 rounded-full bg-[#123C32] text-[#E9B949] border border-[#E9B949]/40 shadow-lg flex items-center justify-center hover:bg-[#172521] transition-all hover:-translate-y-0.5 no-print"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}
    </>
  );
}
