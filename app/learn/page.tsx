import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function LearnPage() {
  return (
    <div className="relative isolate min-h-screen flex flex-col text-ink transition-colors">
      {/* Ambient Elephant Hawk-Moth glow orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden -z-10"
      >
        <div className="absolute -top-32 -left-24 h-[28rem] w-[28rem] rounded-full bg-[#A8D98A]/35 blur-[110px] dark:bg-[var(--moth-olive)]/20 dark:blur-[120px]" />
        <div className="absolute -bottom-32 -right-24 h-[30rem] w-[30rem] rounded-full bg-[#F39AC7]/35 blur-[120px] dark:bg-[var(--moth-magenta)]/20 dark:blur-[130px]" />
      </div>

      <Navbar maxWidth="max-w-6xl" />

      <div className="max-w-6xl w-full mx-auto px-6 pt-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-ink transition-colors"
        >
          ← Back to Home
        </Link>
      </div>

      <main className="min-h-[calc(100vh-8rem)] flex flex-col items-center justify-center text-center px-6">
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#5D7038] dark:text-[var(--moth-sage)]">
          02 · CAMPAIGN
        </span>

        <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight text-ink mt-4">
          Coming Soon
        </h1>

        <p className="text-muted max-w-md mt-4 text-sm sm:text-base leading-relaxed">
          Structured daily learning paths and guided memorisation are on the way.
        </p>

        <div
          aria-hidden="true"
          className="h-px w-24 bg-gradient-to-r from-[var(--moth-olive)] to-[var(--moth-rose)] mt-8 opacity-70"
        />

        <Link
          href="/duas"
          className="mt-8 inline-flex items-center gap-2 rounded-full border border-line bg-[var(--surface)]/60 backdrop-blur-md px-6 py-2.5 text-sm font-medium text-ink hover:border-[var(--moth-rose)]/50 transition-colors"
        >
          Explore Library →
        </Link>
      </main>

      <Footer maxWidth="max-w-6xl" />
    </div>
  );
}
