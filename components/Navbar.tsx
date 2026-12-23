import Link from "next/link";
import Image from "next/image";
import { SearchToggle } from "./SearchToggle";
import { SettingsMenu } from "./SettingsMenu";

export function Navbar({ maxWidth = "max-w-6xl" }: { maxWidth?: string }) {
  return (
    <header className="sticky top-0 z-20 bg-parchment/90 backdrop-blur border-b border-line transition-colors">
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
