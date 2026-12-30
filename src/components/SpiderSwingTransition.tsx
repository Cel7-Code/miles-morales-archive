"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useSpiderTheme } from "@/context/SpiderThemeContext";

export default function SpiderSwingTransition() {
  const pathname = usePathname();
  const { character } = useSpiderTheme();
  const previousPathname = useRef(pathname);
  const [swingPathname, setSwingPathname] = useState<string | null>(null);
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    if (previousPathname.current === pathname) {
      return;
    }

    previousPathname.current = pathname;
    setSwingPathname(pathname);
    setIsFadingOut(false);

    const fadeTimeoutId = window.setTimeout(() => {
      setIsFadingOut(true);
    }, 700);
    const cleanupTimeoutId = window.setTimeout(() => {
      setSwingPathname(null);
      setIsFadingOut(false);
    }, 850);

    return () => {
      window.clearTimeout(fadeTimeoutId);
      window.clearTimeout(cleanupTimeoutId);
    };
  }, [pathname]);

  const isActive = swingPathname !== null;

  return (
    <div
      aria-hidden="true"
      className={`spider-swing-overlay pointer-events-none fixed inset-0 z-[100] overflow-hidden ${
        isActive ? (isFadingOut ? "is-fading" : "is-active") : "is-hidden"
      }`}
      data-character={character}
    >
      {isActive && (
        <div className="spider-swing-scene" key={swingPathname}>
          <div className="spider-swing-backdrop">
            <div className="spider-swing-glitch-layer">
              <div className="spider-swing-halftone" />
            </div>
          </div>
          <div className="spider-swing-figure z-20">
            <svg
              viewBox="0 0 360 460"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-full w-full overflow-visible"
            >
              <path
                d="M190 -720L194 120"
                stroke="white"
                strokeLinecap="round"
                strokeWidth="2"
                opacity=".95"
              />
              <g stroke="#05050A" strokeLinecap="round" strokeLinejoin="round">
                <path
                  d="M175 173L128 131L83 79"
                  strokeWidth="27"
                />
                <path
                  d="M205 163L237 119L192 119"
                  strokeWidth="25"
                />
                <path
                  d="M167 219L118 263L74 245"
                  strokeWidth="34"
                />
                <path
                  d="M204 218L248 252L289 225"
                  strokeWidth="34"
                />
                <path
                  d="M165 165C171 148 193 142 210 157L230 193L211 232L168 227L151 192L165 165Z"
                  fill="#080910"
                  strokeWidth="9"
                />
                <path
                  d="M182 153C183 139 185 128 191 119"
                  strokeWidth="17"
                />
                <path
                  d="M190 119L190 102"
                  stroke="white"
                  strokeWidth="7"
                />
                <path
                  className="spider-swing-accent"
                  d="M165 178L182 168L178 187L161 195L165 178Z"
                  fill="#FF2A3C"
                  stroke="#FF2A3C"
                  strokeWidth="2"
                />
                <path
                  className="spider-swing-accent"
                  d="M198 169L216 178L221 195L205 187L198 169Z"
                  fill="#FF2A3C"
                  stroke="#FF2A3C"
                  strokeWidth="2"
                />
                <path
                  className="spider-swing-accent"
                  d="M185 184L195 190L185 202L175 193L185 184Z"
                  fill="#FF2A3C"
                  stroke="#FF2A3C"
                  strokeWidth="2"
                />
                <path
                  d="M190 117C173 115 162 101 164 82C166 62 183 48 204 50C225 52 237 68 233 87C230 105 212 120 190 117Z"
                  fill="#090A10"
                  strokeWidth="8"
                />
                <path
                  d="M176 83C182 76 189 74 196 77L189 91C183 93 178 91 174 88L176 83Z"
                  fill="white"
                  stroke="white"
                  strokeWidth="3"
                />
                <path
                  d="M207 77C214 76 221 79 224 84L221 90C216 93 210 93 204 90L201 78L207 77Z"
                  fill="white"
                  stroke="white"
                  strokeWidth="3"
                />
              </g>
              <path
                className="spider-swing-accent"
                d="M164 166L180 180L194 168M157 191L179 199L196 188M164 216L184 209L204 219"
                stroke="#FF2A3C"
                strokeLinecap="round"
                strokeWidth="4"
              />
              <path
                d="M82 79L62 67M82 79L88 57M83 79L104 77"
                stroke="white"
                strokeLinecap="round"
                strokeWidth="3"
              />
            </svg>
          </div>
        </div>
      )}
    </div>
  );
}
