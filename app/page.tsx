import { Navbar } from "@/components/Navbar";
import { ModeBanners } from "@/components/ModeBanners";
import { Footer } from "@/components/Footer";

export default function HomePage() {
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

      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-10 sm:py-16 flex flex-col justify-center">
        <section aria-labelledby="modes-heading">
          <h1
            id="modes-heading"
            className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5D7038] dark:text-[var(--moth-sage)] mb-4"
          >
            DUAS / DHIKR
          </h1>
          <ModeBanners />
        </section>
      </main>

      <Footer maxWidth="max-w-6xl" />
    </div>
  );
}
