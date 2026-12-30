"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

export type SpiderCharacter = "miles" | "gwen";
export type AvatarTransitionPhase = "idle" | "out" | "hidden" | "in";

type SpiderThemeContextValue = {
  character: SpiderCharacter;
  isDark: boolean;
  transitionPhase: AvatarTransitionPhase;
  isTransitioning: boolean;
  setCharacter: (character: SpiderCharacter) => void;
  toggleTheme: () => void;
};

const SpiderThemeContext = createContext<SpiderThemeContextValue | null>(null);

export function SpiderThemeProvider({ children }: { children: ReactNode }) {
  const [character, updateCharacter] = useState<SpiderCharacter>("miles");
  const [isDark, updateIsDark] = useState(false);
  const [transitionPhase, setTransitionPhase] =
    useState<AvatarTransitionPhase>("idle");
  const isTransitioning = useRef(false);
  const timers = useRef<number[]>([]);

  useEffect(
    () => () => {
      timers.current.forEach((timer) => window.clearTimeout(timer));
    },
    [],
  );

  const transition = useCallback((update: () => void) => {
    if (isTransitioning.current) {
      return;
    }

    isTransitioning.current = true;
    setTransitionPhase("out");
    timers.current = [
      window.setTimeout(() => {
        update();
        setTransitionPhase("hidden");
      }, 200),
      window.setTimeout(() => setTransitionPhase("in"), 230),
      window.setTimeout(() => {
        setTransitionPhase("idle");
        isTransitioning.current = false;
        timers.current = [];
      }, 450),
    ];
  }, []);

  const setCharacter = useCallback(
    (nextCharacter: SpiderCharacter) => {
      if (nextCharacter === character) {
        return;
      }

      transition(() => updateCharacter(nextCharacter));
    },
    [character, transition],
  );

  const toggleTheme = useCallback(() => {
    transition(() => updateIsDark((current) => !current));
  }, [transition]);

  const value = useMemo(
    () => ({
      character,
      isDark,
      transitionPhase,
      isTransitioning: transitionPhase !== "idle",
      setCharacter,
      toggleTheme,
    }),
    [character, isDark, transitionPhase, setCharacter, toggleTheme],
  );

  useEffect(() => {
    const theme = isDark ? "dark" : "light";

    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.character = character;
    document.body.dataset.theme = theme;
    document.body.dataset.character = character;
  }, [character, isDark]);

  return (
    <SpiderThemeContext.Provider value={value}>
      <div
        className="theme-application"
        data-character={character}
        data-theme={isDark ? "dark" : "light"}
      >
        {children}
      </div>
    </SpiderThemeContext.Provider>
  );
}

export function useSpiderTheme() {
  const context = useContext(SpiderThemeContext);

  if (!context) {
    throw new Error("useSpiderTheme must be used within SpiderThemeProvider");
  }

  return context;
}
