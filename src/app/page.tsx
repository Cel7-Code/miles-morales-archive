"use client";

import Link from "next/link";
import HeroSection from "@/components/HeroSection";
import { useSpiderTheme, type SpiderCharacter } from "@/context/SpiderThemeContext";

const dossiers: Record<
  SpiderCharacter,
  { dimension: string; alias: string; abilities: string; suit: string; bonds: string }
> = {
  miles: {
    dimension: "Earth-1610B",
    alias: "Spider-Man // Spider-Miles",
    abilities: "Venom Strike · camouflage · spider-sense",
    suit: "Hand-painted black-and-red graphic suit",
    bonds: "Rio, Jefferson, Ganke, Peter B. Parker & Gwen",
  },
  gwen: {
    dimension: "Earth-65",
    alias: "Ghost-Spider // Spider-Gwen",
    abilities: "Balletic agility · spider-sense · web movement",
    suit: "White hood, ink-black panels & teal accents",
    bonds: "George Stacy, Peter Parker & Miles Morales",
  },
};

const archiveCards = [
  {
    number: "01",
    title: "Bio",
    href: "/bio",
    description: "Identity, powers, suit evolution, relationships, and story milestones.",
    label: "OPEN CHARACTER DOSSIER",
  },
  {
    number: "02",
    title: "Albums",
    href: "/albums",
    description: "Browse character portraits, suit modes, and multiverse moments.",
    label: "ENTER MOMENT ARCHIVE",
  },
  {
    number: "03",
    title: "Songs",
    href: "/songs",
    description: "Explore character mixes, soundtrack picks, and score themes.",
    label: "TUNE INTO THE SOUNDTRACK",
  },
  {
    number: "04",
    title: "Multiverse",
    href: "/multiverse",
    description: "Map dimensions, meet the Spider-Society, and question canon.",
    label: "VIEW DIMENSION MAP",
  },
];

export default function Home() {
  const { character, isDark } = useSpiderTheme();
  const dossier = dossiers[character];
  const traits = [
    ["Dimension ID", dossier.dimension],
    ["Alias", dossier.alias],
    ["Signature abilities", dossier.abilities],
    ["Suit aesthetic", dossier.suit],
    ["Mentor & bonds", dossier.bonds],
  ];

  return (
    <main
      className="site-shell flex-1"
      data-character={character}
      data-theme={isDark ? "dark" : "light"}
    >
      <HeroSection />

      <section
        aria-labelledby="dossier-strip-heading"
        className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-8 lg:px-12"
      >
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
              Field dossier // {dossier.dimension}
            </p>
            <h2 id="dossier-strip-heading" className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
              Character snapshot
            </h2>
          </div>
          <Link
            href="/bio"
            className="spider-btn-glitch inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 text-xs font-bold transition hover:border-[var(--accent)]"
          >
            Full dossier <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {traits.map(([label, value], index) => (
            <div
              key={label}
              className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 shadow-sm backdrop-blur-md"
            >
              <dt className="font-mono text-[9px] font-bold uppercase tracking-[0.15em] text-[var(--muted)]">
                0{index + 1}{" // "}{label}
              </dt>
              <dd className="mt-2 text-sm font-bold leading-5 text-[var(--foreground)]">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section
        aria-labelledby="archive-heading"
        className="mx-auto w-full max-w-7xl px-4 pb-20 sm:px-8 sm:pb-24 lg:px-12"
      >
        <div className="mb-7 max-w-2xl">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--cyan)]">
            Multiverse highlights // access points
          </p>
          <h2 id="archive-heading" className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
            Choose a world to explore.
          </h2>
          <p className="mt-3 text-sm leading-6 text-[var(--muted)] sm:text-base">
            Follow a character thread, open the visual archive, find a soundtrack
            starting point, or trace the dimensions that brought these stories together.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {archiveCards.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="archive-card spider-btn-glitch group flex min-h-56 flex-col rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-sm backdrop-blur-md transition hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-lg sm:p-6"
            >
              <span className="font-mono text-xs font-bold text-[var(--accent)]">
                {card.number}{" // ARCHIVE ENTRY"}
              </span>
              <h3 className="mt-5 text-2xl font-black tracking-tight">{card.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-[var(--muted)]">
                {card.description}
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-[10px] font-black tracking-[0.12em] text-[var(--accent)]">
                {card.label}
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
