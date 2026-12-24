"use client";

import Link from "next/link";
import { useState } from "react";

type BannerItem = {
  id: string;
  index: string;
  title: string;
  href?: string;
  description: string;
  aura: "olive" | "blend" | "orchid";
};

const BANNERS: BannerItem[] = [
  {
    id: "premise",
    index: "01",
    title: "PREMISE",
    description:
      "Ashura is a quiet, distraction-free space for daily duas and dhikr drawn strictly from verified Quran and Hadith collections. Every supplication comes with Arabic, transliteration, and meaning so you can focus on remembrance without clutter or guesswork.",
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
      "bg-gradient-to-br from-[#D9E7C3] via-[#F2F6EC] to-[#A8D98A]/55 border-[#7B8C52]/35 hover:shadow-[0_18px_45px_-12px_rgba(123,140,82,0.3)] dark:from-[var(--moth-olive)]/25 dark:via-[var(--surface)] dark:to-[var(--moth-sage)]/10 dark:border-[var(--moth-sage)]/30 dark:hover:border-[var(--moth-sage)]/60 dark:hover:shadow-2xl",
    activeSurface:
      "bg-gradient-to-br from-[#D9E7C3] via-[#F2F6EC] to-[#A8D98A]/70 border-[#7B8C52]/55 shadow-[0_18px_45px_-12px_rgba(123,140,82,0.32)] dark:from-[var(--moth-olive)]/35 dark:via-[var(--surface)] dark:to-[var(--moth-sage)]/20 dark:border-[var(--moth-sage)]/60 dark:shadow-2xl dark:shadow-[var(--moth-olive)]/15",
    indexColor: "text-[#5D7038] dark:text-[var(--moth-sage)]",
    lineBase: "w-8 bg-[#5D7038]/65 dark:bg-[var(--moth-sage)]/60",
    lineActive: "w-14 bg-[#5D7038] dark:bg-[var(--moth-sage)]",
    activeCue:
      "border border-[#7B8C52]/50 bg-[#A8D98A]/45 text-[#1C1E1B] px-3.5 py-1 rounded-full dark:border-[var(--moth-sage)]/60 dark:bg-[var(--moth-olive)]/25 dark:text-[var(--ink)]",
  },
  blend: {
    baseSurface:
      "bg-gradient-to-br from-[#D9E7C3]/90 via-[#FAF5F7] to-[#F39AC7]/60 border-[#C97A9E]/40 hover:shadow-[0_18px_45px_-12px_rgba(163,59,98,0.25)] dark:from-[var(--moth-olive)]/20 dark:via-[var(--surface)] dark:to-[var(--moth-magenta)]/25 dark:border-[var(--moth-rose)]/30 dark:hover:border-[var(--moth-rose)]/60 dark:hover:shadow-2xl",
    activeSurface:
      "bg-gradient-to-br from-[#D9E7C3] via-[#FAF5F7] to-[#F39AC7]/75 border-[#C97A9E]/60 shadow-[0_18px_45px_-12px_rgba(163,59,98,0.28)] dark:from-[var(--moth-olive)]/30 dark:via-[var(--surface)] dark:to-[var(--moth-magenta)]/35 dark:border-[var(--moth-rose)]/60 dark:shadow-2xl dark:shadow-[var(--moth-magenta)]/15",
    indexColor: "text-[#8C3B62] dark:text-[var(--ink)]",
    lineBase:
      "w-8 bg-gradient-to-r from-[#8C3B62] to-[#5D7038] dark:from-[var(--moth-rose)] dark:to-[var(--moth-sage)]",
    lineActive:
      "w-14 bg-gradient-to-r from-[#8C3B62] to-[#5D7038] dark:from-[var(--moth-rose)] dark:to-[var(--moth-sage)]",
    activeCue:
      "border border-[#8C3B62]/40 bg-[#F39AC7]/35 text-[#1C1E1B] px-3.5 py-1 rounded-full dark:border-[var(--moth-rose)]/55 dark:bg-[var(--moth-magenta)]/25 dark:text-[var(--ink)]",
  },
  orchid: {
    baseSurface:
      "bg-gradient-to-br from-[#F39AC7]/55 via-[#FCF4F8] to-[#E96AAE]/35 border-[#8C3B62]/30 hover:shadow-[0_18px_45px_-12px_rgba(140,59,98,0.3)] dark:from-[var(--moth-magenta)]/25 dark:via-[var(--surface)] dark:to-[var(--moth-rose)]/15 dark:border-[var(--moth-rose)]/30 dark:hover:border-[var(--moth-rose)]/60 dark:hover:shadow-2xl",
    activeSurface:
      "bg-gradient-to-br from-[#F39AC7]/70 via-[#FCF4F8] to-[#E96AAE]/45 border-[#8C3B62]/50 shadow-[0_18px_45px_-12px_rgba(140,59,98,0.32)] dark:from-[var(--moth-magenta)]/35 dark:via-[var(--surface)] dark:to-[var(--moth-rose)]/25 dark:border-[var(--moth-rose)]/60 dark:shadow-2xl dark:shadow-[var(--moth-magenta)]/20",
    indexColor: "text-[#8C3B62] dark:text-[var(--moth-rose)]",
    lineBase: "w-8 bg-[#8C3B62]/65 dark:bg-[var(--moth-rose)]/60",
    lineActive: "w-14 bg-[#8C3B62] dark:bg-[var(--moth-rose)]",
    activeCue:
      "border border-[#8C3B62]/45 bg-[#F39AC7]/40 text-[#1C1E1B] px-3.5 py-1 rounded-full dark:border-[var(--moth-rose)]/60 dark:bg-[var(--moth-magenta)]/25 dark:text-[var(--ink)]",
  },
} as const;

export function ModeBanners() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [premiseOpen, setPremiseOpen] = useState(false);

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

          const cardClassName = `group relative flex flex-col items-center justify-center text-center min-h-[200px] md:min-h-0 px-6 py-10 md:py-14 rounded-xl border text-ink backdrop-blur-md transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent ${stateClass}`;

          if (!banner.href) {
            const showPremiseCopy = isActive || premiseOpen;
            return (
              <div
                key={banner.id}
                role="button"
                tabIndex={0}
                aria-expanded={showPremiseCopy}
                onMouseEnter={() => setActiveId(banner.id)}
                onFocus={() => setActiveId(banner.id)}
                onBlur={() => setActiveId(null)}
                onClick={() => setPremiseOpen((prev) => !prev)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setPremiseOpen((prev) => !prev);
                  }
                }}
                className={`${cardClassName} cursor-pointer`}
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
                    showPremiseCopy ? aura.lineActive : aura.lineBase
                  }`}
                />

                <p
                  className={`max-w-xl text-sm sm:text-base leading-relaxed text-muted transition-all duration-300 ease-out motion-reduce:transition-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:max-h-48 group-hover:mt-1 ${
                    showPremiseCopy
                      ? "opacity-100 translate-y-0 max-h-48 mt-1"
                      : "opacity-0 translate-y-2 max-h-0 overflow-hidden mt-0"
                  }`}
                >
                  {banner.description}
                </p>
              </div>
            );
          }

          return (
            <Link
              key={banner.id}
              href={banner.href}
              onMouseEnter={() => setActiveId(banner.id)}
              onFocus={() => setActiveId(banner.id)}
              onBlur={() => setActiveId(null)}
              className={cardClassName}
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
