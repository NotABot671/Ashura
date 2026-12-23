import Link from "next/link";
import Image from "next/image";

const EXPLORE_LINKS = [
  { label: "Premise", href: "/about" },
  { label: "Campaign", href: "/learn" },
  { label: "Library", href: "/duas" },
];

const INFO_LINKS = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

export function Footer({ maxWidth = "max-w-6xl" }: { maxWidth?: string }) {
  return (
    <footer className="border-t border-line bg-parchment transition-colors">
      <div className={`${maxWidth} mx-auto px-6 py-8 sm:py-10`}>
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-8">
          {/* Brand column */}
          <div>
            <Link
              href="/"
              className="inline-flex items-center hover:opacity-90 transition-opacity"
            >
              <Image
                src="/logo-dark.png"
                alt="Ashura"
                width={180}
                height={48}
                className="block h-8 w-auto object-contain dark:hidden"
              />
              <Image
                src="/logo-light.png"
                alt="Ashura"
                width={180}
                height={48}
                className="hidden h-8 w-auto object-contain dark:block"
              />
            </Link>
            <p className="mt-1.5 text-xs text-muted max-w-xs leading-relaxed">
              Verified Islamic supplications for daily remembrance.
            </p>
            <p className="mt-3 text-xs text-muted">
              © 2026 Ashura. All rights reserved.
            </p>
          </div>

          {/* Link groups */}
          <div className="flex gap-12 sm:gap-14">
            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink mb-2.5">
                Explore
              </h3>
              <ul className="space-y-1.5 text-xs">
                {EXPLORE_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-muted hover:text-ink transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink mb-2.5">
                Info
              </h3>
              <ul className="space-y-1.5 text-xs">
                {INFO_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-muted hover:text-ink transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-5 border-t border-line flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 text-xs text-muted">
          <span>
            All duas are sourced from verified Quran and Hadith collections.
          </span>
          <span>Verified sources · Structured learning</span>
        </div>
      </div>
    </footer>
  );
}
