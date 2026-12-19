import Link from "next/link";
import { cookies } from "next/headers";
import { createClient } from "@/utils/supabase/server";
import { Navbar } from "@/components/Navbar";

type Category = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
};

export default async function HomePage() {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { data, error } = await supabase
    .from("categories")
    .select("id, name, slug, description")
    .order("name", { ascending: true });

  const categories = (data ?? []) as Category[];

  return (
    <div className="min-h-screen flex flex-col bg-parchment text-ink transition-colors">
      <Navbar maxWidth="max-w-6xl" />

      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-8 sm:py-10">
        {/* Hero Banner Box */}
        <section className="relative overflow-hidden rounded-3xl bg-[#0d2b20] text-white border border-emerald-950 dark:border-emerald-900/60 shadow-lg mb-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-full md:w-[56%] opacity-45"
            style={{
              background:
                "radial-gradient(circle at 70% 35%, rgba(163, 217, 165, 0.22), transparent 55%), linear-gradient(90deg, #0d2b20 0%, rgba(13, 43, 32, 0.55) 38%, rgba(13, 43, 32, 0.15) 100%)",
            }}
          >
            <svg
              viewBox="0 0 600 420"
              className="h-full w-full object-cover"
              preserveAspectRatio="xMidYMid slice"
            >
              <path
                d="M90 420 V190 C90 95 165 40 235 40 C305 40 380 95 380 190 V420"
                fill="none"
                stroke="rgba(217, 242, 208, 0.22)"
                strokeWidth="26"
              />
              <path
                d="M270 420 V220 C270 140 335 90 395 90 C455 90 520 140 520 220 V420"
                fill="none"
                stroke="rgba(217, 242, 208, 0.16)"
                strokeWidth="22"
              />
              <circle
                cx="445"
                cy="115"
                r="68"
                fill="rgba(163, 217, 165, 0.12)"
              />
            </svg>
          </div>

          <div className="relative z-10 max-w-xl px-7 py-12 sm:px-12 sm:py-16">
            <div className="mb-6">
              <p
                dir="rtl"
                className="font-arabic text-3xl sm:text-4xl text-emerald-100 leading-relaxed text-left"
              >
                ادْعُونِي أَسْتَجِبْ لَكُمْ
              </p>
              <p className="text-sm text-emerald-100/85 mt-1">
                &ldquo;Call upon Me; I will respond to you.&rdquo;
              </p>
              <p className="text-xs text-emerald-200/65 mt-0.5">Quran 40:60</p>
            </div>

            <h1 className="text-4xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-white mb-4">
              Discover, learn &amp; memorise authentic duas.
            </h1>
            <p className="text-sm sm:text-base text-emerald-50/85 leading-relaxed mb-8">
              Ashura brings together Arabic text, transliteration, translation,
              and verified source references so you can build a steady daily
              practice.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/duas"
                className="inline-flex items-center justify-center rounded-full bg-[#cbe896] px-5 py-2.5 text-sm font-semibold text-[#0d2b20] hover:bg-[#d8f0ab] transition-colors"
              >
                Browse Duas
              </Link>
              <a
                href="#categories"
                className="inline-flex items-center justify-center rounded-full border border-emerald-200/35 bg-emerald-950/40 px-5 py-2.5 text-sm font-medium text-white hover:bg-emerald-950/70 transition-colors"
              >
                Explore Categories
              </a>
            </div>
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/duas?category=${encodeURIComponent(cat.slug)}`}
                className="group rounded-2xl bg-surface border border-line p-6 shadow-sm hover:border-emerald-800/50 dark:hover:border-emerald-400/50 hover:shadow-md transition-all"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-bold tracking-[-0.015em] text-ink group-hover:text-accent transition-colors">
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
