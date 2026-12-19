import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createClient } from "@/utils/supabase/server";

export async function GET() {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { data, error } = await supabase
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

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ duas: data });
}
