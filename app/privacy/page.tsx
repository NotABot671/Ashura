import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const SECTIONS = [
  {
    title: "What we collect",
    body: "Ashura does not currently require an account or collect personal information to browse duas.",
  },
  {
    title: "Local storage",
    body: "Theme preferences (light or dark mode) and any learning progress are saved locally on your device in your browser storage and are not sent to external servers.",
  },
  {
    title: "Analytics & third parties",
    body: "Hosting and database infrastructure run on Vercel and Supabase to deliver the site and serve published duas reliably.",
  },
  {
    title: "Contact",
    body: "If you have questions about this policy, spot an issue, or would like to suggest a correction, please reach out through our project channels.",
  },
];

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-parchment text-ink transition-colors">
      <Navbar maxWidth="max-w-3xl" />

      <main className="flex-1 max-w-3xl w-full mx-auto px-6 py-10 sm:py-14">
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-ink transition-colors"
          >
            ← Back to Home
          </Link>
        </div>

        <header className="mb-8 pb-6 border-b border-line">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-ink mb-2">
            Privacy Policy
          </h1>
          <p className="text-sm text-muted">Last updated: December 2026</p>
        </header>

        <div className="rounded-2xl bg-surface border border-line divide-y divide-line">
          {SECTIONS.map((section) => (
            <section key={section.title} className="p-6 sm:p-7">
              <h2 className="text-base font-bold tracking-[-0.015em] text-ink mb-2">
                {section.title}
              </h2>
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                {section.body}
              </p>
            </section>
          ))}
        </div>
      </main>

      <Footer maxWidth="max-w-3xl" />
    </div>
  );
}
