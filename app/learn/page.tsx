import Link from "next/link";
import { cookies } from "next/headers";
import { createClient } from "@/utils/supabase/server";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CampaignMap, type CampaignDua } from "@/components/CampaignMap";

export default async function LearnPage() {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { data: duasData } = await supabase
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
    .order("learning_priority", { ascending: true });

  const duas = (duasData ?? []) as unknown as CampaignDua[];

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

      <Navbar maxWidth="max-w-5xl" />

      <main className="flex-1 max-w-5xl w-full mx-auto px-6 py-8 sm:py-12">
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-ink transition-colors"
          >
            ← Back to Home
          </Link>
        </div>

        <CampaignMap duas={duas} />
      </main>

      <Footer maxWidth="max-w-5xl" />
    </div>
  );
}
