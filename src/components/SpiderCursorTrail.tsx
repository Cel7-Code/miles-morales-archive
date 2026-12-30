"use client";

import { useEffect, useRef, useState } from "react";
import { useSpiderTheme } from "@/context/SpiderThemeContext";

type TrailParticle = {
  id: number;
  x: number;
  y: number;
  size: number;
};

const PARTICLE_LIFETIME = 260;
const MAX_ACTIVE_PARTICLES = 7;
const MIN_SPAWN_INTERVAL = 28;
const MIN_TRAVEL_DISTANCE = 10;

export default function SpiderCursorTrail() {
  const { character } = useSpiderTheme();
  const [particles, setParticles] = useState<TrailParticle[]>([]);
  const nextId = useRef(0);
  const lastSpawn = useRef<{ x: number; y: number; time: number } | null>(
    null,
  );
  const timers = useRef(new Map<number, number>());

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) {
      return;
    }

    const activeTimers = timers.current;

    const handleMouseMove = (event: MouseEvent) => {
      const now = performance.now();
      const previous = lastSpawn.current;

      if (previous) {
        const distance = Math.hypot(
          event.clientX - previous.x,
          event.clientY - previous.y,
        );
        if (
          now - previous.time < MIN_SPAWN_INTERVAL &&
          distance < MIN_TRAVEL_DISTANCE
        ) {
          return;
        }
      }

      const id = ++nextId.current;
      const particle: TrailParticle = {
        id,
        x: event.clientX,
        y: event.clientY,
        size: 4 + (id % 4),
      };

      lastSpawn.current = {
        x: event.clientX,
        y: event.clientY,
        time: now,
      };

      setParticles((current) => [
        ...current.slice(-(MAX_ACTIVE_PARTICLES - 1)),
        particle,
      ]);

      const timer = window.setTimeout(() => {
        setParticles((current) => current.filter((item) => item.id !== id));
        activeTimers.delete(id);
      }, PARTICLE_LIFETIME);
      activeTimers.set(id, timer);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      activeTimers.forEach((timer) => window.clearTimeout(timer));
      activeTimers.clear();
      lastSpawn.current = null;
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="spider-cursor-trail pointer-events-none fixed inset-0 z-50"
      data-character={character}
    >
      {particles.map((particle) => (
        <span
          key={particle.id}
          className="spider-cursor-spark"
          style={{
            left: particle.x,
            top: particle.y,
            width: particle.size,
            height: particle.size,
          }}
        />
      ))}
    </div>
  );
}
