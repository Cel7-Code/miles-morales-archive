"use client";

import Image from "next/image";
import Link from "next/link";
import { useSpiderTheme } from "@/context/SpiderThemeContext";

const portraits = {
  miles: {
    civilian: "/miles-civilian.png",
    masked: "/miles-spidey.png",
  },
  gwen: {
    civilian: "/gwen-civilian.png",
    masked: "/gwen-spidey.png",
  },
};

const spotlight = {
  miles: {
    name: "Miles Morales",
    alias: "Spider-Man // Earth-1610B",
    location: "Brooklyn, New York",
    civilianBadge: "BROOKLYN VISIONS // STUDENT",
    heroBadge: "EARTH-1610B // SPIDER-MILES",
    headline: "Brooklyn-born. Beyond ordinary.",
    description:
      "A student, artist, and music lover learning to make the mask his own. Miles brings bio-electric Venom Strike, camouflage, and quick-thinking courage to every leap.",
    abilities: "Venom Strike · camouflage · spider-sense",
    suit: "Black-and-red suit with hand-painted energy",
    bond: "Rio, Jefferson, Ganke, Peter B. Parker & Gwen",
  },
  gwen: {
    name: "Gwen Stacy",
    alias: "Ghost-Spider // Earth-65",
    location: "Manhattan, New York",
    civilianBadge: "THE MARY JANES // DRUMMER",
    heroBadge: "EARTH-65 // GHOST-SPIDER",
    headline: "Find the beat. Make the leap.",
    description:
      "A drummer with a daring, balletic fighting style, Gwen moves between music, family, and dimensions with a web-slinger's precision—and a story of her own.",
    abilities: "Acrobatic agility · spider-sense · web movement",
    suit: "White hood, graphic black panels & teal accents",
    bond: "George Stacy, Peter Parker & Miles Morales",
  },
};

export default function HeroSection() {
  const { character, isDark, transitionPhase } = useSpiderTheme();
  const profile = spotlight[character];
  const image = isDark
    ? portraits[character].masked
    : portraits[character].civilian;

  return (
    <section
      id="home"
      className="mx-auto grid w-full max-w-7xl items-center gap-8 px-4 pb-14 pt-8 sm:px-8 sm:pb-20 md:gap-10 lg:min-h-[min(760px,calc(100svh-73px))] lg:grid-cols-[1.05fr_0.95fr] lg:gap-0 lg:px-12 lg:py-12"
    >
      <div className="relative z-10 order-2 max-w-2xl md:py-6 lg:order-1 lg:py-12">
        <div className="mb-6 inline-flex min-h-10 items-center gap-2.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3.5 py-2 text-[10px] font-bold tracking-[0.12em] text-[var(--muted)] shadow-sm sm:text-xs">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-[var(--accent)] opacity-40" />
            <span className="relative inline-flex size-2 rounded-full bg-[var(--accent)]" />
          </span>
          <span key={`${character}-${isDark}`} className="mode-copy">
            {isDark ? profile.heroBadge : profile.civilianBadge}
          </span>
        </div>

        <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.23em] text-[var(--muted)]">
          <span className="eyebrow-line h-px w-8" />
          {profile.alias}
        </p>
        <h1 className="max-w-[16ch] text-3xl font-black leading-[1.02] tracking-[-0.06em] sm:text-5xl lg:max-w-[13ch] lg:text-6xl">
          {profile.name}
          <span
            className={`mt-2 block text-gradient${transitionPhase === "idle" ? "" : " text-glitch-burst"}`}
          >
            {character === "miles" ? "The Brooklyn Spider" : "The Ghost-Spider"}
          </span>
        </h1>
        <h2
          key={`${character}-${isDark}-subtitle`}
          className="mode-copy mt-5 max-w-xl text-lg font-bold leading-snug tracking-tight sm:mt-6 sm:text-2xl"
        >
          {profile.headline}
        </h2>
        <p className="mt-4 max-w-lg text-sm leading-6 text-[var(--muted)] sm:text-base sm:leading-7 lg:text-lg lg:leading-8">
          {profile.description}
        </p>

        <div className="mt-7 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
          <Link
            href="/bio"
            className={`spider-btn-glitch group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 text-sm font-bold text-white shadow-lg shadow-[var(--accent)]/20 transition hover:-translate-y-0.5 hover:shadow-xl sm:w-auto${transitionPhase === "idle" ? "" : " button-glitch-burst"}`}
          >
            Open character dossier
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </Link>
          <Link
            href="/multiverse"
            className="spider-btn-glitch inline-flex min-h-12 w-full items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] px-6 text-sm font-bold transition hover:border-[var(--accent)] sm:w-auto"
          >
            Explore the multiverse
          </Link>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[var(--line)] pt-5 text-xs font-medium text-[var(--muted)]">
          <span className="font-mono text-[var(--accent)]">01 / 05</span>
          <span className="h-px w-10 bg-[var(--line)]" />
          <span>{profile.location}</span>
          <span aria-hidden="true">·</span>
          <span>{isDark ? "SUIT MODE" : "CIVILIAN MODE"}</span>
        </div>
      </div>

      <div className="relative order-1 mx-auto flex w-full max-w-[560px] items-center justify-center md:py-2 lg:order-2 lg:-mr-4 lg:py-0 xl:-mr-8">
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 aspect-square w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--line)]"
        />
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 aspect-square w-[63%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[var(--line)]"
        />
        <div className="absolute right-[5%] top-[13%] z-10 max-w-[65%] rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--muted)] shadow-sm backdrop-blur-md sm:right-[8%] sm:text-xs">
          {profile.location}
        </div>
        <div className="absolute bottom-[12%] left-[3%] z-10 flex max-w-[78%] items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2.5 text-[10px] font-semibold shadow-sm backdrop-blur-md sm:left-[5%] sm:max-w-none sm:text-xs">
          <span className="text-[var(--accent)]" aria-hidden="true">✳</span>
          <span>{profile.abilities}</span>
        </div>

        <div
          className="character-art relative size-56 max-w-full sm:size-72 md:size-80 lg:size-[420px]"
          data-character={character}
          data-theme={isDark ? "dark" : "light"}
          data-transition-phase={transitionPhase}
        >
          <svg aria-hidden="true" className="absolute h-0 w-0" focusable="false">
            <defs>
              <clipPath id="civilianOvalBustClip" clipPathUnits="objectBoundingBox">
                <path d="M 0,0 L 1,0 L 1,0.68 C 0.92,0.88 0.72,1 0.5,1 C 0.28,1 0.08,0.88 0,0.68 Z" />
              </clipPath>
            </defs>
          </svg>
          <div
            data-active="true"
            className={`avatar-portrait absolute inset-0 ${!isDark ? "avatar-portrait--civilian" : ""}`}
          >
            <Image
              key={image}
              src={image}
              alt={`${profile.name} ${isDark ? "in suit mode" : "in civilian mode"}`}
              className="object-contain object-bottom"
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 640px) 224px, (max-width: 1024px) 320px, 420px"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
