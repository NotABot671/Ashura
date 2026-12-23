"use client";

import Link from "next/link";
import { useState } from "react";

type BannerItem = {
  id: string;
  index: string;
  title: string;
  href: string;
  description: string;
  aura: "olive" | "blend" | "orchid";
};

const BANNERS: BannerItem[] = [
  {
    id: "premise",
    index: "01",
    title: "PREMISE",
    href: "/about",
    description:
      "What Ashura is, why authentic sourcing matters, and how every dua is verified.",
    aura: "olive",
  },
  {
    id: "campaign",
    index: "02",
    title: "CAMPAIGN",
    href: "/learn",
    description:
      "Progress through levels as you memorise duas by heart and build your daily streak.",
    aura: "blend",
  },
  {
    id: "library",
    index: "03",
    title: "LIBRARY",
    href: "/duas",
    description:
      "Browse, search, and read the full collection of duas and dhikr with Arabic, transliteration, and meaning.",
    aura: "orchid",
  },
];

const AURA_STYLES = {
  olive: {
    baseSurface:
      "bg-gradient-to-br from-[var(--moth-olive)]/25 via-[var(--surface)] to-[var(--moth-sage)]/10 border-[var(--moth-sage)]/30 hover:border-[var(--moth-sage)]/60 hover:shadow-2xl",
    activeSurface:
      "bg-gradient-to-br from-[var(--moth-olive)]/35 via-[var(--surface)] to-[var(--moth-sage)]/20 border-[var(--moth-sage)]/60 shadow-2xl shadow-[var(--moth-olive)]/15",
    indexColor: "text-[var(--moth-sage)]",
    lineBase: "w-8 bg-[var(--moth-sage)]/60",
    lineActive: "w-14 bg-[var(--moth-sage)]",
    activeCue:
      "border border-[var(--moth-sage)]/60 bg-[var(--moth-olive)]/25 text-[var(--ink)] px-3.5 py-1 rounded-full",
  },
  blend: {
    baseSurface:
      "bg-gradient-to-br from-[var(--moth-olive)]/20 via-[var(--surface)] to-[var(--moth-magenta)]/25 border-[var(--moth-rose)]/30 hover:border-[var(--moth-rose)]/60 hover:shadow-2xl",
    activeSurface:
      "bg-gradient-to-br from-[var(--moth-olive)]/30 via-[var(--surface)] to-[var(--moth-magenta)]/35 border-[var(--moth-rose)]/60 shadow-2xl shadow-[var(--moth-magenta)]/15",
    indexColor: "text-[var(--ink)]",
    lineBase: "w-8 bg-gradient-to-r from-[var(--moth-rose)] to-[var(--moth-sage)]",
    lineActive: "w-14 bg-gradient-to-r from-[var(--moth-rose)] to-[var(--moth-sage)]",
    activeCue:
      "border border-[var(--moth-rose)]/55 bg-[var(--moth-magenta)]/25 text-[var(--ink)] px-3.5 py-1 rounded-full",
  },
  orchid: {
    baseSurface:
      "bg-gradient-to-br from-[var(--moth-magenta)]/25 via-[var(--surface)] to-[var(--moth-rose)]/15 border-[var(--moth-rose)]/30 hover:border-[var(--moth-rose)]/60 hover:shadow-2xl",
    activeSurface:
      "bg-gradient-to-br from-[var(--moth-magenta)]/35 via-[var(--surface)] to-[var(--moth-rose)]/25 border-[var(--moth-rose)]/60 shadow-2xl shadow-[var(--moth-magenta)]/20",
    indexColor: "text-[var(--moth-rose)]",
    lineBase: "w-8 bg-[var(--moth-rose)]/60",
    lineActive: "w-14 bg-[var(--moth-rose)]",
    activeCue:
      "border border-[var(--moth-rose)]/60 bg-[var(--moth-magenta)]/25 text-[var(--ink)] px-3.5 py-1 rounded-full",
  },
} as const;

export function ModeBanners() {
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <div
      className="rounded-2xl bg-black/[0.02] dark:bg-white/[0.02] border border-line dark:border-white/10 backdrop-blur-md p-3 sm:p-4 overflow-hidden"
      onMouseLeave={() => setActiveId(null)}
    >
      <div
        className={`flex flex-col md:flex-row gap-3 md:h-[340px] transition-[gap] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          activeId !== null ? "md:gap-0" : "md:gap-4"
        }`}
      >
        {BANNERS.map((banner) => {
          const isActive = activeId === banner.id;
          const isHidden = activeId !== null && !isActive;
          const aura = AURA_STYLES[banner.aura];

          const stateClass = isActive
            ? `md:flex-1 md:w-full md:opacity-100 md:scale-100 ${aura.activeSurface}`
            : isHidden
              ? "md:opacity-0 md:scale-95 md:w-0 md:min-w-0 md:flex-[0] md:p-0 md:m-0 md:overflow-hidden md:pointer-events-none md:border-0 border-transparent"
              : `md:flex-1 md:opacity-100 md:scale-100 ${aura.baseSurface}`;

          return (
            <Link
              key={banner.id}
              href={banner.href}
              onMouseEnter={() => setActiveId(banner.id)}
              onFocus={() => setActiveId(banner.id)}
              onBlur={() => setActiveId(null)}
              className={`group relative flex flex-col items-center justify-center text-center min-h-[200px] md:min-h-0 px-6 py-10 md:py-14 rounded-xl border text-ink backdrop-blur-md transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent ${stateClass}`}
            >
              <span
                className={`text-[11px] font-semibold tracking-[0.22em] mb-3 ${aura.indexColor}`}
              >
                {banner.index}
              </span>

              <h3 className="text-xl md:text-2xl font-bold tracking-[0.12em] whitespace-nowrap text-ink transition-colors duration-300">
                {banner.title}
              </h3>

              <span
                aria-hidden="true"
                className={`my-3 h-px transition-all duration-300 ${
                  isActive ? aura.lineActive : aura.lineBase
                }`}
              />

              <p
                className={`max-w-md text-sm sm:text-base leading-relaxed text-muted transition-all duration-500 ease-out motion-reduce:transition-none opacity-100 translate-y-0 ${
                  isActive
                    ? "md:opacity-100 md:translate-y-0 md:max-h-36 md:mt-1"
                    : "md:opacity-0 md:translate-y-3 md:max-h-0 md:overflow-hidden md:mt-0"
                }`}
              >
                {banner.description}
              </p>

              <span
                aria-hidden="true"
                className={`text-xs font-semibold tracking-wide transition-all duration-500 ease-out motion-reduce:transition-none mt-4 opacity-100 translate-y-0 ${aura.activeCue} ${
                  isActive
                    ? "md:opacity-100 md:translate-y-0 md:max-h-10 md:py-1 md:mt-4"
                    : "md:opacity-0 md:translate-y-2 md:max-h-0 md:py-0 md:border-0 md:overflow-hidden md:mt-0"
                }`}
              >
                Explore →
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
