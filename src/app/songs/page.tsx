"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useSpiderTheme } from "@/context/SpiderThemeContext";

type Track = {
  id: string;
  spotifyTrackId: string;
  title: string;
  artists: string;
  character: "miles" | "gwen";
  category: "song" | "score";
  context: string;
  bpm: string;
  vibe: string;
};

type SpotifyPlaybackData = {
  playingURI?: string;
  isPaused?: boolean;
  isBuffering?: boolean;
  duration?: number;
  position?: number;
};

type SpotifyEmbedController = {
  addListener: (
    event: "ready" | "playback_started" | "playback_update",
    listener: (event: { data?: SpotifyPlaybackData }) => void,
  ) => void;
  destroy: () => void;
  loadEntity: (uri: string) => void;
  pause: () => void;
  play: () => void;
};

type SpotifyIframeApi = {
  createController: (
    element: HTMLElement,
    options: { uri: string; width: string; height: string },
    callback: (controller: SpotifyEmbedController) => void,
  ) => void;
};

declare global {
  interface Window {
    onSpotifyIframeApiReady?: (api: SpotifyIframeApi) => void;
  }
}

let spotifyIframeApiPromise: Promise<SpotifyIframeApi> | null = null;

function loadSpotifyIframeApi() {
  if (!spotifyIframeApiPromise) {
    spotifyIframeApiPromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      window.onSpotifyIframeApiReady = resolve;
      script.src = "https://open.spotify.com/embed/iframe-api/v1";
      script.async = true;
      script.onerror = () => {
        spotifyIframeApiPromise = null;
        reject(new Error("Spotify's player API could not be loaded."));
      };
      document.body.appendChild(script);
    });
  }

  return spotifyIframeApiPromise;
}

const tracks: Track[] = [
  {
    id: "sunflower",
    spotifyTrackId: "3KkXRkHbMCARz0aVfEt68P",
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
    spotifyTrackId: "5zsHmE2gO3RefVsPyw2e3T",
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
    spotifyTrackId: "6Ec5LeRzkisa5KJtwLfOoW",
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
    spotifyTrackId: "39MK3d3fonIP8Mz9oHCTBB",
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
    spotifyTrackId: "5rurggqwwudn9clMdcchxT",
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
    spotifyTrackId: "6kiauSlWtddVQx4JwJx51p",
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
    spotifyTrackId: "0AAMnNeIc6CdnfNU85GwCH",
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
    spotifyTrackId: "6HexNTb392JS071DoTGo0y",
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
    spotifyTrackId: "52NljNc8iekEE6Gq7RZ43E",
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
    spotifyTrackId: "5Lv5L45PQmp5CTjs5PlQ6e",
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

function formatPlaybackTime(milliseconds: number) {
  const totalSeconds = Math.floor(milliseconds / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = String(totalSeconds % 60).padStart(2, "0");

  return `${minutes}:${seconds}`;
}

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
  const selectedTrackRef = useRef(selectedTrack);
  useLayoutEffect(() => {
    selectedTrackRef.current = selectedTrack;
  }, [selectedTrack]);
  const playerElementRef = useRef<HTMLDivElement>(null);
  const controllerRef = useRef<SpotifyEmbedController | null>(null);
  const pendingPlaybackRef = useRef<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPlayerReady, setIsPlayerReady] = useState(false);
  const [playerError, setPlayerError] = useState("");
  const [playbackPosition, setPlaybackPosition] = useState(0);
  const [playbackDuration, setPlaybackDuration] = useState(0);
  const visibleTracks = getTracksForFilter(filter);
  const selectedLinks = searchLinks(selectedTrack);

  useEffect(() => {
    let disposed = false;
    let controller: SpotifyEmbedController | null = null;

    loadSpotifyIframeApi()
      .then((api) => {
        if (disposed || !playerElementRef.current) return;

        const initialTrack = selectedTrackRef.current;
        api.createController(
          playerElementRef.current,
          {
            uri: `spotify:track:${initialTrack.spotifyTrackId}`,
            width: "100%",
            height: "152",
          },
          (embedController) => {
            if (disposed) {
              embedController.pause();
              embedController.destroy();
              return;
            }

            controller = embedController;
            controllerRef.current = embedController;
            const currentTrack = selectedTrackRef.current;
            if (currentTrack.id !== initialTrack.id) {
              embedController.loadEntity(
                `spotify:track:${currentTrack.spotifyTrackId}`,
              );
            }
            embedController.addListener("ready", () => {
              setIsPlayerReady(true);
              const pendingTrackId = pendingPlaybackRef.current;
              if (pendingTrackId !== selectedTrackRef.current.id) return;
              embedController.loadEntity(
                `spotify:track:${selectedTrackRef.current.spotifyTrackId}`,
              );
              embedController.play();
              pendingPlaybackRef.current = null;
            });
            embedController.addListener("playback_started", () => {
              setIsPlaying(true);
            });
            embedController.addListener("playback_update", ({ data }) => {
              if (!data) return;
              if (typeof data.position === "number") {
                setPlaybackPosition(data.position);
              }
              if (typeof data.duration === "number") {
                setPlaybackDuration(data.duration);
              }
              if (typeof data.isPaused === "boolean") {
                setIsPlaying(!data.isPaused && !data.isBuffering);
              }
              if (
                typeof data.duration === "number" &&
                typeof data.position === "number" &&
                data.duration > 0 &&
                data.position >= data.duration
              ) {
                setIsPlaying(false);
              }
            });
          },
        );
      })
      .catch((error: unknown) => {
        if (disposed) return;
        console.error("Spotify playback is unavailable.", error);
        setPlayerError("Spotify's player could not load. Use the Spotify link to listen there.");
      });

    return () => {
      disposed = true;
      if (controller) {
        controller.destroy();
      }
      controllerRef.current = null;
    };
  }, []);

  function chooseTrack(track: Track, autoplay = true) {
    const active = selectedTrackRef.current.id === track.id;
    const controller = controllerRef.current;

    setSelectedId(track.id);
    if (!autoplay) {
      pendingPlaybackRef.current = null;
      if (isPlaying) controller?.pause();
      controller?.loadEntity(`spotify:track:${track.spotifyTrackId}`);
      setIsPlaying(false);
      setPlaybackPosition(0);
      setPlaybackDuration(0);
      return;
    }

    if (active && isPlaying) {
      pendingPlaybackRef.current = null;
      controller?.pause();
      setIsPlaying(false);
      return;
    }

    pendingPlaybackRef.current = track.id;
    setIsPlaying(false);
    setPlaybackPosition(0);
    setPlaybackDuration(0);
    if (controller && isPlayerReady) {
      if (!active) controller.loadEntity(`spotify:track:${track.spotifyTrackId}`);
      controller.play();
      pendingPlaybackRef.current = null;
    }
  }

  function handleFilterChange(nextFilter: SoundtrackFilter) {
    const nextTracks = getTracksForFilter(nextFilter);
    setFilter(nextFilter);
    if (!nextTracks.some((track) => track.id === selectedTrackRef.current.id)) {
      chooseTrack(nextTracks[0], false);
    }
  }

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
            Play the soundtrack in the Spotify player below, with scene context and
            official Spotify and YouTube links. Full-track access depends on Spotify.
          </p>
        </header>

        <section
          aria-labelledby="selected-track-heading"
          className="track-visualizer mt-8 grid gap-5 overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-sm sm:p-7 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center"
          data-track-character={selectedTrack.character}
          data-theme={isDark ? "dark" : "light"}
          data-playing={isPlaying}
        >
          <div className="min-w-0">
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
            <div className="mt-5">
              <div
                ref={playerElementRef}
                className="min-h-[152px] w-full overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--background)]"
                aria-label={`Spotify player for ${selectedTrack.title}`}
              />
              {playerError ? (
                <p role="status" className="mt-2 text-xs text-[var(--muted)]">
                  {playerError}{" "}
                  <a
                    href={`https://open.spotify.com/track/${selectedTrack.spotifyTrackId}`}
                    target="_blank"
                    rel="noreferrer"
                    className="font-bold text-[var(--visualizer-accent)] underline"
                  >
                    Open this track on Spotify
                  </a>
                </p>
              ) : (
                <p role="status" className="mt-2 text-[10px] text-[var(--muted)]">
                  {isPlayerReady
                    ? "Use Spotify's player controls; full tracks may require a Spotify account."
                    : "Loading Spotify player…"}
                </p>
              )}
              {playbackDuration > 0 && (
                <div className="mt-2" aria-label="Playback progress">
                  <div className="h-1 overflow-hidden rounded-full bg-[var(--line)]">
                    <div
                      className="h-full rounded-full bg-[var(--visualizer-accent)] transition-[width]"
                      style={{
                        width: `${Math.min(100, (playbackPosition / playbackDuration) * 100)}%`,
                      }}
                    />
                  </div>
                  <div className="mt-1 flex justify-between font-mono text-[9px] text-[var(--muted)]">
                    <span>{formatPlaybackTime(playbackPosition)}</span>
                    <span>{formatPlaybackTime(playbackDuration)}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
          <div className="flex h-24 items-end justify-center gap-1.5 rounded-2xl border border-[var(--line)] bg-[var(--background)] px-5 py-4 lg:min-w-56">
            {visualizerBars.map((height, index) => (
              <span
                key={`${height}-${index}`}
                aria-hidden="true"
                className={`visualizer-bar block w-2 rounded-full bg-[var(--visualizer-accent)] ${
                  isPlaying ? "visualizer-bar--active" : ""
                }`}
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
              onClick={() => handleFilterChange(option.value)}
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
                      onClick={() => chooseTrack(track)}
                      aria-pressed={active}
                      className="spider-btn-glitch text-left text-sm font-black sm:text-base"
                    >
                      {track.title}
                    </button>
                    <p className="mt-1 text-xs text-[var(--muted)]">{track.artists}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => chooseTrack(track)}
                    aria-label={
                      active && isPlaying ? `Pause ${track.title}` : `Play ${track.title}`
                    }
                    aria-pressed={active && isPlaying}
                    className="spider-btn-glitch grid size-10 shrink-0 place-items-center rounded-full border border-[var(--line)] text-[var(--accent)]"
                  >
                    {active && isPlaying ? "Ⅱ" : "▶"}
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
