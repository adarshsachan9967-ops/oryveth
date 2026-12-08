"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Compass, Heart, Phone } from "lucide-react";

export function MobileBottomBar() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  const items = [
    { label: "Home", href: "/", icon: Home },
    { label: "Initiatives", href: "/initiatives", icon: Compass },
    { label: "Donate", href: "/donate", icon: Heart, accent: true },
    { label: "Contact", href: "/contact-us", icon: Phone },
  ];

  return (
    <nav
      aria-label="Mobile quick actions"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FAF8F1]/95 backdrop-blur-md border-t border-[#123C32]/15 px-2 py-1.5 no-print"
    >
      <div className="grid grid-cols-4 gap-1">
        {items.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname?.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center py-1.5 rounded-xl text-[11px] font-medium transition-colors ${
                item.accent
                  ? "bg-[#E9B949] text-[#172521] font-semibold"
                  : active
                  ? "text-[#123C32] bg-[#123C32]/8 font-semibold"
                  : "text-[#66756F]"
              }`}
            >
              <Icon className="h-4 w-4 mb-0.5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
