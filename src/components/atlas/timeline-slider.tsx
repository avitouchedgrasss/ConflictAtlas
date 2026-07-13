"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Play, Pause, SkipBack, Rewind, FastForward } from "lucide-react";
import type { AtlasConflict } from "@/lib/types";
import { isActiveInYear, statusColor } from "@/lib/geo";
import { clamp } from "@/lib/utils";

const DECADES = [1900, 1920, 1940, 1960, 1980, 2000, 2020];

export function TimelineSlider({
  conflicts,
  year,
  min,
  max,
  playing,
  onPlayingChange,
  onChange,
}: {
  conflicts: AtlasConflict[];
  year: number;
  min: number;
  max: number;
  playing: boolean;
  onPlayingChange: (v: boolean) => void;
  onChange: (y: number) => void;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const yearRef = useRef(year);
  yearRef.current = year;

  const pct = (year - min) / (max - min);
  const activeCount = conflicts.filter((c) => isActiveInYear(c.startYear, c.endYear, year)).length;

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      const next = yearRef.current >= max ? min : yearRef.current + 1;
      onChange(next);
    }, 230);
    return () => clearInterval(id);
  }, [playing, min, max, onChange]);

  function setFromClientX(clientX: number) {
    const el = trackRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const p = clamp((clientX - r.left) / r.width, 0, 1);
    onChange(Math.round(min + p * (max - min)));
  }

  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (dragging.current) setFromClientX(e.clientX);
    };
    const up = () => (dragging.current = false);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, [min, max, onChange]);

  return (
    <div className="skeuo-deck grain relative overflow-hidden rounded-[1.75rem] p-4 sm:p-6">
      <div className="pointer-events-none absolute inset-x-0 top-0 z-0 h-px divider-glow" />

      <div className="relative z-10 grid items-center gap-5 sm:grid-cols-[auto_1fr_auto]">
        {/* transport */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => onChange(min)}
            className="skeuo-btn flex h-10 w-10 items-center justify-center rounded-full text-foreground/80"
            aria-label="To start"
          >
            <SkipBack className="h-4 w-4" />
          </button>
          <button
            onClick={() => onPlayingChange(!playing)}
            className="group relative flex h-12 w-12 items-center justify-center rounded-full text-background"
            style={{
              background: "linear-gradient(180deg, color-mix(in oklab, var(--accent) 92%, white 8%), var(--accent))",
              boxShadow: "0 8px 24px -8px color-mix(in oklab, var(--accent) 70%, transparent), inset 0 1px 0 rgba(255,255,255,0.4)",
            }}
            aria-label={playing ? "Pause" : "Play"}
          >
            {playing ? <Pause className="h-5 w-5" /> : <Play className="ml-0.5 h-5 w-5" />}
            <span className="absolute inset-0 rounded-full ring-1 ring-white/20" />
          </button>
          <div className="ml-1 hidden flex-col items-start sm:flex">
            <span className="font-mono text-[9px] uppercase tracking-[0.28em] text-muted">Sweep</span>
            <span className="font-mono text-[10px] text-foreground/60">125 years</span>
          </div>
        </div>

        {/* track */}
        <div className="relative px-1">
          <div
            ref={trackRef}
            className="skeuo-inset relative h-14 cursor-pointer rounded-2xl"
            onPointerDown={(e) => {
              dragging.current = true;
              setFromClientX(e.clientX);
            }}
          >
            {/* progress fill */}
            <div
              className="absolute inset-y-0 left-0 rounded-2xl"
              style={{
                width: `${pct * 100}%`,
                background:
                  "linear-gradient(90deg, color-mix(in oklab, var(--accent) 0%, transparent), color-mix(in oklab, var(--accent) 40%, transparent) 60%, color-mix(in oklab, var(--accent) 70%, transparent))",
                transition: "width 0.18s ease-out",
              }}
            />
            {/* shimmer line */}
            <div
              className="absolute inset-y-2 w-px"
              style={{
                left: `${pct * 100}%`,
                background: "linear-gradient(180deg, transparent, var(--accent), transparent)",
                transition: "left 0.18s ease-out",
              }}
            />

            {/* conflict ticks */}
            {conflicts.map((c) => {
              const tp = (c.startYear - min) / (max - min);
              const passed = year >= c.startYear;
              return (
                <div
                  key={c.slug}
                  className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${tp * 100}%` }}
                  title={`${c.name} · ${c.startYear}`}
                >
                  <div
                    className="h-7 w-[2px] rounded-full transition-all duration-300"
                    style={{
                      background: passed ? statusColor(c.status, "dark") : "color-mix(in oklab, var(--foreground) 18%, transparent)",
                      boxShadow: passed ? `0 0 10px ${statusColor(c.status, "dark")}` : "none",
                      opacity: passed ? 1 : 0.4,
                    }}
                  />
                </div>
              );
            })}

            {/* decade labels */}
            <div className="pointer-events-none absolute inset-x-0 -bottom-5 flex justify-between px-1">
              {DECADES.map((d) => (
                <span
                  key={d}
                  className="font-mono text-[9px] tabular-nums text-muted-2"
                  style={{ position: "absolute", left: `${((d - min) / (max - min)) * 100}%`, transform: "translateX(-50%)" }}
                >
                  {d}
                </span>
              ))}
            </div>
          </div>

          {/* handle capsule */}
          <motion.div
            className="pointer-events-none absolute top-1/2 z-20 -translate-x-1/2 -translate-y-1/2"
            style={{ left: `calc(${pct * 100}% + 4px)` }}
            animate={{ left: `calc(${pct * 100}% + 4px)` }}
            transition={{ type: "spring", stiffness: 500, damping: 40 }}
          >
            <div
              className="relative flex h-[4.5rem] w-12 items-center justify-center rounded-2xl"
              style={{
                background: "linear-gradient(180deg, var(--surface-3), var(--surface))",
                border: "1px solid var(--border-strong)",
                boxShadow:
                  "0 10px 30px -8px rgba(0,0,0,0.6), inset 0 1px 0 var(--glass-hi), inset 0 -2px 6px rgba(0,0,0,0.4)",
              }}
            >
              <div className="absolute inset-x-2 top-1.5 h-1/3 rounded-full bg-white/5" />
              <div className="flex flex-col items-center leading-none">
                <span className="font-mono text-[7px] uppercase tracking-[0.2em] text-muted">Year</span>
                <span className="font-display text-lg font-medium tabular-nums text-foreground">{year}</span>
              </div>
              <div className="absolute -bottom-2 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-b border-r" style={{ borderColor: "var(--border-strong)", background: "var(--surface)" }} />
            </div>
          </motion.div>
        </div>

        {/* readout */}
        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="font-mono text-[9px] uppercase tracking-[0.28em] text-muted">Viewing</div>
            <div className="font-display text-4xl leading-none tabular-nums text-foreground sm:text-5xl">
              {year}
            </div>
          </div>
          <div className="hidden h-12 w-px bg-border-subtle sm:block" />
          <div className="hidden text-left sm:block">
            <div className="font-mono text-[9px] uppercase tracking-[0.28em] text-muted">Active</div>
            <div className="font-display text-4xl leading-none tabular-nums text-gradient-accent">
              {String(activeCount).padStart(2, "0")}
            </div>
          </div>
        </div>
      </div>

      {/* speed hint */}
      <div className="relative z-10 mt-3 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.22em] text-muted-2">
        <span className="inline-flex items-center gap-1.5">
          <Rewind className="h-3 w-3" /> Drag or scrub the timeline
        </span>
        <span className="inline-flex items-center gap-1.5">
          Scroll the map to zoom <FastForward className="h-3 w-3" />
        </span>
      </div>
    </div>
  );
}
