import Link from "next/link";
import { SearchToggle } from "./SearchToggle";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar({ maxWidth = "max-w-6xl" }: { maxWidth?: string }) {
  return (
    <header className="sticky top-0 z-20 bg-parchment/90 backdrop-blur border-b border-line transition-colors">
      <div className={`${maxWidth} mx-auto px-6 h-16 flex items-center justify-between gap-3`}>
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <span className="h-8 w-8 rounded-lg bg-emerald-900 dark:bg-emerald-400 text-white dark:text-[#0b1411] flex items-center justify-center font-bold text-sm">
            A
          </span>
          <span className="text-lg font-bold tracking-tight text-ink">
            Ashura
          </span>
        </Link>

        <nav className="flex items-center gap-2.5 sm:gap-5 text-sm font-medium text-muted">
          <Link href="/#categories" className="hidden md:inline hover:text-ink transition-colors">
            Categories
          </Link>
          <Link
            href="/duas"
            className="hidden sm:inline-flex rounded-full bg-emerald-900 dark:bg-emerald-300 px-4 py-1.5 text-white dark:text-[#0b1411] font-semibold hover:opacity-90 transition-opacity"
          >
            Browse Duas
          </Link>
          <SearchToggle />
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
