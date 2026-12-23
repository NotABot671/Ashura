import Link from "next/link";
import { cookies } from "next/headers";
import { createClient } from "@/utils/supabase/server";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

type DuaSource = {
  source_name: string;
  reference_code: string | null;
  authenticity_grade: string;
};

type CategoryLink = {
  categories: {
    name: string;
    slug: string;
  } | null;
};

type Dua = {
  id: string;
  title: string;
  slug: string;
  arabic_text: string;
  transliteration: string | null;
  translation_en: string;
  learning_priority: number;
  memorisation_level: string;
  dua_sources: DuaSource[];
  dua_categories: CategoryLink[];
};

const PRIORITY_LABELS: Record<number, { label: string; style: string }> = {
  1: {
    label: "Essential Daily",
    style: "bg-accent/20 text-ink border-accent/40",
  },
  2: {
    label: "Recommended",
    style:
      "bg-amber-50 text-amber-900 border-amber-200 dark:bg-amber-950/60 dark:text-amber-200 dark:border-amber-800/70",
  },
  3: {
    label: "Situational",
    style: "bg-surface-muted text-ink border-line",
  },
};

export default async function DuasPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const { category, q } = await searchParams;
  const query = q?.trim().toLowerCase() ?? "";

  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const [{ data: categoriesData }, { data: duasData, error }] = await Promise.all([
    supabase
      .from("categories")
      .select("name, slug")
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
        memorisation_level,
        dua_sources (
          source_name,
          reference_code,
          authenticity_grade
        ),
        dua_categories (
          categories (
            name,
            slug
          )
        )
      `)
      .eq("is_published", true)
      .order("learning_priority", { ascending: true }),
  ]);

  const categories = (categoriesData ?? []) as { name: string; slug: string }[];
  const allDuas = (duasData ?? []) as unknown as Dua[];

  const duas = allDuas.filter((dua) => {
    const matchesCategory = category
      ? dua.dua_categories.some((link) => link.categories?.slug === category)
      : true;

    const matchesQuery = query
      ? [
          dua.title,
          dua.arabic_text,
          dua.transliteration ?? "",
          dua.translation_en,
        ]
          .join(" ")
          .toLowerCase()
          .includes(query)
      : true;

    return matchesCategory && matchesQuery;
  });

  const buildHref = (nextCategory?: string) => {
    const params = new URLSearchParams();
    if (nextCategory) params.set("category", nextCategory);
    if (query) params.set("q", q!.trim());
    const qs = params.toString();
    return qs ? `/duas?${qs}` : "/duas";
  };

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

      <Navbar maxWidth="max-w-4xl" />

      <main className="flex-1 max-w-4xl w-full mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-ink mb-2">
            Dua Library
          </h1>
          <p className="text-muted text-sm sm:text-base">
            {query
              ? `Showing results for "${q?.trim()}"`
              : "Filter by category to focus on a specific routine."}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          <Link
            href={buildHref()}
            className={`text-xs font-semibold px-3.5 py-1.5 rounded-full border transition-colors ${
              !category
                ? "bg-gradient-to-r from-[#A8D98A]/80 to-[#D9E7C3] border-[#7B8C52]/40 text-[#1C1E1B] shadow-sm dark:bg-none dark:border-[var(--moth-sage)] dark:bg-[var(--moth-olive)]/20 dark:text-[var(--ink)] dark:shadow-none"
                : "bg-surface text-muted border-line hover:text-ink hover:border-[#C97A9E]/50 hover:bg-[#F39AC7]/15 dark:hover:border-line dark:hover:bg-surface-muted"
            }`}
          >
            All
          </Link>
          {categories.map((cat) => {
            const active = category === cat.slug;
            return (
              <Link
                key={cat.slug}
                href={buildHref(cat.slug)}
                className={`text-xs font-semibold px-3.5 py-1.5 rounded-full border transition-colors ${
                  active
                    ? "bg-gradient-to-r from-[#A8D98A]/80 to-[#D9E7C3] border-[#7B8C52]/40 text-[#1C1E1B] shadow-sm dark:bg-none dark:border-[var(--moth-sage)] dark:bg-[var(--moth-olive)]/20 dark:text-[var(--ink)] dark:shadow-none"
                    : "bg-surface text-muted border-line hover:text-ink hover:border-[#C97A9E]/50 hover:bg-[#F39AC7]/15 dark:hover:border-line dark:hover:bg-surface-muted"
                }`}
              >
                {cat.name}
              </Link>
            );
          })}
        </div>

        {error && (
          <div className="rounded-xl border border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/40 p-5 text-sm text-red-900 dark:text-red-200 mb-8">
            Could not load duas right now. Please refresh.
          </div>
        )}

        {!error && duas.length === 0 && (
          <div className="rounded-2xl border border-line bg-surface p-10 text-center text-muted">
            No matching published duas found.
          </div>
        )}

        <section className="space-y-6">
          {duas.map((dua) => {
            const priority =
              PRIORITY_LABELS[dua.learning_priority] ?? PRIORITY_LABELS[2];
            const duaCats = dua.dua_categories
              .map((link) => link.categories)
              .filter((c): c is { name: string; slug: string } => c !== null);

            return (
              <article
                key={dua.id}
                className="moth-aura-card rounded-2xl border border-line backdrop-blur-md shadow-sm p-6 sm:p-8 transition-colors"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`text-xs font-medium px-2.5 py-1 rounded-full border ${priority.style}`}
                    >
                      {priority.label}
                    </span>
                    <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-surface-muted text-ink border border-line capitalize">
                      {dua.memorisation_level}
                    </span>
                  </div>

                  {duaCats.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {duaCats.map((cat) => (
                        <span
                          key={cat.slug}
                          className="text-xs text-muted bg-parchment px-2 py-0.5 rounded-md border border-line"
                        >
                          {cat.name}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <h2 className="text-2xl font-bold tracking-[-0.02em] text-ink mb-6">
                  {dua.title}
                </h2>

                <div className="rounded-xl bg-parchment border border-line px-5 py-6 mb-5">
                  <p
                    dir="rtl"
                    className="font-arabic text-2xl sm:text-3xl leading-[2.1] text-right text-ink"
                  >
                    {dua.arabic_text}
                  </p>
                </div>

                {dua.transliteration && (
                  <p className="text-sm sm:text-base italic text-accent mb-3 leading-relaxed">
                    {dua.transliteration}
                  </p>
                )}

                <p className="text-sm sm:text-base text-ink/90 leading-relaxed mb-6">
                  {dua.translation_en}
                </p>

                {dua.dua_sources.length > 0 && (
                  <div className="pt-4 border-t border-line flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
                    <span className="font-semibold text-ink">Source:</span>
                    {dua.dua_sources.map((src, idx) => (
                      <span key={idx}>
                        {src.source_name}
                        {src.reference_code ? ` ${src.reference_code}` : ""} ·{" "}
                        <span className="font-medium text-accent">
                          {src.authenticity_grade}
                        </span>
                      </span>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </section>
      </main>

      <Footer maxWidth="max-w-4xl" />
    </div>
  );
}
