"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, ArrowRight, FileText, Compass, Heart } from "lucide-react";
import { useSite } from "@/context/SiteContext";

interface SearchResult {
  title: string;
  description: string;
  href: string;
  type: "Initiative" | "Article" | "Cause" | "Page";
}

export function SearchModal() {
  const { isSearchOpen, setIsSearchOpen, t } = useSite();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isSearchOpen) return;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `/api/search?q=${encodeURIComponent(query.trim())}`,
          { signal: controller.signal }
        );
        if (res.ok) {
          const data = await res.json();
          setResults(data.results || []);
        }
      } catch {
        // Ignore aborted requests
      } finally {
        setLoading(false);
      }
    }, 180);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query, isSearchOpen]);

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSearchOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[70]"
          />
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.98 }}
            role="dialog"
            aria-modal="true"
            aria-label="Site search"
            className="fixed top-16 left-1/2 -translate-x-1/2 w-[92%] max-w-2xl bg-[#FAF8F1] rounded-2xl shadow-2xl border border-[#123C32]/15 z-[80] overflow-hidden"
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-[#123C32]/10 bg-white">
              <Search className="h-5 w-5 text-[#23856D]" />
              <input
                type="search"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.common.searchPlaceholder}
                className="flex-1 bg-transparent text-[#172521] placeholder:text-[#66756F] text-sm sm:text-base focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setIsSearchOpen(false)}
                aria-label="Close search"
                className="p-1.5 rounded-lg hover:bg-[#123C32]/10 text-[#66756F]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-4 space-y-2">
              {loading ? (
                <p className="text-sm text-[#66756F] py-6 text-center">
                  Searching ORYVETH...
                </p>
              ) : results.length === 0 ? (
                <p className="text-sm text-[#66756F] py-6 text-center">
                  No matching pages found. Try &ldquo;education&rdquo;, &ldquo;volunteer&rdquo;, or &ldquo;healthcare&rdquo;.
                </p>
              ) : (
                results.map((item) => (
                  <Link
                    key={item.href + item.title}
                    href={item.href}
                    onClick={() => setIsSearchOpen(false)}
                    className="flex items-start justify-between gap-4 p-3 rounded-xl hover:bg-white border border-transparent hover:border-[#123C32]/10 transition-all group"
                  >
                    <div className="flex items-start gap-3">
                      <div className="h-8 w-8 rounded-lg bg-[#123C32]/10 text-[#123C32] flex items-center justify-center shrink-0 mt-0.5">
                        {item.type === "Initiative" ? (
                          <Compass className="h-4 w-4" />
                        ) : item.type === "Cause" ? (
                          <Heart className="h-4 w-4" />
                        ) : (
                          <FileText className="h-4 w-4" />
                        )}
                      </div>
                      <div>
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-[#23856D]">
                          {item.type}
                        </span>
                        <h4 className="text-sm font-semibold text-[#172521] group-hover:text-[#123C32]">
                          {item.title}
                        </h4>
                        <p className="text-xs text-[#66756F] line-clamp-1">
                          {item.description}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-[#66756F] group-hover:text-[#123C32] shrink-0 mt-2" />
                  </Link>
                ))
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
