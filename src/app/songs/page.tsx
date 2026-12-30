"use client";

import { useState } from "react";
import { useSpiderTheme } from "@/context/SpiderThemeContext";

type Track = {
  id: string;
  title: string;
  artists: string;
  character: "miles" | "gwen";
  category: "song" | "score";
  context: string;
  bpm: string;
  vibe: string;
};

const tracks: Track[] = [
  {
    id: "sunflower",
    title: "Sunflower",
    artists: "Post Malone & Swae Lee",
    character: "miles",
    category: "song",
    context: "A warm, laid-back thread associated with Miles's early days and new friendships.",
    bpm: "≈ 90 BPM",
    vibe: "Dreamy · bright",
  },
  {
    id: "whats-up-danger",
    title: "What's Up Danger",
    artists: "Blackway & Black Caviar",
    character: "miles",
    category: "song",
    context: "A high-energy leap-forward cue for a hero choosing to trust his own instincts.",
    bpm: "≈ 100 BPM",
    vibe: "Driving · fearless",
  },
  {
    id: "am-i-dreaming",
    title: "Am I Dreaming",
    artists: "Metro Boomin, A$AP Rocky & Roisee",
    character: "miles",
    category: "song",
    context: "A reflective, expansive track that gives a personal turning point room to breathe.",
    bpm: "≈ 90 BPM",
    vibe: "Atmospheric · reflective",
  },
  {
    id: "annihilate",
    title: "Annihilate",
    artists: "Metro Boomin, Swae Lee, Lil Wayne & Offset",
    character: "miles",
    category: "song",
    context: "A stacked, high-impact ensemble track with a bold multiverse edge.",
    bpm: "≈ 140 BPM",
    vibe: "High-energy · bass-heavy",
  },
  {
    id: "calling",
    title: "Calling",
    artists: "Metro Boomin, Swae Lee, NAV & A Boogie wit da Hoodie",
    character: "miles",
    category: "song",
    context: "A melodic, forward-moving pick for a hero pulled between home and the unknown.",
    bpm: "≈ 110 BPM",
    vibe: "Melodic · restless",
  },
  {
    id: "elevate",
    title: "Elevate",
    artists: "DJ Khalil",
    character: "miles",
    category: "song",
    context: "A compact burst of momentum suited to training, movement, and a fast city run.",
    bpm: "≈ 100 BPM",
    vibe: "Upbeat · kinetic",
  },
  {
    id: "self-love",
    title: "Self Love",
    artists: "Metro Boomin & Coi Leray",
    character: "gwen",
    category: "song",
    context: "A confident, punchy choice for a hero making space for her own voice.",
    bpm: "≈ 130 BPM",
    vibe: "Confident · punchy",
  },
  {
    id: "hummingbird",
    title: "Hummingbird",
    artists: "Metro Boomin & James Blake",
    character: "gwen",
    category: "song",
    context: "A softer, spacious track that fits Gwen's reflective moments between worlds.",
    bpm: "≈ 90 BPM",
    vibe: "Airy · introspective",
  },
  {
    id: "gwens-theme",
    title: "Gwen's Theme / Start a Band",
    artists: "Daniel Pemberton",
    character: "gwen",
    category: "score",
    context: "A score-led introduction to Gwen's musical world and the rhythm of her story.",
    bpm: "Score cue",
    vibe: "Orchestral · rhythmic",
  },
  {
    id: "silk-and-cologne",
    title: "Silk & Cologne",
    artists: "EI8HT & Offset",
    character: "gwen",
    category: "song",
    context: "A stylish, propulsive pick for a colorful dimension-hopping playlist.",
    bpm: "≈ 120 BPM",
    vibe: "Stylish · propulsive",
  },
];

const filters = [
  { label: "All Tracks", value: "all" },
  { label: "Miles's Mix", value: "miles" },
  { label: "Gwen's Mix", value: "gwen" },
  { label: "Score & Themes", value: "score" },
] as const;

type SoundtrackFilter = (typeof filters)[number]["value"];

const visualizerBars = [18, 30, 22, 38, 27, 16, 34, 24, 40, 20, 32, 18];

function getTracksForFilter(filter: SoundtrackFilter) {
  if (filter === "all") return tracks;
  if (filter === "score") return tracks.filter((track) => track.category === "score");
  return tracks.filter((track) => track.character === filter);
}

function searchLinks(track: Track) {
  const query = encodeURIComponent(`${track.title} ${track.artists}`);

  return {
    spotify: `https://open.spotify.com/search/${query}`,
    youtube: `https://www.youtube.com/results?search_query=${encodeURIComponent(`${track.title} ${track.artists} official`)}`,
  };
}

export default function SongsPage() {
  const { character, isDark } = useSpiderTheme();
  const [filter, setFilter] = useState<(typeof filters)[number]["value"]>("all");
  const [selectedId, setSelectedId] = useState(tracks[0].id);
  const selectedTrack = tracks.find((track) => track.id === selectedId) ?? tracks[0];
  const visibleTracks = getTracksForFilter(filter);
  const selectedLinks = searchLinks(selectedTrack);

  return (
    <main
      className="site-shell flex-1"
      data-character={character}
      data-theme={isDark ? "dark" : "light"}
    >
      <div className="mx-auto w-full max-w-7xl px-4 pb-20 pt-10 sm:px-8 sm:pb-24 sm:pt-14 lg:px-12">
        <header className="max-w-3xl">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
            Soundtrack hub // curated listening
          </p>
          <h1 className="mt-3 text-3xl font-black tracking-[-0.05em] sm:text-5xl">
            Every world has a rhythm.
          </h1>
          <p className="mt-3 text-base leading-7 text-[var(--muted)] sm:text-lg">
            A character-by-character listening guide with scene context and
            official-platform search links. No lyrics or audio files are hosted here.
          </p>
        </header>

        <section
          aria-labelledby="selected-track-heading"
          className="track-visualizer mt-8 grid gap-5 overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-sm sm:p-7 lg:grid-cols-[1fr_auto] lg:items-center"
          data-track-character={selectedTrack.character}
          data-theme={isDark ? "dark" : "light"}
        >
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--visualizer-accent)]">
              Now selected // {selectedTrack.character === "miles" ? "Brooklyn beats" : "Earth-65 mix"}
            </p>
            <h2 id="selected-track-heading" className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
              {selectedTrack.title}
            </h2>
            <p className="mt-1 text-sm font-semibold text-[var(--muted)]">{selectedTrack.artists}</p>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--muted)]">{selectedTrack.context}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {[selectedTrack.bpm, selectedTrack.vibe].map((tag) => (
                <span key={tag} className="rounded-full border border-[var(--line)] px-3 py-1.5 text-[10px] font-bold text-[var(--foreground)]">
                  {tag}
                </span>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <a
                href={selectedLinks.spotify}
                target="_blank"
                rel="noreferrer"
                className="spider-btn-glitch inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--visualizer-accent)] px-4 text-xs font-bold text-white"
              >
                Search Spotify <span aria-hidden="true">↗</span>
              </a>
              <a
                href={selectedLinks.youtube}
                target="_blank"
                rel="noreferrer"
                className="spider-btn-glitch inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--line)] px-4 text-xs font-bold"
              >
                Search YouTube <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <div className="flex h-24 items-end justify-center gap-1.5 rounded-2xl border border-[var(--line)] bg-[var(--background)] px-5 py-4 lg:min-w-56">
            {visualizerBars.map((height, index) => (
              <span
                key={`${height}-${index}`}
                aria-hidden="true"
                className="visualizer-bar block w-2 rounded-full bg-[var(--visualizer-accent)]"
                style={{
                  height: `${height}px`,
                  animationDelay: `${index * -0.11}s`,
                }}
              />
            ))}
          </div>
        </section>

        <div className="mt-8 flex gap-2 overflow-x-auto pb-2" role="group" aria-label="Filter soundtrack">
          {filters.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => {
                const nextTracks = getTracksForFilter(option.value);
                setFilter(option.value);
                if (!nextTracks.some((track) => track.id === selectedId)) {
                  setSelectedId(nextTracks[0].id);
                }
              }}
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

        <section aria-label="Tracklist" className="mt-5 grid gap-3 md:grid-cols-2">
          {visibleTracks.map((track, index) => {
            const active = selectedTrack.id === track.id;
            const links = searchLinks(track);

            return (
              <article
                key={track.id}
                className={`rounded-2xl border p-4 transition ${
                  active
                    ? "border-[var(--accent)] bg-[var(--surface)] shadow-sm"
                    : "border-[var(--line)] bg-[var(--background)]"
                }`}
              >
                <div className="flex items-start gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[var(--surface)] font-mono text-xs font-bold text-[var(--accent)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0 flex-1">
                    <button
                      type="button"
                      onClick={() => setSelectedId(track.id)}
                      aria-pressed={active}
                      className="spider-btn-glitch text-left text-sm font-black sm:text-base"
                    >
                      {track.title}
                    </button>
                    <p className="mt-1 text-xs text-[var(--muted)]">{track.artists}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedId(track.id)}
                    aria-label={`Select ${track.title}`}
                    className="spider-btn-glitch grid size-10 shrink-0 place-items-center rounded-full border border-[var(--line)] text-[var(--accent)]"
                  >
                    {active ? "Ⅱ" : "▶"}
                  </button>
                </div>
                <p className="mt-3 text-xs leading-5 text-[var(--muted)]">{track.context}</p>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-[var(--accent)]">
                    {track.character === "miles" ? "Miles's mix" : "Gwen's mix"}{" // "}{track.category === "score" ? "score" : track.bpm}
                  </span>
                  <div className="flex gap-3 text-[10px] font-bold">
                    <a href={links.spotify} target="_blank" rel="noreferrer" className="spider-btn-glitch text-[var(--muted)] hover:text-[var(--accent)]">Spotify ↗</a>
                    <a href={links.youtube} target="_blank" rel="noreferrer" className="spider-btn-glitch text-[var(--muted)] hover:text-[var(--accent)]">YouTube ↗</a>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      </div>
    </main>
  );
}
