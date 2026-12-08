"use client";

import React from "react";

const values = [
  "Compassion",
  "Humanity",
  "Education",
  "Equality",
  "Sustainability",
  "Empowerment",
  "Hope",
];

export function MissionStrip() {
  const repeated = [...values, ...values, ...values, ...values];

  return (
    <section
      aria-label="Core values marquee"
      className="bg-[#E9B949] text-[#172521] py-4 border-y border-[#123C32]/15 overflow-hidden"
    >
      <div className="animate-marquee items-center">
        {repeated.map((word, idx) => (
          <div key={`${word}-${idx}`} className="inline-flex items-center">
            <span className="font-serif text-lg sm:text-xl font-semibold tracking-wide px-6 uppercase">
              {word}
            </span>
            <span
              aria-hidden="true"
              className="inline-block h-2 w-2 rotate-45 bg-[#123C32]/70"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
