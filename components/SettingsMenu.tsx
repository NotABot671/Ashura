"use client";

import { useEffect, useRef, useState } from "react";
import { Moon, Settings, Sun } from "lucide-react";

export function SettingsMenu() {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  useEffect(() => {
    if (!isSettingsOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsSettingsOpen(false);
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsSettingsOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isSettingsOpen]);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("ashura-theme", next ? "dark" : "light");
  };

  return (
    <div ref={containerRef} className="relative flex items-center">
      <button
        type="button"
        onClick={() => setIsSettingsOpen((prev) => !prev)}
        aria-label="Open settings"
        aria-expanded={isSettingsOpen}
        aria-haspopup="dialog"
        className={`h-9 w-9 inline-flex items-center justify-center rounded-full border border-line bg-surface/80 backdrop-blur-md text-ink shadow-sm transition-colors hover:bg-surface-muted cursor-pointer ${
          isSettingsOpen ? "border-accent/40 bg-surface-muted" : ""
        }`}
      >
        <Settings
          className={`h-4 w-4 transition-transform duration-300 ${
            isSettingsOpen ? "rotate-45 text-accent" : "rotate-0"
          }`}
          strokeWidth={1.9}
        />
      </button>

      <div
        role="dialog"
        aria-label="Settings"
        aria-hidden={!isSettingsOpen}
        className={`absolute right-0 top-full mt-2.5 z-30 w-56 origin-top-right rounded-2xl border border-line/70 bg-gradient-to-br from-[#D9E7C3]/45 via-[#FFFFFF]/92 to-[#F39AC7]/35 dark:from-[var(--moth-olive)]/20 dark:via-[#141715]/95 dark:to-[var(--moth-magenta)]/20 p-4 shadow-2xl backdrop-blur-xl transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
          isSettingsOpen
            ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
            : "opacity-0 scale-90 -translate-y-1 pointer-events-none"
        }`}
      >
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted mb-3">
          Settings
        </p>

        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-ink leading-tight">Theme</p>
            <p className="text-xs text-muted mt-0.5">
              {dark ? "Dark mode" : "Light mode"}
            </p>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={dark}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            tabIndex={isSettingsOpen ? 0 : -1}
            onClick={toggleTheme}
            className={`group relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full border p-1 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface)] ${
              dark
                ? "bg-[var(--moth-magenta)]/40 border-[var(--moth-rose)]/40"
                : "bg-[var(--moth-sage)]/40 border-[var(--moth-olive)]/20"
            }`}
          >
            <span
              className={`flex h-5 w-5 items-center justify-center rounded-full bg-[var(--surface)] text-ink shadow-sm transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-active:w-6 ${
                dark
                  ? "translate-x-5 group-active:translate-x-4"
                  : "translate-x-0"
              }`}
            >
              {dark ? (
                <Moon className="h-3 w-3 text-[var(--moth-rose)]" strokeWidth={2.2} />
              ) : (
                <Sun className="h-3 w-3 text-[var(--moth-olive)]" strokeWidth={2.2} />
              )}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
