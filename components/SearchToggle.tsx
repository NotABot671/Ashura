"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

export function SearchToggle() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (open) {
      // Wait a beat so the expansion feels fluid before the cursor lands
      const timer = setTimeout(() => inputRef.current?.focus(), 120);
      return () => clearTimeout(timer);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      router.push("/duas");
    } else {
      router.push(`/duas?q=${encodeURIComponent(trimmed)}`);
    }
    setOpen(false);
  };

  return (
    <div ref={containerRef} className="relative flex items-center">
      <form
        onSubmit={handleSubmit}
        style={{
          transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className={`flex items-center overflow-hidden rounded-full border border-line bg-surface/80 backdrop-blur-md h-9 transition-all duration-500 ease-out shadow-sm ${
          open
            ? "w-48 sm:w-64 shadow-md border-emerald-800/30 dark:border-emerald-400/30"
            : "w-9 hover:bg-surface-muted"
        }`}
      >
        <button
          type="button"
          onClick={() => {
            if (!open) {
              setOpen(true);
            } else {
              inputRef.current?.focus();
            }
          }}
          aria-label="Open search"
          className="h-9 w-9 shrink-0 inline-flex items-center justify-center text-ink cursor-pointer"
        >
          <svg
            viewBox="0 0 24 24"
            className={`h-4 w-4 transition-transform duration-500 ${
              open ? "scale-90 text-accent" : "scale-100"
            }`}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
        </button>

        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search duas..."
          aria-label="Search duas"
          tabIndex={open ? 0 : -1}
          className={`w-full min-w-0 bg-transparent text-sm text-ink placeholder:text-muted focus:outline-none transition-opacity duration-300 ${
            open ? "opacity-100 delay-100 pr-1" : "opacity-0 pointer-events-none"
          }`}
        />

        <button
          type="button"
          onClick={() => {
            if (query) {
              setQuery("");
              inputRef.current?.focus();
            } else {
              setOpen(false);
            }
          }}
          aria-label={query ? "Clear search" : "Close search"}
          tabIndex={open ? 0 : -1}
          className={`h-6 w-6 mr-1.5 shrink-0 rounded-full text-muted hover:text-ink hover:bg-surface-muted text-sm flex items-center justify-center transition-all duration-300 cursor-pointer ${
            open
              ? "opacity-100 scale-100 delay-150"
              : "opacity-0 scale-75 pointer-events-none"
          }`}
        >
          ×
        </button>
      </form>
    </div>
  );
}
