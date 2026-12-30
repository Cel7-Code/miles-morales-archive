"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  useSpiderTheme,
  type SpiderCharacter,
} from "@/context/SpiderThemeContext";

const links = [
  { label: "Home", href: "/" },
  { label: "Bio", href: "/bio" },
  { label: "Albums", href: "/albums" },
  { label: "Songs", href: "/songs" },
  { label: "Multiverse", href: "/multiverse" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { character, isDark } = useSpiderTheme();

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsMenuOpen(false);
      }
    };

    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isMenuOpen]);

  const isActiveLink = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const navLinkClassName = (isActive: boolean) =>
    `spider-nav-link spider-btn-glitch text-sm font-medium transition-colors hover:text-[var(--foreground)]${
      isActive ? " spider-nav-link-active" : ""
    }`;

  return (
    <header
      className="glass-header relative z-50"
      data-character={character}
      data-theme={isDark ? "dark" : "light"}
    >
      <nav
        aria-label="Main navigation"
        className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-10"
      >
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-2.5"
          aria-label="Spider-Verse Archive home"
        >
          <span className="grid size-9 place-items-center rounded-xl bg-[var(--accent)] text-white shadow-sm shadow-[var(--accent)]/25 transition-transform group-hover:-rotate-6">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-6">
              <path
                d="M12 2.8v18.4M3.9 7.1l16.2 9.8M3.9 16.9l16.2-9.8M7.4 4.7l9.2 14.6M16.6 4.7 7.4 19.3"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="1.25"
              />
              <circle cx="12" cy="12" r="2.25" fill="currentColor" />
            </svg>
          </span>
          <span className={`hidden flex-col text-[10px] font-black uppercase leading-tight tracking-[0.13em] sm:flex ${isDark ? "text-white" : "text-zinc-900"}`}>
            <span>Spider-Verse</span>
            <span className="text-[var(--accent)]">{"// Archive"}</span>
          </span>
        </Link>

        <div className="hidden items-center gap-4 lg:flex xl:gap-6">
          {links.map((link) => {
            const isActive = isActiveLink(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={navLinkClassName(isActive)}
                aria-current={
                  isActive
                    ? link.href.includes("#")
                      ? "location"
                      : "page"
                    : undefined
                }
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <CharacterSwitcher />
          <ThemeSwitcher />
        </div>

        <button
          type="button"
          className="spider-btn-glitch inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--surface)] text-[var(--foreground)] shadow-sm transition hover:border-[var(--accent)] lg:hidden"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            className="size-5"
          >
            {isMenuOpen ? (
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="2"
              />
            ) : (
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="2"
              />
            )}
          </svg>
        </button>
      </nav>
      <div
        id="mobile-navigation"
        aria-hidden={!isMenuOpen}
        inert={!isMenuOpen}
        className={`mobile-nav-panel lg:hidden${isMenuOpen ? " mobile-nav-panel--open" : ""}`}
      >
        <div className="mx-auto max-w-7xl overflow-y-auto px-4 pb-4 pt-2 sm:px-6">
          <nav aria-label="Mobile navigation" className="grid gap-1">
            {links.map((link) => {
              const isActive = isActiveLink(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`${navLinkClassName(isActive)} min-h-12 w-full items-center rounded-xl px-4 py-3 text-base hover:bg-[var(--surface)]`}
                  aria-current={
                    isActive
                      ? link.href.includes("#")
                        ? "location"
                        : "page"
                      : undefined
                  }
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-3 flex flex-col gap-3 border-t border-[var(--line)] pt-4 sm:flex-row sm:items-center">
            <CharacterSwitcher className="w-full justify-center sm:w-auto" />
            <ThemeSwitcher className="w-full justify-center sm:w-auto" />
          </div>
        </div>
      </div>
    </header>
  );
}

function CharacterSwitcher({ className = "" }: { className?: string }) {
  const { character, isTransitioning, transitionPhase, setCharacter } =
    useSpiderTheme();

  return (
    <div
      aria-label="Spider-Verse character"
      className={`character-toggle inline-flex min-h-11 items-center rounded-full border border-[var(--line)] bg-[var(--surface)] p-1 shadow-sm ${className}`}
      role="group"
    >
      {(["miles", "gwen"] as const).map((option: SpiderCharacter) => (
        <button
          key={option}
          type="button"
          onClick={() => setCharacter(option)}
          disabled={isTransitioning}
          aria-pressed={character === option}
          className={`spider-btn-glitch character-toggle-option min-h-11 rounded-full px-3 text-xs font-semibold capitalize transition-colors disabled:cursor-wait${transitionPhase !== "idle" && character === option ? " button-glitch-burst" : ""}`}
        >
          {option === "miles" ? "Miles" : "Gwen"}
        </button>
      ))}
    </div>
  );
}

function ThemeSwitcher({ className = "" }: { className?: string }) {
  const { isDark, isTransitioning, toggleTheme } = useSpiderTheme();
  const contrastClasses = isDark
    ? "border-white/20 bg-white/5 text-white hover:bg-white/10"
    : "border-zinc-900/15 bg-zinc-900/5 text-zinc-900 hover:bg-zinc-900/10";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      disabled={isTransitioning}
      aria-label={`Switch to ${isDark ? "Light" : "Dark"} Mode`}
      aria-pressed={isDark}
      aria-busy={isTransitioning}
      className={`spider-btn-glitch theme-toggle inline-flex min-h-11 items-center gap-2 rounded-full border px-3 text-xs font-semibold shadow-sm transition hover:border-[var(--accent)] disabled:cursor-wait ${contrastClasses} ${className}`}
    >
      <span
        aria-hidden="true"
        className={`inline-flex size-4 shrink-0 items-center justify-center ${
          isDark ? "text-white" : "text-zinc-900"
        }`}
      >
        {isDark ? (
          <svg viewBox="0 0 24 24" fill="none" className="size-4">
            <circle cx="12" cy="12" r="3.5" fill="currentColor" />
            <path
              d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="1.8"
            />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" className="size-4">
            <path
              d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.6 8.6 0 1 0 20.2 15.1Z"
              fill="currentColor"
              stroke="currentColor"
              strokeLinejoin="round"
              strokeWidth="1.5"
            />
          </svg>
        )}
      </span>
      <span
        className={`whitespace-nowrap ${
          isDark ? "text-white" : "text-zinc-900"
        }`}
      >
        {isDark ? "Light Mode" : "Dark Mode"}
      </span>
    </button>
  );
}
