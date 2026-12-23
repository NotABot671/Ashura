import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const SECTIONS = [
  {
    title: "Purpose",
    body: "Ashura is an educational platform for discovering, reading, and memorising authentic Islamic supplications.",
  },
  {
    title: "Content & sourcing",
    body: "All duas are referenced from classical Quran and Hadith collections. While we strive for accuracy, if you spot a typo in Arabic, transliteration, or translation, you are encouraged to report it so we can review and correct it.",
  },
  {
    title: "Intellectual property",
    body: "Original interface design, layout, and code belong to Ashura. Religious texts remain part of the shared Islamic tradition.",
  },
  {
    title: "Changes",
    body: "These terms may be updated from time to time as new features—such as user accounts or mobile apps—are added to the platform.",
  },
];

export default function TermsPage() {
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
            Terms of Use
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
