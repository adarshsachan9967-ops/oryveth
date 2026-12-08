"use client";

import React from "react";
import Image from "next/image";

interface BrandLogoProps {
  logoUrl?: string | null;
  variant?: "dark" | "light";
  showTagline?: boolean;
  className?: string;
}

export function BrandLogo({
  logoUrl,
  variant = "dark",
  showTagline = false,
  className = "",
}: BrandLogoProps) {
  const textColor = variant === "light" ? "text-[#FAF8F1]" : "text-[#123C32]";
  const subColor = variant === "light" ? "text-[#FAF8F1]/75" : "text-[#66756F]";

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      {logoUrl ? (
        <div className="relative h-10 w-10 overflow-hidden rounded-full border border-[#E9B949]/40">
          <Image
            src={logoUrl}
            alt="ORYVETH Logo"
            fill
            className="object-contain"
          />
        </div>
      ) : (
        <svg
          width="42"
          height="42"
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="shrink-0"
        >
          {/* Outer Unity Circle */}
          <circle
            cx="24"
            cy="24"
            r="21"
            stroke={variant === "light" ? "#E9B949" : "#123C32"}
            strokeWidth="1.75"
            strokeOpacity="0.85"
          />
          {/* Hope Sun Arc */}
          <circle cx="24" cy="14" r="4" fill="#E9B949" />
          {/* Cradling Unity Hands / Leaves */}
          <path
            d="M12 27C12 21 17 18 24 24C31 18 36 21 36 27C36 33 30 37 24 37C18 37 12 33 12 27Z"
            fill={variant === "light" ? "#23856D" : "#123C32"}
            fillOpacity="0.9"
          />
          {/* Growth Sprout */}
          <path
            d="M24 36V21M24 26C21 23 18 22 16 23M24 24C27 21 30 20 32 21"
            stroke="#FAF8F1"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
      <div className="flex flex-col leading-none">
        <span
          className={`font-serif text-xl sm:text-2xl font-semibold tracking-[0.14em] ${textColor}`}
        >
          ORYVETH
        </span>
        {showTagline && (
          <span className={`text-[10px] tracking-widest uppercase mt-1 ${subColor}`}>
            Charitable Trust
          </span>
        )}
      </div>
    </div>
  );
}
