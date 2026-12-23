import Link from "next/link";
import Image from "next/image";
import { SearchToggle } from "./SearchToggle";
import { SettingsMenu } from "./SettingsMenu";

export function Navbar({ maxWidth = "max-w-6xl" }: { maxWidth?: string }) {
  return (
    <header className="sticky top-0 z-20 bg-gradient-to-r from-[#D9E7C3]/55 via-[#F6F5F0]/70 to-[#F39AC7]/40 dark:bg-gradient-to-r dark:from-[var(--moth-olive)]/18 dark:via-[#0B0D0C]/70 dark:to-[var(--moth-magenta)]/20 backdrop-blur-xl transition-colors after:content-[''] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-gradient-to-r after:from-[var(--moth-sage)]/40 after:via-transparent after:to-[var(--moth-rose)]/40">
      <div className={`${maxWidth} mx-auto px-6 h-16 flex items-center justify-between gap-3`}>
        <Link href="/" className="flex items-center shrink-0">
          <Image
            src="/logo-dark.png"
            alt="Ashura"
            width={180}
            height={48}
            className="block h-9 w-auto object-contain dark:hidden"
            priority
          />
          <Image
            src="/logo-light.png"
            alt="Ashura"
            width={180}
            height={48}
            className="hidden h-9 w-auto object-contain dark:block"
            priority
          />
        </Link>

        <nav className="flex items-center gap-2.5">
          <SearchToggle />
          <SettingsMenu />
        </nav>
      </div>
    </header>
  );
}
