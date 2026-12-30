"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSpiderTheme } from "@/context/SpiderThemeContext";

const links = [
  { label: "Home", href: "/" },
  { label: "Biodata", href: "/bio" },
  { label: "Albums", href: "/albums" },
  { label: "Songs", href: "/songs" },
  { label: "Multiverse", href: "/multiverse" },
];

export default function Footer() {
  const pathname = usePathname();
  const {
    character,
    isDark,
    isTransitioning,
    setCharacter,
    toggleTheme,
  } = useSpiderTheme();
  const dimension = character === "miles" ? "EARTH-1610B" : "EARTH-65";

  return (
    <footer
      className="site-footer mt-auto border-t border-[var(--line)] bg-[var(--background)] pb-24 pt-8 sm:pb-16 sm:pt-12"
      data-character={character}
      data-theme={isDark ? "dark" : "light"}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        <div className="footer-field-note relative overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-8">
          <span className="relative z-10 text-[10px] font-black uppercase tracking-[0.24em] text-[var(--accent)]">
            Multiverse field note // 01
          </span>
          <p className="relative z-10 mt-3 max-w-3xl text-xl font-black leading-snug tracking-tight sm:text-2xl">
            {character === "miles"
              ? "A mask is only the beginning; what matters is the choice to show up."
              : "Across every dimension, finding your own rhythm can change the whole story."}
          </p>
          <span
            aria-hidden="true"
            className="footer-field-note__mark absolute -right-4 -top-10 select-none text-[150px] font-black leading-none text-[var(--accent)] opacity-[0.07] sm:text-[190px]"
          >
            {character === "miles" ? "1610" : "65"}
          </span>
        </div>

        <div className="grid gap-9 border-b border-[var(--line)] py-9 md:grid-cols-3 md:gap-8 lg:py-11">
          <section aria-labelledby="footer-brand">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-[var(--accent)] text-white">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-6">
                  <path
                    d="M12 2.8v18.4M3.9 7.1l16.2 9.8M3.9 16.9l16.2-9.8M7.4 4.7l9.2 14.6M16.6 4.7 7.4 19.3"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="1.25"
                  />
                  <circle cx="12" cy="12" r="2.25" fill="currentColor" />
                </svg>
              </span>
              <span>
                <span id="footer-brand" className="block text-sm font-black uppercase tracking-[0.12em]">
                  Spider-Verse
                </span>
                <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--muted)]">
                  Character archive
                </span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-[var(--muted)]">
              A fan-made field guide to two Spider-heroes, their stories, and
              the worlds that connect them.
            </p>
            <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-2 font-mono text-[10px] font-bold tracking-wider text-[var(--accent)]">
              <span className="size-1.5 rounded-full bg-[var(--accent)]" />
              CURRENT DIMENSION: {dimension}
            </span>
          </section>

          <nav aria-label="Footer navigation">
            <h2 className="text-xs font-black uppercase tracking-[0.2em] text-[var(--muted)]">
              Explore the archive
            </h2>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1">
              {links.map((link) => {
                const active =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname === link.href ||
                      pathname.startsWith(`${link.href}/`);

                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={`spider-nav-link inline-flex min-h-10 items-center text-sm font-semibold text-[var(--muted)] hover:text-[var(--foreground)]${active ? " spider-nav-link-active" : ""}`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <section aria-labelledby="footer-switches">
            <h2 id="footer-switches" className="text-xs font-black uppercase tracking-[0.2em] text-[var(--muted)]">
              Quick universe controls
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() =>
                  setCharacter(character === "miles" ? "gwen" : "miles")
                }
                disabled={isTransitioning}
                className="spider-btn-glitch min-h-11 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 text-xs font-bold transition hover:border-[var(--accent)] disabled:cursor-wait"
              >
                Switch to {character === "miles" ? "Gwen" : "Miles"}
              </button>
              <button
                type="button"
                onClick={toggleTheme}
                disabled={isTransitioning}
                aria-pressed={isDark}
                className={`spider-btn-glitch min-h-11 rounded-full border px-4 text-xs font-bold transition disabled:cursor-wait ${
                  isDark
                    ? "border-white/20 bg-white/5 text-white hover:bg-white/10"
                    : "border-zinc-900/15 bg-zinc-900/5 text-zinc-900 hover:bg-zinc-900/10"
                }`}
              >
                Toggle {isDark ? "Light" : "Dark"} Mode
              </button>
            </div>
            <p className="mt-4 text-xs leading-5 text-[var(--muted)]">
              {character === "miles"
                ? "Brooklyn signal locked. Earth-1610B."
                : "Earth-65 signal locked. Keep the beat."}
            </p>
          </section>
        </div>

        <div className="flex flex-col gap-2 pt-5 text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
          <span>Independent fan-made character archive</span>
          <span>Across dimensions // choose your own path</span>
        </div>
      </div>
    </footer>
  );
}
