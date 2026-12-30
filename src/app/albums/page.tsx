"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useSpiderTheme } from "@/context/SpiderThemeContext";

type MomentCategory = "miles" | "gwen" | "duo" | "suit";

type Moment = {
  id: string;
  title: string;
  dimension: string;
  note: string;
  mood: string;
  category: MomentCategory;
  characters: ("miles" | "gwen")[];
  images: string[];
  imageAlt: string;
};

const filters: { label: string; value: "all" | MomentCategory }[] = [
  { label: "All Moments", value: "all" },
  { label: "Miles Morales", value: "miles" },
  { label: "Gwen Stacy", value: "gwen" },
  { label: "Miles & Gwen Duo", value: "duo" },
  { label: "Suit & Mask Modes", value: "suit" },
];

const moments: Moment[] = [
  {
    id: "miles-brooklyn",
    title: "Brooklyn, before the leap",
    dimension: "EARTH-1610B",
    note: "A civilian portrait for the student, son, artist, and friend behind the mask.",
    mood: "Grounded · curious · home",
    category: "miles",
    characters: ["miles"],
    images: ["/miles-civilian.png"],
    imageAlt: "Miles Morales in civilian mode",
  },
  {
    id: "miles-suit",
    title: "A suit that feels like his",
    dimension: "EARTH-1610B",
    note: "The black-and-red silhouette carries a visual language that is bold, handmade, and personal.",
    mood: "Defiant · kinetic · redline",
    category: "suit",
    characters: ["miles"],
    images: ["/miles-spidey.png"],
    imageAlt: "Miles Morales in his Spider-Man suit",
  },
  {
    id: "gwen-daylight",
    title: "Between the sets",
    dimension: "EARTH-65",
    note: "Gwen's civilian side carries the rhythm of a drummer balancing the band, family, and a double life.",
    mood: "Reflective · musical · restless",
    category: "gwen",
    characters: ["gwen"],
    images: ["/gwen-civilian.png"],
    imageAlt: "Gwen Stacy in civilian mode",
  },
  {
    id: "gwen-ghost",
    title: "Ghost-Spider in motion",
    dimension: "EARTH-65",
    note: "A graphic hood and bright accents frame a graceful, fast-moving hero silhouette.",
    mood: "Balletic · focused · fearless",
    category: "suit",
    characters: ["gwen"],
    images: ["/gwen-spidey.png"],
    imageAlt: "Gwen Stacy in her Ghost-Spider suit",
  },
  {
    id: "duo-watch",
    title: "A signal across worlds",
    dimension: "CLOCKTOWER // WILLIAMSBURG",
    note: "Two distinct worlds meet through trust, difficult conversations, and a growing friendship.",
    mood: "Connected · uncertain · hopeful",
    category: "duo",
    characters: ["miles", "gwen"],
    images: ["/miles-spidey.png", "/gwen-spidey.png"],
    imageAlt: "Miles Morales and Gwen Stacy in suit mode",
  },
  {
    id: "mumbai",
    title: "A city on the move",
    dimension: "MUMBAI // EARTH-50101",
    note: "A dimension-spanning moment reminds the heroes that every world has people worth protecting.",
    mood: "Urgent · bright · kinetic",
    category: "duo",
    characters: ["miles", "gwen"],
    images: ["/miles-civilian.png", "/gwen-civilian.png"],
    imageAlt: "Miles and Gwen portraits in a multiverse archive panel",
  },
];

function MomentArtwork({ moment }: { moment: Moment }) {
  return (
    <div className="album-art-frame relative aspect-[4/3] overflow-hidden rounded-2xl bg-[var(--background)]">
      {moment.images.length === 1 ? (
        <Image
          src={moment.images[0]}
          alt={moment.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="relative z-10 object-contain p-4"
        />
      ) : (
        <div className="relative z-10 grid h-full grid-cols-2 gap-1 p-3">
          {moment.images.map((image, index) => (
            <div key={image} className="relative min-w-0 overflow-hidden rounded-xl">
              <Image
                src={image}
                alt={`${moment.imageAlt}, ${index === 0 ? "first" : "second"} portrait`}
                fill
                sizes="(max-width: 768px) 45vw, 20vw"
                className="object-contain p-1"
              />
            </div>
          ))}
        </div>
      )}
      <span className="absolute bottom-3 left-3 z-20 rounded-full border border-[var(--line)] bg-[var(--background)]/85 px-2.5 py-1.5 font-mono text-[9px] font-bold tracking-wider text-[var(--accent)] backdrop-blur">
        {moment.dimension}
      </span>
    </div>
  );
}

export default function AlbumsPage() {
  const { character, isDark } = useSpiderTheme();
  const [filter, setFilter] = useState<(typeof filters)[number]["value"]>("all");
  const [selectedMoment, setSelectedMoment] = useState<Moment | null>(null);
  const visibleMoments =
    filter === "all"
      ? moments
      : filter === "miles" || filter === "gwen"
        ? moments.filter((moment) => moment.characters.includes(filter))
        : moments.filter((moment) => moment.category === filter);

  useEffect(() => {
    if (!selectedMoment) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedMoment(null);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [selectedMoment]);

  return (
    <main
      className="site-shell flex-1"
      data-character={character}
      data-theme={isDark ? "dark" : "light"}
    >
      <div className="mx-auto w-full max-w-7xl px-4 pb-20 pt-10 sm:px-8 sm:pb-24 sm:pt-14 lg:px-12">
        <header className="max-w-3xl">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
            Visual archive // curated moments
          </p>
          <h1 className="mt-3 text-3xl font-black tracking-[-0.05em] sm:text-5xl">
            Panels from across the web.
          </h1>
          <p className="mt-3 text-base leading-7 text-[var(--muted)] sm:text-lg">
            Portraits, suit modes, and original scene notes for Miles, Gwen, and
            the dimensions that bring their stories together.
          </p>
        </header>

        <div className="mt-8 flex gap-2 overflow-x-auto pb-2" role="group" aria-label="Filter visual archive">
          {filters.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setFilter(option.value)}
              aria-pressed={filter === option.value}
              className={`spider-btn-glitch min-h-11 shrink-0 rounded-full border px-4 text-xs font-bold transition ${
                filter === option.value
                  ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                  : "border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--foreground)]"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>

        <section aria-label="Archive moments" className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleMoments.map((moment, index) => (
            <article
              key={moment.id}
              className="overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-3 shadow-sm backdrop-blur-md"
            >
              <MomentArtwork moment={moment} />
              <div className="p-3 pt-4">
                <p className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-[var(--muted)]">
                  Archive frame // 0{index + 1}
                </p>
                <h2 className="mt-2 text-lg font-black tracking-tight">{moment.title}</h2>
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-[var(--muted)]">{moment.note}</p>
                <div className="mt-4 flex items-center justify-between gap-3">
                  <span className="text-[10px] font-bold text-[var(--accent)]">{moment.mood}</span>
                  <button
                    type="button"
                    onClick={() => setSelectedMoment(moment)}
                    className="spider-btn-glitch min-h-10 rounded-full border border-[var(--line)] px-3 text-xs font-bold transition hover:border-[var(--accent)]"
                    aria-label={`Inspect ${moment.title}`}
                  >
                    Inspect <span aria-hidden="true">↗</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>
      </div>

      {selectedMoment && (
        <div className="fixed inset-0 z-[90] grid place-items-center p-4 sm:p-8">
          <button
            type="button"
            aria-label="Close moment details"
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            onClick={() => setSelectedMoment(null)}
          />
          <article
            role="dialog"
            aria-modal="true"
            aria-labelledby="moment-dialog-title"
            className="relative z-10 grid max-h-[90vh] w-full max-w-4xl gap-5 overflow-y-auto rounded-3xl border border-white/15 bg-[var(--background)] p-4 shadow-2xl sm:grid-cols-2 sm:p-6"
          >
            <div className="min-h-64">
              <MomentArtwork moment={selectedMoment} />
            </div>
            <div className="flex flex-col justify-center py-2">
              <div className="flex items-start justify-between gap-4">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
                  {selectedMoment.dimension}
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedMoment(null)}
                  className="spider-btn-glitch grid size-10 shrink-0 place-items-center rounded-full border border-[var(--line)] text-lg"
                  aria-label="Close details"
                >
                  ×
                </button>
              </div>
              <h2 id="moment-dialog-title" className="mt-4 text-2xl font-black tracking-tight">
                {selectedMoment.title}
              </h2>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{selectedMoment.note}</p>
              <p className="mt-5 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-3 text-xs font-bold text-[var(--accent)]">
                Mood notes // {selectedMoment.mood}
              </p>
            </div>
          </article>
        </div>
      )}
    </main>
  );
}
