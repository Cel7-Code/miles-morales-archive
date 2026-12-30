"use client";

import Link from "next/link";
import { useSpiderTheme } from "@/context/SpiderThemeContext";

export default function SpiderNotFound() {
  const { character, isDark } = useSpiderTheme();

  return (
    <main
      className="site-shell spider-not-found flex-1"
      data-character={character}
      data-theme={isDark ? "dark" : "light"}
    >
      <div className="relative mx-auto flex min-h-[65vh] w-full max-w-7xl flex-col items-center justify-center px-4 py-16 text-center sm:px-8 sm:py-20">
        <div className="not-found-web" aria-hidden="true">
          <svg viewBox="0 0 120 120" fill="none">
            <path
              d="M60 4V116M4 60H116M20 20L100 100M100 20L20 100M60 4L48 25L60 35L72 25L60 4ZM116 60L95 48L85 60L95 72L116 60ZM60 116L72 95L60 85L48 95L60 116ZM4 60L25 72L35 60L25 48L4 60Z"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <circle cx="60" cy="60" r="22" stroke="currentColor" />
          </svg>
        </div>

        <p className="not-found-caption mb-7">
          <span className="caption-mark" aria-hidden="true">✦</span>
          WRONG UNIVERSE // DIMENSION NOT FOUND
        </p>
        <h1 className="not-found-code" aria-label="404">
          404
        </h1>
        <h2 className="mt-4 max-w-xl text-xl font-black tracking-tight sm:text-2xl lg:text-4xl">
          Looks like you swung into an unbuilt dimension.
        </h2>
        <p className="mt-4 max-w-md text-sm leading-6 text-[var(--muted)] sm:text-base sm:leading-7">
          This page hasn&apos;t made it into the canon yet. Let&apos;s get you
          back to familiar ground.
        </p>
        <Link
          href="/"
          className="spider-btn-glitch swing-home-link group mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--foreground)] px-6 text-sm font-bold text-[var(--background)] transition duration-300 hover:-translate-y-0.5"
        >
          Swing Back Home
          <span
            aria-hidden="true"
            className="transition-transform group-hover:translate-x-1"
          >
            →
          </span>
        </Link>
        <p className="mt-12 font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--muted)]">
          {character === "miles" ? "Earth-1610 // Brooklyn, NY" : "Earth-65 // New York"}
        </p>
      </div>
    </main>
  );
}
