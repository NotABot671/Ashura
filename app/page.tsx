import Link from "next/link";
import { cookies } from "next/headers";
import { createClient } from "@/utils/supabase/server";
import { Navbar } from "@/components/Navbar";

export const dynamic = "force-dynamic";

type Category = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
};

type DuaSource = {
  source_name: string;
  reference_code: string | null;
  authenticity_grade: string;
};

type FeaturedDua = {
  id: string;
  title: string;
  slug: string;
  arabic_text: string;
  transliteration: string | null;
  translation_en: string;
  learning_priority: number;
  dua_sources: DuaSource[];
};

const PRIORITY_BADGES: Record<number, string> = {
  1: "Essential Daily",
  2: "Recommended",
  3: "Situational",
};

export default async function HomePage() {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const [{ data: categoriesData, error }, { data: duasData }] =
    await Promise.all([
      supabase
        .from("categories")
        .select("id, name, slug, description")
        .order("name", { ascending: true }),
      supabase
        .from("duas")
        .select(`
          id,
          title,
          slug,
          arabic_text,
          transliteration,
          translation_en,
          learning_priority,
          dua_sources (
            source_name,
            reference_code,
            authenticity_grade
          )
        `)
        .eq("is_published", true)
        .order("learning_priority", { ascending: true }),
    ]);

  const categories = (categoriesData ?? []) as Category[];
  const duas = (duasData ?? []) as unknown as FeaturedDua[];

  // Rotate Dua of the Day based on UTC calendar day
  const dayIndex = Math.floor(Date.now() / 86_400_000);
  const duaOfTheDay = duas.length > 0 ? duas[dayIndex % duas.length] : null;
  const primarySource = duaOfTheDay?.dua_sources?.[0] ?? null;

  return (
    <div className="min-h-screen flex flex-col bg-parchment text-ink transition-colors">
      <Navbar maxWidth="max-w-6xl" />

      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-10 sm:py-16">
        {/* 2-Column Editorial Hero */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-16 sm:mb-20">
          {/* Left Column: Ayah + Headline + CTAs */}
          <div className="lg:col-span-7">
            <div className="mb-7 pb-6 border-b border-line">
              <p
                dir="rtl"
                className="font-arabic text-3xl sm:text-4xl text-accent leading-relaxed text-left"
              >
                ادْعُونِي أَسْتَجِبْ لَكُمْ
              </p>
              <p className="text-sm sm:text-base text-muted mt-1.5">
                &ldquo;Call upon Me; I will respond to you.&rdquo;{" "}
                <span className="text-xs font-medium text-ink/70 ml-1">
                  — Quran 40:60
                </span>
              </p>
            </div>

            <h1 className="text-4xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-ink mb-4">
              Discover, learn &amp; memorise authentic duas.
            </h1>
            <p className="text-base sm:text-lg text-muted leading-relaxed max-w-xl mb-8">
              Verified sources, clear Arabic script, and structured pacing for
              daily remembrance—without the clutter.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/duas"
                className="inline-flex items-center justify-center rounded-xl bg-emerald-900 dark:bg-emerald-300 px-6 py-3 text-sm font-semibold text-white dark:text-[#0b1411] hover:opacity-90 transition-opacity"
              >
                Browse Library
              </Link>
              <a
                href="#categories"
                className="inline-flex items-center justify-center rounded-xl border border-line bg-surface px-6 py-3 text-sm font-semibold text-ink hover:bg-surface-muted transition-colors"
              >
                Categories ↓
              </a>
            </div>
          </div>

          {/* Right Column: Live Dua of the Day Card */}
          <div className="lg:col-span-5">
            {duaOfTheDay ? (
              <article className="rounded-2xl bg-surface border border-line shadow-sm p-6 sm:p-7">
                <div className="flex items-center justify-between gap-2 mb-5">
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-accent">
                    Dua of the Day
                  </span>
                  <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-surface-muted text-ink border border-line">
                    {PRIORITY_BADGES[duaOfTheDay.learning_priority] ?? "Featured"}
                  </span>
                </div>

                <h2 className="text-lg font-bold tracking-[-0.015em] text-ink mb-4">
                  {duaOfTheDay.title}
                </h2>

                <div className="rounded-xl bg-parchment border border-line px-4 py-5 mb-4">
                  <p
                    dir="rtl"
                    className="font-arabic text-2xl leading-[2] text-right text-ink"
                  >
                    {duaOfTheDay.arabic_text}
                  </p>
                </div>

                {duaOfTheDay.transliteration && (
                  <p className="text-sm italic text-accent mb-2 leading-relaxed line-clamp-2">
                    {duaOfTheDay.transliteration}
                  </p>
                )}

                <p className="text-sm text-muted leading-relaxed mb-5 line-clamp-3">
                  {duaOfTheDay.translation_en}
                </p>

                <div className="pt-4 border-t border-line flex items-center justify-between gap-3 text-xs">
                  <span className="text-muted truncate">
                    {primarySource
                      ? `${primarySource.source_name}${
                          primarySource.reference_code
                            ? ` ${primarySource.reference_code}`
                            : ""
                        }`
                      : "Verified source"}
                  </span>
                  <Link
                    href="/duas"
                    className="font-semibold text-accent hover:underline shrink-0"
                  >
                    Open in library →
                  </Link>
                </div>
              </article>
            ) : (
              <div className="rounded-2xl bg-surface border border-line p-8 text-sm text-muted text-center">
                Add a published dua in Supabase to feature it here.
              </div>
            )}
          </div>
        </section>

        {/* Categories */}
        <section id="categories">
          <div className="flex items-baseline justify-between mb-5">
            <h2 className="text-xl font-bold tracking-[-0.02em] text-ink">
              Browse by category
            </h2>
            <Link
              href="/duas"
              className="text-sm font-medium text-accent hover:underline"
            >
              View full library →
            </Link>
          </div>

          {error && (
            <div className="rounded-xl border border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/40 p-5 text-sm text-red-900 dark:text-red-200">
              Could not load categories right now. Please refresh.
            </div>
          )}

          {!error && categories.length === 0 && (
            <div className="rounded-2xl border border-line bg-surface p-8 text-sm text-muted">
              No categories found yet.
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/duas?category=${encodeURIComponent(cat.slug)}`}
                className="group rounded-2xl bg-surface border border-line p-6 shadow-sm hover:border-emerald-800/50 dark:hover:border-emerald-400/50 hover:shadow-md transition-all"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-base font-bold tracking-[-0.015em] text-ink group-hover:text-accent transition-colors">
                    {cat.name}
                  </h3>
                  <span className="text-muted group-hover:text-accent transition-colors">
                    →
                  </span>
                </div>
                <p className="text-sm text-muted leading-relaxed">
                  {cat.description ?? "Explore duas in this collection."}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-line py-6 mt-14">
        <div className="max-w-6xl mx-auto px-6 flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
          <span>Ashura · Islamic Dua Learning Platform</span>
          <span>Verified sources · Structured learning</span>
        </div>
      </footer>
    </div>
  );
}
