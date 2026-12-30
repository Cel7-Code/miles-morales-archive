"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useSpiderTheme } from "@/context/SpiderThemeContext";

type Track = {
  id: string;
  youtubeVideoId: string | null;
  title: string;
  artists: string;
  character: "miles" | "gwen";
  category: "song" | "score";
  film: "into" | "across";
  context: string;
  bpm: string;
  vibe: string;
};

type YouTubePlayer = {
  destroy: () => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  getIframe: () => HTMLIFrameElement;
  getPlayerState: () => number;
  getVolume: () => number;
  isMuted: () => boolean;
  loadVideoById: (videoId: string, startSeconds?: number) => void;
  cueVideoById: (videoId: string, startSeconds?: number) => void;
  mute: () => void;
  unMute: () => void;
  setVolume: (volume: number) => void;
  pauseVideo: () => void;
  playVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  stopVideo: () => void;
};

type YouTubeApi = {
  Player: new (
    element: HTMLElement,
    options: {
      width: string;
      height: string;
      videoId: string;
      playerVars: {
        controls: 1;
        origin: string;
        playsinline: 1;
        rel: 0;
      };
      events: {
        onReady: (event: { target: YouTubePlayer }) => void;
        onStateChange: (event: { data: number; target: YouTubePlayer }) => void;
        onError: (event: { data: number }) => void;
      };
    },
  ) => YouTubePlayer;
  PlayerState: {
    BUFFERING: number;
    CUED: number;
    ENDED: number;
    PAUSED: number;
    PLAYING: number;
  };
};

declare global {
  interface Window {
    YT?: YouTubeApi;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let youtubeApiPromise: Promise<YouTubeApi> | null = null;

function loadYouTubeIframeApi() {
  if (window.YT?.Player) return Promise.resolve(window.YT);

  if (!youtubeApiPromise) {
    youtubeApiPromise = new Promise((resolve, reject) => {
      const scriptUrl = "https://www.youtube.com/iframe_api";
      const existingScript = document.querySelector<HTMLScriptElement>(
        `script[src="${scriptUrl}"]`,
      );
      const script = existingScript ?? document.createElement("script");

      window.onYouTubeIframeAPIReady = () => {
        if (window.YT?.Player) {
          resolve(window.YT);
        } else {
          youtubeApiPromise = null;
          reject(new Error("YouTube's player API initialized without a player."));
        }
      };

      script.onerror = () => {
        youtubeApiPromise = null;
        reject(new Error("YouTube's player API could not be loaded."));
      };
      if (!existingScript) {
        script.src = scriptUrl;
        script.async = true;
        document.body.appendChild(script);
      }
    });
  }

  return youtubeApiPromise;
}

const tracks: Track[] = [
  {
    id: "sunflower",
    youtubeVideoId: "ApXoWvfEYVU",
    title: "Sunflower",
    artists: "Post Malone & Swae Lee",
    character: "miles",
    category: "song",
    film: "into",
    context: "A warm, laid-back thread associated with Miles's early days and new friendships.",
    bpm: "≈ 90 BPM",
    vibe: "Dreamy · bright",
  },
  {
    id: "whats-up-danger",
    youtubeVideoId: "Y88LVU7MAe4",
    title: "What's Up Danger",
    artists: "Blackway & Black Caviar",
    character: "miles",
    category: "song",
    film: "into",
    context: "A high-energy leap-forward cue for a hero choosing to trust his own instincts.",
    bpm: "≈ 100 BPM",
    vibe: "Driving · fearless",
  },
  {
    id: "scared-of-the-dark",
    youtubeVideoId: "zVlFkFmk_NM",
    title: "Scared of the Dark",
    artists: "Lil Wayne, Ty Dolla $ign & XXXTentacion",
    character: "miles",
    category: "song",
    film: "into",
    context: "A shadowy, late-night collaboration from Miles's first cinematic soundtrack.",
    bpm: "Soundtrack cut",
    vibe: "Moody · atmospheric",
  },
  {
    id: "elevate",
    youtubeVideoId: "fBKPgUvDVqE",
    title: "Elevate",
    artists: "DJ Khalil, Denzel Curry, Cordae & SwaVay",
    character: "miles",
    category: "song",
    film: "into",
    context: "A compact burst of momentum suited to training, movement, and a fast city run.",
    bpm: "≈ 100 BPM",
    vibe: "Upbeat · kinetic",
  },
  {
    id: "familia",
    youtubeVideoId: "_Wg2phwM2mI",
    title: "Familia",
    artists: "Nicki Minaj, Anuel AA & Bantu",
    character: "miles",
    category: "song",
    film: "into",
    context: "A bright, bilingual celebration of family and the communities around Miles.",
    bpm: "Soundtrack cut",
    vibe: "Colorful · celebratory",
  },
  {
    id: "way-up",
    youtubeVideoId: null,
    title: "Way Up",
    artists: "Jaden & Tierra Whack",
    character: "miles",
    category: "song",
    film: "into",
    context: "A buoyant, forward-moving track from Miles's first soundtrack.",
    bpm: "Soundtrack cut",
    vibe: "Uplifting · bright",
  },
  {
    id: "start-a-riot",
    youtubeVideoId: "dNRC137o0j8",
    title: "Start a Riot",
    artists: "DUCKWRTH & Shaboozey",
    character: "miles",
    category: "song",
    film: "into",
    context: "A swaggering, high-voltage track that brings a rebellious edge to the mix.",
    bpm: "Soundtrack cut",
    vibe: "Bold · energetic",
  },
  {
    id: "hide",
    youtubeVideoId: "uYHNdTPV7pM",
    title: "Hide",
    artists: "Juice WRLD & Seezyn",
    character: "miles",
    category: "song",
    film: "into",
    context: "A softer, melodic moment from the Into the Spider-Verse soundtrack.",
    bpm: "Soundtrack cut",
    vibe: "Reflective · melodic",
  },
  {
    id: "memories",
    youtubeVideoId: "dcP0D4PWqKM",
    title: "Memories",
    artists: "Thutmose",
    character: "miles",
    category: "song",
    film: "into",
    context: "A reflective soundtrack cut about the moments that stay with Miles.",
    bpm: "Soundtrack cut",
    vibe: "Warm · introspective",
  },
  {
    id: "save-the-day",
    youtubeVideoId: "4Vym5eZrp00",
    title: "Save the Day",
    artists: "Ski Mask the Slump God & Jacquees",
    character: "miles",
    category: "song",
    film: "into",
    context: "A playful, quick-moving team-up from the first film's soundtrack.",
    bpm: "Soundtrack cut",
    vibe: "Playful · lively",
  },
  {
    id: "invincible",
    youtubeVideoId: "SjXN1nDUdsU",
    title: "Invincible",
    artists: "Aminé",
    character: "miles",
    category: "song",
    film: "into",
    context: "A confident, punchy pick from Miles's first soundtrack.",
    bpm: "Soundtrack cut",
    vibe: "Confident · punchy",
  },
  {
    id: "home-into",
    youtubeVideoId: "5IaHyW-z27U",
    title: "Home",
    artists: "Vince Staples",
    character: "miles",
    category: "song",
    film: "into",
    context: "A grounded, reflective track tied to Miles's Brooklyn roots.",
    bpm: "Soundtrack cut",
    vibe: "Grounded · reflective",
  },
  {
    id: "prowler",
    youtubeVideoId: "GL8ZmqyNiZM",
    title: "The Prowler",
    artists: "Daniel Pemberton",
    character: "miles",
    category: "score",
    film: "into",
    context: "A tense, pulsing score cue associated with one of Miles's most dangerous encounters.",
    bpm: "Score cue",
    vibe: "Tense · percussive",
  },
  {
    id: "am-i-dreaming",
    youtubeVideoId: "7aUZtDaxS60",
    title: "Am I Dreaming",
    artists: "Metro Boomin, A$AP Rocky & Roisee",
    character: "miles",
    category: "song",
    film: "across",
    context: "A reflective, expansive track that gives a personal turning point room to breathe.",
    bpm: "≈ 90 BPM",
    vibe: "Atmospheric · reflective",
  },
  {
    id: "annihilate",
    youtubeVideoId: "dsnuu20RSFU",
    title: "Annihilate",
    artists: "Metro Boomin, Swae Lee, Lil Wayne & Offset",
    character: "miles",
    category: "song",
    film: "across",
    context: "A stacked, high-impact ensemble track with a bold multiverse edge.",
    bpm: "≈ 140 BPM",
    vibe: "High-energy · bass-heavy",
  },
  {
    id: "calling",
    youtubeVideoId: "o3FNw1NyUCg",
    title: "Calling",
    artists: "Metro Boomin, Swae Lee, NAV & A Boogie wit da Hoodie",
    character: "miles",
    category: "song",
    film: "across",
    context: "A melodic, forward-moving pick for a hero pulled between home and the unknown.",
    bpm: "≈ 110 BPM",
    vibe: "Melodic · restless",
  },
  {
    id: "silk-and-cologne",
    youtubeVideoId: "xuclcxS57oQ",
    title: "Silk & Cologne",
    artists: "EI8HT & Offset",
    character: "gwen",
    category: "song",
    film: "across",
    context: "A stylish, propulsive pick for a colorful dimension-hopping playlist.",
    bpm: "≈ 120 BPM",
    vibe: "Stylish · propulsive",
  },
  {
    id: "mona-lisa",
    youtubeVideoId: "d5_V3a_oRnA",
    title: "Mona Lisa",
    artists: "Dominic Fike",
    character: "gwen",
    category: "song",
    film: "across",
    context: "A breezy, off-center track that brings another shade to Gwen's soundtrack.",
    bpm: "Soundtrack cut",
    vibe: "Easygoing · offbeat",
  },
  {
    id: "hummingbird",
    youtubeVideoId: "TENzstSjsus",
    title: "Hummingbird",
    artists: "Metro Boomin & James Blake",
    character: "gwen",
    category: "song",
    film: "across",
    context: "A softer, spacious track that fits Gwen's reflective moments between worlds.",
    bpm: "≈ 90 BPM",
    vibe: "Airy · introspective",
  },
  {
    id: "self-love",
    youtubeVideoId: "-WOonkg_ZCo",
    title: "Self Love",
    artists: "Metro Boomin & Coi Leray",
    character: "gwen",
    category: "song",
    film: "across",
    context: "A confident, punchy choice for a hero making space for her own voice.",
    bpm: "≈ 130 BPM",
    vibe: "Confident · punchy",
  },
  {
    id: "nonviolent-communication",
    youtubeVideoId: "r_wpre3bnjQ",
    title: "Nonviolent Communication",
    artists: "Metro Boomin, James Blake, A$AP Rocky & 21 Savage",
    character: "miles",
    category: "song",
    film: "across",
    context: "A moody collaboration that balances introspection with a restless pulse.",
    bpm: "Soundtrack cut",
    vibe: "Hazy · introspective",
  },
  {
    id: "givin-up",
    youtubeVideoId: "LNIkS0KyJwc",
    title: "Givin' Up",
    artists: "Metro Boomin, Don Toliver, 21 Savage & 2 Chainz",
    character: "miles",
    category: "song",
    film: "across",
    context: "A smooth, heavy-lidded track from the Across the Spider-Verse album.",
    bpm: "Soundtrack cut",
    vibe: "Smooth · bass-heavy",
  },
  {
    id: "nas-morales",
    youtubeVideoId: "5qZ7KzusFpM",
    title: "Nas Morales",
    artists: "Metro Boomin & Nas",
    character: "miles",
    category: "song",
    film: "across",
    context: "A Brooklyn-rooted collaboration that links Miles's world with a hip-hop icon.",
    bpm: "Soundtrack cut",
    vibe: "Classic · assured",
  },
  {
    id: "danger-spider",
    youtubeVideoId: "GizQn9rdiho",
    title: "Danger (Spider)",
    artists: "Offset & JID",
    character: "miles",
    category: "song",
    film: "across",
    context: "A sharp, high-impact cut built for the intensity of the multiverse chase.",
    bpm: "Soundtrack cut",
    vibe: "Intense · kinetic",
  },
  {
    id: "all-the-way-live",
    youtubeVideoId: "BfD2ezwFubI",
    title: "All the Way Live",
    artists: "Metro Boomin, Future & Lil Uzi Vert",
    character: "miles",
    category: "song",
    film: "across",
    context: "A high-energy collaboration with an arena-sized, multiverse-spanning feel.",
    bpm: "Soundtrack cut",
    vibe: "Big · energetic",
  },
  {
    id: "link-up",
    youtubeVideoId: "t1xsXfKa1YY",
    title: "Link Up",
    artists: "Metro Boomin, Don Toliver, Wizkid & BEAM",
    character: "miles",
    category: "song",
    film: "across",
    context: "A globally minded, rhythm-forward link-up from Miles's second soundtrack.",
    bpm: "Soundtrack cut",
    vibe: "Rhythmic · bright",
  },
  {
    id: "another-dimension",
    youtubeVideoId: "sEAGopDkxxo",
    title: "Another Dimension",
    artists: "Pop Money",
    character: "gwen",
    category: "song",
    film: "across",
    context: "A playful detour that adds another dimension to Gwen's mix.",
    bpm: "Soundtrack cut",
    vibe: "Playful · colorful",
  },
  {
    id: "across-intro",
    youtubeVideoId: "d_dEQ_V9YAg",
    title: "Across the Spider-Verse (Intro)",
    artists: "Daniel Pemberton",
    character: "miles",
    category: "score",
    film: "across",
    context: "A vivid orchestral-electronic opening to the second film's score.",
    bpm: "Score cue",
    vibe: "Expansive · kinetic",
  },
  {
    id: "spider-woman-gwen-stacy",
    youtubeVideoId: "OIl_VaWGyGE",
    title: "Spider-Woman (Gwen Stacy)",
    artists: "Daniel Pemberton",
    character: "gwen",
    category: "score",
    film: "across",
    context: "A score-led portrait of Gwen and the visual world that surrounds her.",
    bpm: "Score cue",
    vibe: "Orchestral · reflective",
  },
  {
    id: "nueva-york-train-chase",
    youtubeVideoId: "T5IBhbPsmME",
    title: "Nueva York Train Chase",
    artists: "Daniel Pemberton",
    character: "miles",
    category: "score",
    film: "across",
    context: "A propulsive chase cue that races through Nueva York.",
    bpm: "Score cue",
    vibe: "Urgent · orchestral",
  },
  {
    id: "falling-apart",
    youtubeVideoId: "Uhx77_beiso",
    title: "Falling Apart",
    artists: "Daniel Pemberton",
    character: "gwen",
    category: "score",
    film: "across",
    context: "A dramatic score cue for a story shifting under Gwen's feet.",
    bpm: "Score cue",
    vibe: "Dramatic · atmospheric",
  },
  {
    id: "start-a-band",
    youtubeVideoId: "DGwW4EHgV6o",
    title: "Across the Spider-Verse (Start a Band)",
    artists: "Daniel Pemberton",
    character: "gwen",
    category: "score",
    film: "across",
    context: "A rhythmic score cue that introduces Gwen's world and its musical pulse.",
    bpm: "Score cue",
    vibe: "Orchestral · rhythmic",
  },
];

const filters = [
  { label: "All Tracks", value: "all" },
  { label: "Miles's Mix", value: "miles" },
  { label: "Gwen's Mix", value: "gwen" },
  { label: "Score & Themes", value: "score" },
] as const;

type SoundtrackFilter = (typeof filters)[number]["value"];
type LoopMode = "off" | "all" | "one";

const visualizerBars = [18, 30, 22, 38, 27, 16, 34, 24, 40, 20, 32, 18];

function formatPlaybackTime(seconds: number) {
  const totalSeconds = Math.floor(Number.isFinite(seconds) ? Math.max(0, seconds) : 0);
  const minutes = Math.floor(totalSeconds / 60);
  const remainingSeconds = String(totalSeconds % 60).padStart(2, "0");

  return `${minutes}:${remainingSeconds}`;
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

function getYouTubeErrorMessage(code: number) {
  if (code === 101 || code === 150) {
    return "This video can't be embedded. Open the official upload on YouTube instead.";
  }
  if (code === 100) {
    return "This video is unavailable or private. Try its official YouTube search link.";
  }
  return "YouTube couldn't load this video. Try opening its official YouTube link.";
}

export default function SongsPage() {
  const { character, isDark } = useSpiderTheme();
  const [filter, setFilter] = useState<SoundtrackFilter>("all");
  const [selectedId, setSelectedId] = useState(tracks[0].id);
  const selectedTrack = tracks.find((track) => track.id === selectedId) ?? tracks[0];
  const selectedTrackRef = useRef(selectedTrack);
  const filterRef = useRef(filter);
  const shuffleRef = useRef(false);
  const loopModeRef = useRef<LoopMode>("off");
  const isPlayingRef = useRef(false);
  const playerElementRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YouTubePlayer | null>(null);
  const playerReadyRef = useRef(false);
  const progressTimerRef = useRef<number | null>(null);
  const pendingPlaybackRef = useRef<string | null>(null);
  const startProgressTimerRef = useRef<(player: YouTubePlayer) => void>(() => {});
  const handleTrackEndedRef = useRef<(player: YouTubePlayer) => void>(() => {});
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPlayerReady, setIsPlayerReady] = useState(false);
  const [isShuffle, setIsShuffle] = useState(false);
  const [loopMode, setLoopMode] = useState<LoopMode>("off");
  const [showAll, setShowAll] = useState(false);
  const [playerError, setPlayerError] = useState("");
  const [playbackPosition, setPlaybackPosition] = useState(0);
  const [playbackDuration, setPlaybackDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(80);
  const visibleTracks = getTracksForFilter(filter);
  const tracksToShow = showAll ? visibleTracks : visibleTracks.slice(0, 10);
  const selectedLinks = searchLinks(selectedTrack);

  useLayoutEffect(() => {
    selectedTrackRef.current = selectedTrack;
    filterRef.current = filter;
    shuffleRef.current = isShuffle;
    loopModeRef.current = loopMode;
    isPlayingRef.current = isPlaying;
  }, [filter, isPlaying, isShuffle, loopMode, selectedTrack]);

  function setPlaybackState(playing: boolean) {
    isPlayingRef.current = playing;
    setIsPlaying(playing);
  }

  function clearProgressTimer() {
    if (progressTimerRef.current !== null) {
      window.clearInterval(progressTimerRef.current);
      progressTimerRef.current = null;
    }
  }

  function refreshProgress(player: YouTubePlayer | null = playerRef.current) {
    if (!player) return;
    const position = player.getCurrentTime();
    const duration = player.getDuration();
    if (Number.isFinite(position)) setPlaybackPosition(Math.max(0, position));
    if (Number.isFinite(duration) && duration > 0) setPlaybackDuration(duration);
  }

  function startProgressTimer(player: YouTubePlayer) {
    clearProgressTimer();
    refreshProgress(player);
    progressTimerRef.current = window.setInterval(() => {
      refreshProgress(player);
    }, 500);
  }

  function getAdjacentTrack(direction: 1 | -1) {
    const playlist = getTracksForFilter(filterRef.current);
    const currentIndex = playlist.findIndex(
      (track) => track.id === selectedTrackRef.current.id,
    );
    if (currentIndex < 0) return null;

    if (shuffleRef.current) {
      const choices = playlist.filter(
        (track) =>
          track.id !== selectedTrackRef.current.id && track.youtubeVideoId !== null,
      );
      if (choices.length > 0) {
        return choices[Math.floor(Math.random() * choices.length)];
      }
      return loopModeRef.current === "all" &&
        selectedTrackRef.current.youtubeVideoId
        ? selectedTrackRef.current
        : null;
    }

    for (let distance = 1; distance < playlist.length; distance += 1) {
      let nextIndex = currentIndex + distance * direction;
      if (loopModeRef.current === "all") {
        nextIndex = (nextIndex + playlist.length) % playlist.length;
      } else if (nextIndex < 0 || nextIndex >= playlist.length) {
        return null;
      }
      const nextTrack = playlist[nextIndex];
      if (nextTrack.youtubeVideoId) return nextTrack;
    }

    if (loopModeRef.current === "all" && selectedTrackRef.current.youtubeVideoId) {
      return selectedTrackRef.current;
    }
    return null;
  }

  function playTrack(track: Track) {
    selectedTrackRef.current = track;
    setSelectedId(track.id);
    setPlaybackPosition(0);
    setPlaybackDuration(0);
    setPlayerError("");

    if (!track.youtubeVideoId) {
      pendingPlaybackRef.current = null;
      if (playerReadyRef.current) playerRef.current?.stopVideo();
      setPlaybackState(false);
      setPlayerError(
        "No verified official video is currently available to embed for this track.",
      );
      return;
    }

    pendingPlaybackRef.current = track.id;
    const player = playerRef.current;
    if (player && playerReadyRef.current) {
      player.loadVideoById(track.youtubeVideoId, 0);
      player.playVideo();
      pendingPlaybackRef.current = null;
    }
  }

  function activateTrack(track: Track) {
    const isActiveTrack = selectedTrackRef.current.id === track.id;
    const player = playerRef.current;

    if (isActiveTrack && isPlayingRef.current && player) {
      pendingPlaybackRef.current = null;
      player.pauseVideo();
      setPlaybackState(false);
      return;
    }

    if (track.youtubeVideoId && isActiveTrack && player && playerReadyRef.current) {
      player.playVideo();
      return;
    }

    playTrack(track);
  }

  function moveInQueue(direction: 1 | -1) {
    const nextTrack = getAdjacentTrack(direction);
    if (nextTrack) playTrack(nextTrack);
  }

  function handleTrackEnded(player: YouTubePlayer) {
    setPlaybackState(false);
    clearProgressTimer();
    refreshProgress(player);

    if (loopModeRef.current === "one") {
      player.seekTo(0, true);
      player.playVideo();
      return;
    }

    const nextTrack = getAdjacentTrack(1);
    if (nextTrack) {
      playTrack(nextTrack);
    }
  }

  useLayoutEffect(() => {
    startProgressTimerRef.current = startProgressTimer;
    handleTrackEndedRef.current = handleTrackEnded;
  });

  useEffect(() => {
    let disposed = false;
    let player: YouTubePlayer | null = null;

    loadYouTubeIframeApi()
      .then((api) => {
        const element = playerElementRef.current;
        if (disposed || !element) return;

        const initialTrack = selectedTrackRef.current;
        const initialVideoId =
          initialTrack.youtubeVideoId ??
          tracks.find((track) => track.youtubeVideoId)?.youtubeVideoId ??
          "";

        player = new api.Player(element, {
          width: "100%",
          height: "200",
          videoId: initialVideoId,
          playerVars: {
            controls: 1,
            origin: window.location.origin,
            playsinline: 1,
            rel: 0,
          },
          events: {
            onReady: ({ target }) => {
              if (disposed) return;
              playerRef.current = target;
              playerReadyRef.current = true;
              setIsPlayerReady(true);
              const initialVolume = target.getVolume();
              if (initialVolume > 0) setVolume(initialVolume);
              setIsMuted(target.isMuted());
              target.getIframe().title = `YouTube player for ${selectedTrackRef.current.title}`;

              const currentTrack = selectedTrackRef.current;
              if (!currentTrack.youtubeVideoId) {
                target.stopVideo();
                return;
              }
              const isPendingPlayback =
                pendingPlaybackRef.current === currentTrack.id;
              if (currentTrack.id !== initialTrack.id || isPendingPlayback) {
                if (isPendingPlayback) {
                  target.loadVideoById(currentTrack.youtubeVideoId, 0);
                  target.playVideo();
                  pendingPlaybackRef.current = null;
                } else {
                  target.cueVideoById(currentTrack.youtubeVideoId, 0);
                }
              }
            },
            onStateChange: ({ data, target }) => {
              if (disposed) return;
              refreshProgress(target);

              if (data === api.PlayerState.PLAYING) {
                setPlaybackState(true);
                startProgressTimerRef.current(target);
              } else {
                clearProgressTimer();
                setPlaybackState(false);
                if (data === api.PlayerState.ENDED) {
                  handleTrackEndedRef.current(target);
                }
              }
            },
            onError: ({ data }) => {
              if (disposed) return;
              pendingPlaybackRef.current = null;
              clearProgressTimer();
              setPlaybackState(false);
              setPlayerError(getYouTubeErrorMessage(data));
            },
          },
        });
        playerRef.current = player;
      })
      .catch((error: unknown) => {
        if (disposed) return;
        console.error("YouTube playback is unavailable.", error);
        setPlayerError("YouTube's player could not load. Use the YouTube link instead.");
      });

    return () => {
      disposed = true;
      clearProgressTimer();
      playerReadyRef.current = false;
      if (player) player.destroy();
      playerRef.current = null;
    };
  }, []);

  function handleFilterChange(nextFilter: SoundtrackFilter) {
    const nextTracks = getTracksForFilter(nextFilter);
    filterRef.current = nextFilter;
    setFilter(nextFilter);
    setShowAll(false);

    if (!nextTracks.some((track) => track.id === selectedTrackRef.current.id)) {
      const nextTrack = nextTracks[0];
      const wasPlaying = isPlayingRef.current;
      selectedTrackRef.current = nextTrack;
      setSelectedId(nextTrack.id);
      setPlaybackPosition(0);
      setPlaybackDuration(0);
      pendingPlaybackRef.current = null;
      setPlaybackState(false);

      if (nextTrack.youtubeVideoId && playerRef.current && playerReadyRef.current) {
        if (wasPlaying) playerRef.current.pauseVideo();
        playerRef.current.cueVideoById(nextTrack.youtubeVideoId, 0);
        setPlayerError("");
      } else if (!nextTrack.youtubeVideoId) {
        if (playerReadyRef.current) playerRef.current?.stopVideo();
        setPlayerError(
          "No verified official video is currently available to embed for this track.",
        );
      } else {
        setPlayerError("");
      }
    }
  }

  function toggleLoopMode() {
    const nextMode: LoopMode =
      loopModeRef.current === "off"
        ? "all"
        : loopModeRef.current === "all"
          ? "one"
          : "off";
    loopModeRef.current = nextMode;
    setLoopMode(nextMode);
  }

  function toggleMute() {
    const player = playerRef.current;
    if (!player || !playerReadyRef.current) return;

    if (player.isMuted()) {
      const restoredVolume = volume || 80;
      player.setVolume(restoredVolume);
      player.unMute();
      setVolume(restoredVolume);
      setIsMuted(false);
    } else {
      player.mute();
      setIsMuted(true);
    }
  }

  function canMove(direction: 1 | -1) {
    const playlist = getTracksForFilter(filter);
    if (isShuffle) {
      return playlist.some(
        (track) =>
          track.id !== selectedTrack.id && track.youtubeVideoId !== null,
      );
    }

    if (loopMode === "all" && selectedTrack.youtubeVideoId) return true;

    const currentIndex = playlist.findIndex(
      (track) => track.id === selectedTrack.id,
    );
    for (let distance = 1; distance < playlist.length; distance += 1) {
      const nextIndex = currentIndex + distance * direction;
      if (nextIndex < 0 || nextIndex >= playlist.length) return false;
      if (playlist[nextIndex].youtubeVideoId) return true;
    }
    return false;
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
            Play official soundtrack videos in the visible YouTube player, with
            scene context and external Spotify/YouTube links. Availability depends
            on each upload&apos;s embedding settings.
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
            <h2
              id="selected-track-heading"
              className="mt-2 text-2xl font-black tracking-tight sm:text-3xl"
            >
              {selectedTrack.title}
            </h2>
            <p className="mt-1 text-sm font-semibold text-[var(--muted)]">
              {selectedTrack.artists}
            </p>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--muted)]">
              {selectedTrack.context}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {[selectedTrack.bpm, selectedTrack.vibe].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[var(--line)] px-3 py-1.5 text-[10px] font-bold text-[var(--foreground)]"
                >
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
                className={`min-h-[200px] min-w-[200px] w-full overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--background)] ${
                  selectedTrack.youtubeVideoId ? "" : "hidden"
                }`}
              >
                <div
                  ref={playerElementRef}
                  className="h-[200px] min-h-[200px] min-w-[200px] w-full"
                  aria-label={`YouTube player for ${selectedTrack.title}`}
                />
              </div>
              {playerError && (
                <p role="status" className="mt-2 text-xs text-[var(--muted)]">
                  {playerError}{" "}
                  <a
                    href={
                      selectedTrack.youtubeVideoId
                        ? `https://www.youtube.com/watch?v=${selectedTrack.youtubeVideoId}`
                        : selectedLinks.youtube
                    }
                    target="_blank"
                    rel="noreferrer"
                    className="font-bold text-[var(--visualizer-accent)] underline"
                  >
                    {selectedTrack.youtubeVideoId
                      ? "Open this video on YouTube"
                      : "Search YouTube"}
                  </a>
                </p>
              )}
              {!playerError && !isPlayerReady && (
                <p role="status" className="mt-2 text-[10px] text-[var(--muted)]">
                  Loading YouTube player…
                </p>
              )}
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => moveInQueue(-1)}
                  disabled={!canMove(-1)}
                  aria-label="Previous track"
                  className="spider-btn-glitch grid size-10 place-items-center rounded-full border border-[var(--line)] text-[var(--visualizer-accent)] disabled:opacity-40"
                >
                  <span aria-hidden="true">|◀</span>
                </button>
                <button
                  type="button"
                  onClick={() => activateTrack(selectedTrack)}
                  aria-label={isPlaying ? "Pause selected track" : "Play selected track"}
                  className="spider-btn-glitch grid size-10 place-items-center rounded-full bg-[var(--visualizer-accent)] text-white"
                >
                  <span aria-hidden="true">{isPlaying ? "Ⅱ" : "▶"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => moveInQueue(1)}
                  disabled={!canMove(1)}
                  aria-label="Next track"
                  className="spider-btn-glitch grid size-10 place-items-center rounded-full border border-[var(--line)] text-[var(--visualizer-accent)] disabled:opacity-40"
                >
                  <span aria-hidden="true">▶|</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const nextShuffle = !shuffleRef.current;
                    shuffleRef.current = nextShuffle;
                    setIsShuffle(nextShuffle);
                  }}
                  aria-pressed={isShuffle}
                  className={`spider-btn-glitch min-h-10 rounded-full border px-3 text-[10px] font-bold transition ${
                    isShuffle
                      ? "border-[var(--visualizer-accent)] bg-[var(--visualizer-accent)] text-white"
                      : "border-[var(--line)] text-[var(--muted)]"
                  }`}
                >
                  Shuffle
                </button>
                <button
                  type="button"
                  onClick={toggleLoopMode}
                  aria-pressed={loopMode !== "off"}
                  aria-label={`Loop ${loopMode}`}
                  className={`spider-btn-glitch min-h-10 rounded-full border px-3 text-[10px] font-bold transition ${
                    loopMode !== "off"
                      ? "border-[var(--visualizer-accent)] bg-[var(--visualizer-accent)] text-white"
                      : "border-[var(--line)] text-[var(--muted)]"
                  }`}
                >
                  Loop: {loopMode === "one" ? "One" : loopMode === "all" ? "All" : "Off"}
                </button>
                <div className="flex min-h-10 items-center gap-2 rounded-full border border-[var(--line)] px-3">
                  <button
                    type="button"
                    onClick={toggleMute}
                    disabled={!isPlayerReady || !selectedTrack.youtubeVideoId}
                    aria-label={isMuted ? "Unmute audio" : "Mute audio"}
                    aria-pressed={isMuted}
                    className={`spider-btn-glitch min-h-10 text-[10px] font-bold transition disabled:cursor-not-allowed disabled:opacity-40 ${
                      isMuted
                        ? "text-[var(--visualizer-accent)]"
                        : "text-[var(--muted)] hover:text-[var(--visualizer-accent)]"
                    }`}
                  >
                    {isMuted ? "Unmute" : "Mute"}
                  </button>
                  <label htmlFor="track-volume" className="sr-only">
                    Playback volume
                  </label>
                  <input
                    id="track-volume"
                    type="range"
                    min={0}
                    max={100}
                    step={1}
                    value={volume}
                    disabled={!isPlayerReady || !selectedTrack.youtubeVideoId}
                    onChange={(event) => {
                      const nextVolume = Number(event.currentTarget.value);
                      setVolume(nextVolume);
                      const player = playerRef.current;
                      if (!player) return;
                      if (nextVolume === 0) {
                        player.mute();
                        setIsMuted(true);
                      } else {
                        player.setVolume(nextVolume);
                        player.unMute();
                        setIsMuted(false);
                      }
                    }}
                    className="w-20 cursor-pointer accent-[var(--visualizer-accent)] disabled:cursor-not-allowed disabled:opacity-40"
                  />
                </div>
              </div>
              <div className="mt-3">
                <label htmlFor="track-progress" className="sr-only">
                  Seek playback position
                </label>
                <input
                  id="track-progress"
                  type="range"
                  min={0}
                  max={playbackDuration || 1}
                  step={1}
                  value={Math.min(playbackPosition, playbackDuration || 0)}
                  disabled={!isPlayerReady || playbackDuration === 0}
                  onChange={(event) => {
                    const nextPosition = Number(event.currentTarget.value);
                    setPlaybackPosition(nextPosition);
                    playerRef.current?.seekTo(nextPosition, true);
                  }}
                  className="w-full cursor-pointer accent-[var(--visualizer-accent)] disabled:cursor-not-allowed disabled:opacity-40"
                />
                <div className="flex justify-between font-mono text-[9px] text-[var(--muted)]">
                  <span>{formatPlaybackTime(playbackPosition)}</span>
                  <span>{formatPlaybackTime(playbackDuration)}</span>
                </div>
              </div>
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

        <div
          className="mt-8 flex gap-2 overflow-x-auto pb-2"
          role="group"
          aria-label="Filter soundtrack"
        >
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
          {tracksToShow.map((track, index) => {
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
                      onClick={() => activateTrack(track)}
                      aria-pressed={active}
                      className="spider-btn-glitch text-left text-sm font-black sm:text-base"
                    >
                      {track.title}
                    </button>
                    <p className="mt-1 text-xs text-[var(--muted)]">{track.artists}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => activateTrack(track)}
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
                    {track.film === "into" ? "Into the Spider-Verse" : "Across the Spider-Verse"}
                    {" // "}
                    {track.character === "miles" ? "Miles's mix" : "Gwen's mix"}
                    {" // "}
                    {track.category === "score" ? "score" : track.bpm}
                  </span>
                  <div className="flex gap-3 text-[10px] font-bold">
                    <a
                      href={links.spotify}
                      target="_blank"
                      rel="noreferrer"
                      className="spider-btn-glitch text-[var(--muted)] hover:text-[var(--accent)]"
                    >
                      Spotify ↗
                    </a>
                    <a
                      href={links.youtube}
                      target="_blank"
                      rel="noreferrer"
                      className="spider-btn-glitch text-[var(--muted)] hover:text-[var(--accent)]"
                    >
                      YouTube ↗
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
        {visibleTracks.length > 10 && (
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((expanded) => !expanded)}
              className="spider-btn-glitch min-h-11 rounded-full border border-[var(--line)] bg-[var(--surface)] px-5 text-xs font-bold text-[var(--accent)]"
            >
              {showAll ? "Show Less" : `See All (${visibleTracks.length} tracks)`}
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
