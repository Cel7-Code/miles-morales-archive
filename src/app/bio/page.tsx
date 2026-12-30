"use client";

import Image from "next/image";
import { useState } from "react";
import { useSpiderTheme, type SpiderCharacter } from "@/context/SpiderThemeContext";

type CharacterProfile = {
  fullName: string;
  dimension: string;
  city: string;
  age: string;
  role: string;
  affiliations: string;
  relationships: string;
  civilianImage: string;
  suitImage: string;
  powers: { name: string; detail: string; level: number }[];
  suits: { name: string; detail: string }[];
};

const profiles: Record<SpiderCharacter, CharacterProfile> = {
  miles: {
    fullName: "Miles Gonzalo Morales",
    dimension: "Earth-1610B",
    city: "Brooklyn, New York",
    age: "Teen; age varies with the story's timeline",
    role: "Student at Brooklyn Visions Academy; neighborhood Spider-Man",
    affiliations: "Brooklyn Visions community; Spider-allies across dimensions",
    relationships:
      "Rio and Jefferson are his parents; Ganke is a close friend. Peter B. Parker becomes an important guide, while Gwen grows into a trusted cross-dimensional bond.",
    civilianImage: "/miles-civilian.png",
    suitImage: "/miles-spidey.png",
    powers: [
      { name: "Bio-electric Venom Strike", detail: "Channels a distinct bio-electric charge into close-range attacks.", level: 94 },
      { name: "Camouflage", detail: "Blends into surroundings to evade notice and reposition.", level: 90 },
      { name: "Spider-sense", detail: "A quick warning instinct that helps him react to danger.", level: 83 },
      { name: "Agility & strength", detail: "Wall-crawling, acrobatic movement, and enhanced physical ability.", level: 88 },
    ],
    suits: [
      { name: "Brooklyn beginnings", detail: "A black-and-red suit with a bold graphic look and an unmistakably personal finish." },
      { name: "Across-era upgrade", detail: "A refined, expressive suit silhouette that keeps the red web motif while reflecting Miles's growing confidence." },
      { name: "Field gear", detail: "Web-shooters and improvised tools support a resourceful, hands-on approach." },
    ],
  },
  gwen: {
    fullName: "Gwen Stacy",
    dimension: "Earth-65",
    city: "Manhattan, New York",
    age: "Teen; age varies with the story's timeline",
    role: "Drummer with The Mary Janes; dimension-hopping hero",
    affiliations: "The Mary Janes; Spider-heroes and allies across dimensions",
    relationships:
      "George Stacy is her father. Her history with Peter Parker shapes her early choices; Miles becomes a meaningful friend and cross-dimensional connection.",
    civilianImage: "/gwen-civilian.png",
    suitImage: "/gwen-spidey.png",
    powers: [
      { name: "Balletic acrobatics", detail: "A light, rhythmic fighting style built around balance and precise movement.", level: 96 },
      { name: "Spider-sense", detail: "Fast threat awareness paired with practiced evasive reactions.", level: 88 },
      { name: "Web-slinging", detail: "Agile traversal and web-assisted control in close combat.", level: 90 },
      { name: "Dimensional navigation", detail: "Uses a dimensional watch as specialized travel gear between worlds.", level: 84 },
    ],
    suits: [
      { name: "Ghost-Spider suit", detail: "A white hood frames the graphic black-and-white suit, with vivid teal accents." },
      { name: "Movement details", detail: "Flexible lines and dance-like motion make the suit read clearly in fast, acrobatic action." },
      { name: "Dimensional watch", detail: "A key piece of equipment for managing travel across the multiverse." },
    ],
  },
};

const milestones = [
  {
    title: "Into the Spider-Verse",
    year: "2018",
    detail: "A first leap into a larger Spider-world asks each hero to find the courage to take responsibility in their own way.",
  },
  {
    title: "Across the Spider-Verse",
    year: "2023",
    detail: "A wider network of Spider-people brings new friendships, hard choices, and competing ideas about how a story should unfold.",
  },
  {
    title: "Beyond the Spider-Verse",
    year: "Next chapter",
    detail: "The next chapter is anticipated; this archive leaves room for the story to continue without guessing at unreleased events.",
  },
];

export default function BioPage() {
  const { character, isDark } = useSpiderTheme();
  const profile = profiles[character];
  const [selectedMilestone, setSelectedMilestone] = useState(0);

  return (
    <main
      className="site-shell flex-1"
      data-character={character}
      data-theme={isDark ? "dark" : "light"}
    >
      <div className="mx-auto w-full max-w-7xl px-4 pb-20 pt-10 sm:px-8 sm:pb-24 sm:pt-14 lg:px-12">
        <header className="max-w-3xl">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
            Character dossier // {profile.dimension}
          </p>
          <h1 className="mt-3 text-3xl font-black tracking-[-0.05em] sm:text-5xl">
            {profile.fullName}
          </h1>
          <p className="mt-3 text-base leading-7 text-[var(--muted)] sm:text-lg">
            Identity, abilities, gear, and defining moments for{" "}
            {character === "miles" ? "Spider-Miles" : "Ghost-Spider"}.
          </p>
        </header>

        <section className="mt-9 grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="relative min-h-[360px] overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--surface)]">
            <Image
              src={isDark ? profile.suitImage : profile.civilianImage}
              alt={`${profile.fullName} portrait`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-contain object-bottom p-4"
            />
            <span className="absolute left-4 top-4 rounded-full border border-[var(--line)] bg-[var(--background)]/85 px-3 py-2 font-mono text-[10px] font-bold tracking-wider text-[var(--accent)] backdrop-blur">
              {isDark ? "SUIT MODE" : "CIVILIAN MODE"}
            </span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              ["Universe", profile.dimension],
              ["Home city", profile.city],
              ["Age", profile.age],
              ["Role", profile.role],
              ["Affiliations", profile.affiliations],
              ["Key relationships", profile.relationships],
            ].map(([label, value]) => (
              <article key={label} className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-sm">
                <h2 className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
                  {label}
                </h2>
                <p className="mt-2 text-sm leading-6 text-[var(--foreground)]">{value}</p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="powers-heading" className="mt-14">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--cyan)]">
            Capabilities // field readout
          </p>
          <h2 id="powers-heading" className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
            Powers & combat profile
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {profile.powers.map((power, index) => (
              <article key={power.name} className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-bold">{power.name}</h3>
                    <p className="mt-1 text-sm leading-6 text-[var(--muted)]">{power.detail}</p>
                  </div>
                  <span className="font-mono text-xs font-bold text-[var(--accent)]">0{index + 1}</span>
                </div>
                <div
                  className="mt-4 h-2 overflow-hidden rounded-full bg-[var(--line)]"
                  role="meter"
                  aria-label={`${power.name} profile rating`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={power.level}
                >
                  <span
                    className="block h-full rounded-full bg-[var(--accent)]"
                    style={{ width: `${power.level}%` }}
                  />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="suit-heading" className="mt-14">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--cyan)]">
            Equipment // visual language
          </p>
          <h2 id="suit-heading" className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
            Suit evolution & gear
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {profile.suits.map((suit, index) => (
              <article key={suit.name} className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
                <span className="font-mono text-xs font-bold text-[var(--accent)]">GEAR // 0{index + 1}</span>
                <h3 className="mt-3 text-lg font-bold">{suit.name}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{suit.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="timeline-heading" className="mt-14">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--cyan)]">
            Story log // select a milestone
          </p>
          <h2 id="timeline-heading" className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
            A story still in motion
          </h2>
          <div className="mt-6 grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
            <ol className="relative grid gap-3 before:absolute before:bottom-5 before:left-[15px] before:top-5 before:w-px before:bg-[var(--line)]">
              {milestones.map((milestone, index) => (
                <li key={milestone.title} className="relative">
                  <button
                    type="button"
                    onClick={() => setSelectedMilestone(index)}
                    aria-current={selectedMilestone === index ? "step" : undefined}
                    className={`spider-btn-glitch relative flex min-h-16 w-full items-center gap-4 rounded-2xl border p-4 pl-3 text-left transition ${
                      selectedMilestone === index
                        ? "border-[var(--accent)] bg-[var(--surface)]"
                        : "border-[var(--line)] bg-[var(--background)]"
                    }`}
                  >
                    <span className={`relative z-10 grid size-7 shrink-0 place-items-center rounded-full border-2 text-[10px] font-black ${
                      selectedMilestone === index
                        ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                        : "border-[var(--line)] bg-[var(--background)] text-[var(--muted)]"
                    }`}>
                      {index + 1}
                    </span>
                    <span>
                      <span className="block text-sm font-bold">{milestone.title}</span>
                      <span className="mt-1 block font-mono text-[10px] uppercase tracking-wider text-[var(--muted)]">
                        {milestone.year}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
            <article className="min-h-40 rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-8">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
                Selected entry // {milestones[selectedMilestone].year}
              </span>
              <h3 className="mt-3 text-xl font-black">{milestones[selectedMilestone].title}</h3>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--muted)]">
                {milestones[selectedMilestone].detail}
              </p>
            </article>
          </div>
        </section>
      </div>
    </main>
  );
}
