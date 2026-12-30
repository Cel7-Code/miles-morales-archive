"use client";

import { useEffect, useState } from "react";
import {
  useSpiderTheme,
  type SpiderCharacter,
} from "@/context/SpiderThemeContext";

export default function FloatingThemeDock() {
  const {
    character,
    isDark,
    isTransitioning,
    transitionPhase,
    setCharacter,
    toggleTheme,
  } = useSpiderTheme();
  const [isVisible, setIsVisible] = useState(false);
  const themeContrastClasses = isDark
    ? "border-white/20 bg-white/5 text-white hover:bg-white/10"
    : "border-zinc-900/15 bg-zinc-900/5 text-zinc-900 hover:bg-zinc-900/10";

  useEffect(() => {
    const updateVisibility = () => {
      setIsVisible(window.scrollY > 80);
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateVisibility);
    };
  }, []);

  return (
    <div
      aria-hidden={!isVisible}
      className={`floating-theme-dock fixed bottom-4 right-4 z-40 transition-all duration-300 ease-out sm:bottom-6 sm:right-6 ${
        isVisible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
      data-character={character}
      data-theme={isDark ? "dark" : "light"}
    >
      <div className="floating-theme-dock__panel inline-flex items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-2 shadow-lg backdrop-blur-xl sm:px-4 sm:py-2.5">
        <div
          aria-label="Spider-Verse character"
          className="character-toggle inline-flex items-center rounded-full border border-[var(--line)] bg-[var(--surface)] p-1 shadow-sm"
          role="group"
        >
          {(["miles", "gwen"] as const).map((option: SpiderCharacter) => (
            <button
              key={option}
              type="button"
              onClick={() => setCharacter(option)}
              disabled={!isVisible || isTransitioning}
              aria-pressed={character === option}
              className={`spider-btn-glitch character-toggle-option min-h-11 rounded-full px-2 text-xs font-semibold capitalize transition-colors disabled:cursor-wait sm:px-3 sm:text-sm${transitionPhase !== "idle" && character === option ? " button-glitch-burst" : ""}`}
            >
              {option === "miles" ? "Miles" : "Gwen"}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={toggleTheme}
          disabled={!isVisible || isTransitioning}
          aria-label={`Switch to ${isDark ? "Light" : "Dark"} Mode`}
          aria-pressed={isDark}
          aria-busy={isTransitioning}
          className={`spider-btn-glitch theme-toggle inline-flex min-h-11 items-center gap-2 rounded-full border px-2.5 text-xs font-semibold shadow-sm transition hover:border-[var(--accent)] hover:scale-105 disabled:cursor-wait sm:px-3.5 sm:text-sm ${themeContrastClasses}`}
        >
          <span
            aria-hidden="true"
            className={`inline-flex size-4 items-center justify-center ${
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
          <span className={isDark ? "text-white" : "text-zinc-900"}>
            {isDark ? "Light Mode" : "Dark Mode"}
          </span>
        </button>
      </div>
    </div>
  );
}
