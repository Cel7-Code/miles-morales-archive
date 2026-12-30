"use client";

import Link from "next/link";
import { useSpiderTheme } from "@/context/SpiderThemeContext";

const dimensions = [
  {
    code: "EARTH-1610B",
    name: "Brooklyn // Miles Morales",
    description: "Miles's home dimension: a busy neighborhood, school life, family ties, and the responsibility he carries as its Spider-Man.",
    signal: "Brooklyn signal",
    color: "red",
  },
  {
    code: "EARTH-65",
    name: "New York // Gwen Stacy",
    description: "Gwen's world balances her life as a drummer with the pressure of being Ghost-Spider and the complicated bond with her father.",
    signal: "Earth-65 rhythm",
    color: "pink",
  },
  {
    code: "EARTH-928",
    name: "Nueva York // Spider-Society",
    description: "A far-future city and the Spider-Society's base, bringing together Spider-people and strong opinions about how the multiverse works.",
    signal: "Society network",
    color: "cyan",
  },
  {
    code: "EARTH-50101",
    name: "Mumbattan // Pavitr Prabhakar",
    description: "A vibrant city dimension where Pavitr's Spider-hero story intersects with Miles and Gwen's travels.",
    signal: "Mumbattan route",
    color: "pink",
  },
  {
    code: "EARTH-138",
    name: "Punk's world // Hobie Brown",
    description: "Hobie Brown brings an independent streak, sharp humor, and a punk-rock challenge to authority and rigid systems.",
    signal: "Anarchic frequency",
    color: "red",
  },
];

const watchSteps = [
  "A dimensional watch identifies and stabilizes travel between universes.",
  "Different dimensions have different visual and physical signatures; a traveler needs the right equipment to navigate them.",
  "The device opens a route, but it does not decide what a hero should do after arriving.",
];

export default function MultiversePage() {
  const { character, isDark } = useSpiderTheme();

  return (
    <main
      className="site-shell flex-1"
      data-character={character}
      data-theme={isDark ? "dark" : "light"}
    >
      <div className="mx-auto w-full max-w-7xl px-4 pb-20 pt-10 sm:px-8 sm:pb-24 sm:pt-14 lg:px-12">
        <header className="max-w-3xl">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
            Multiverse field guide // dimensions & lore
          </p>
          <h1 className="mt-3 text-3xl font-black tracking-[-0.05em] sm:text-5xl">
            Many worlds. Many ways forward.
          </h1>
          <p className="mt-3 text-base leading-7 text-[var(--muted)] sm:text-lg">
            A quick map of the dimensions, the people who move between them, and
            the question at the heart of every canon rule: who gets to choose?
          </p>
        </header>

        <section aria-labelledby="dimension-map-heading" className="mt-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--cyan)]">
                Five signals // selected coordinates
              </p>
              <h2 id="dimension-map-heading" className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
                Dimension map
              </h2>
            </div>
            <span className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-2 font-mono text-[10px] font-bold text-[var(--accent)]">
              ACTIVE FOCUS: {character === "miles" ? "EARTH-1610B" : "EARTH-65"}
            </span>
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {dimensions.map((dimension, index) => (
              <article
                key={dimension.code}
                className="dimension-card relative overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-sm sm:p-6"
                data-coordinate={dimension.color}
              >
                <span className="font-mono text-[10px] font-black tracking-[0.18em] text-[var(--accent)]">
                  {dimension.code}
                </span>
                <h3 className="mt-3 text-lg font-black tracking-tight">{dimension.name}</h3>
                <p className="mt-3 min-h-20 text-sm leading-6 text-[var(--muted)]">
                  {dimension.description}
                </p>
                <div className="mt-5 flex items-center justify-between gap-3 border-t border-[var(--line)] pt-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--cyan)]">
                    {dimension.signal}
                  </span>
                  <span className="font-mono text-[10px] text-[var(--muted)]">0{index + 1}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="watch-heading" className="mt-14 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="soft-grid rounded-3xl border border-[var(--line)] p-6 sm:p-8">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
              Traveler equipment // guide
            </p>
            <h2 id="watch-heading" className="mt-3 text-2xl font-black tracking-tight sm:text-3xl">
              Dimensional watches
            </h2>
            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
              A watch is a bridge and a locator—not a moral compass. It helps
              Spider-people cross a boundary; responsibility still belongs to
              the person making the next choice.
            </p>
          </div>
          <ol className="grid gap-3 sm:grid-cols-3">
            {watchSteps.map((step, index) => (
              <li key={step} className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
                <span className="font-mono text-xs font-black text-[var(--accent)]">0{index + 1}{" //"}</span>
                <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{step}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="canon-heading" className="mt-14">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--cyan)]">
            Lore question // choice versus prediction
          </p>
          <h2 id="canon-heading" className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
            Canon events—and the courage to question them
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <article className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-8">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
                The model
              </span>
              <h3 className="mt-3 text-xl font-black">A pattern is not a promise.</h3>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                Spider-Society lore describes recurring losses and turning
                points as canon events. The archive treats that as an in-world
                theory—an attempt to explain patterns, not proof that every
                person&apos;s future is fixed.
              </p>
            </article>
            <article className="rounded-3xl border border-[var(--accent)]/35 bg-[var(--surface)] p-6 shadow-sm sm:p-8">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
                The counterpoint
              </span>
              <h3 className="mt-3 text-xl font-black">Write the next choice.</h3>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                Miles&apos;s and Gwen&apos;s paths show why agency matters: people can
                learn from a pattern without surrendering their ability to
                protect one another and make a different choice.
              </p>
              <Link
                href="/bio"
                className="spider-btn-glitch mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--accent)] px-4 text-xs font-bold text-white"
              >
                Follow their stories <span aria-hidden="true">→</span>
              </Link>
            </article>
          </div>
        </section>
      </div>
    </main>
  );
}
