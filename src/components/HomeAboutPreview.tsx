"use client";

import Link from "next/link";
import { useSpiderTheme } from "@/context/SpiderThemeContext";

const highlights = [
  {
    title: "Sales & Ops Precision",
    description:
      "Streamlining order workflows, logistics coordination, and accurate documentation.",
  },
  {
    title: "Frontend & Web Craft",
    description:
      "Building responsive, interactive web apps with Next.js, TypeScript, and Tailwind CSS.",
  },
  {
    title: "Always Exploring",
    description:
      "Balancing analytical problem-solving by day with creative side projects by night.",
  },
];

export default function HomeAboutPreview() {
  const { transitionPhase } = useSpiderTheme();
  const isTransitioning = transitionPhase !== "idle";

  return (
    <section
      aria-labelledby="about-preview-heading"
      className="mx-auto w-full max-w-7xl px-5 pb-20 pt-8 sm:px-8 sm:pb-24 lg:px-12"
    >
      <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--muted)] shadow-sm">
        <span className="size-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
        02 // ABOUT ME
      </div>

      <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-3xl">
          <h2
            id="about-preview-heading"
            className="text-3xl font-black leading-tight tracking-[-0.045em] sm:text-4xl lg:text-5xl"
          >
            Bridging structured operations with{" "}
            <span
              className={`text-gradient${isTransitioning ? " text-glitch-burst" : ""}`}
            >
              creative web craft.
            </span>
          </h2>
          <p className="mt-4 line-clamp-3 max-w-4xl text-sm leading-7 text-[var(--muted)] sm:text-base">
            I&apos;m Marcel Wang, a Sales Administrator at PT Pelita Abadi
            Sentosa who thrives on keeping complex workflows, inventory
            tracking, and client coordination running smoothly. Outside of
            day-to-day operations, I love building interactive web experiences
            and exploring modern frontend design.
          </p>
        </div>

        <Link
          href="/about"
          className={`spider-btn-glitch group inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-5 text-sm font-bold text-white shadow-lg shadow-[var(--accent)]/20 transition hover:-translate-y-0.5 hover:shadow-xl${isTransitioning ? " button-glitch-burst" : ""}`}
        >
          Read full story
          <span
            aria-hidden="true"
            className="transition-transform group-hover:translate-x-1"
          >
            →
          </span>
        </Link>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {highlights.map((highlight, index) => (
          <article
            key={highlight.title}
            className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-sm backdrop-blur-md transition-colors hover:border-[var(--accent)] sm:p-6"
          >
            <p className="font-mono text-xs font-bold tracking-wider text-[var(--accent)]">
              0{index + 1}
            </p>
            <h3 className="mt-3 text-base font-bold tracking-tight sm:text-lg">
              {highlight.title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
              {highlight.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
