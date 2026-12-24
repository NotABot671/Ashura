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

        <section aria-labelledby="quran-heading" className="mt-12 sm:mt-16">
          <h2
            id="quran-heading"
            className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5D7038] dark:text-[var(--moth-sage)] mb-4"
          >
            QURAN
          </h2>
          <div className="rounded-2xl bg-black/[0.02] dark:bg-white/[0.02] border border-line dark:border-white/10 backdrop-blur-md p-3 sm:p-4 overflow-hidden">
            <div className="relative flex flex-col items-center justify-center text-center px-6 py-20 sm:py-24 rounded-xl border text-ink backdrop-blur-md bg-gradient-to-br from-[#D9E7C3]/90 via-[#FAF5F7] to-[#F39AC7]/60 border-[#C97A9E]/40 dark:from-[var(--moth-olive)]/20 dark:via-[var(--surface)] dark:to-[var(--moth-magenta)]/25 dark:border-[var(--moth-rose)]/30">
              <h3 className="text-xl md:text-2xl font-bold tracking-[0.12em] whitespace-nowrap text-ink">
                COMING SOON
              </h3>
              <span
                aria-hidden="true"
                className="h-px w-10 bg-gradient-to-r from-[var(--moth-olive)] to-[var(--moth-rose)] mt-3 opacity-70"
              />
            </div>
          </div>
        </section>
      </main>

      <Footer maxWidth="max-w-6xl" />
    </div>
  );
}
