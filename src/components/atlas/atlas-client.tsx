"use client";

import { useMemo, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Search, X, Layers } from "lucide-react";
import { WorldMap } from "./world-map";
import { TimelineSlider } from "./timeline-slider";
import { ConflictPanel } from "./conflict-panel";
import { AnimatedNumber, Kicker, Reveal } from "@/components/ui/motion";
import { CATEGORY_LABELS, isActiveInYear, statusColor } from "@/lib/geo";
import type { AtlasConflict, DetailConflict } from "@/lib/types";
import { cn } from "@/lib/utils";

const MIN_YEAR = 1900;
const MAX_YEAR = 2025;

const STATUS_LEGEND = [
  { label: "Ongoing", status: "Ongoing" },
  { label: "Frozen", status: "Frozen" },
  { label: "Ceasefire", status: "Ceasefire" },
  { label: "Resolved", status: "Resolved" },
];

function toAtlas(c: DetailConflict): AtlasConflict {
  return {
    id: c.id,
    slug: c.slug,
    name: c.name,
    category: c.category,
    status: c.status,
    region: c.region,
    startYear: c.startYear,
    endYear: c.endYear,
    intensity: c.intensity,
    summary: c.summary,
    featured: c.featured,
    countryCodes: c.countries.map((x) => x.code),
    primaryCodes: c.countries.filter((x) => x.role === "primary").map((x) => x.code),
  };
}

export function AtlasClient({ conflicts }: { conflicts: DetailConflict[] }) {
  const [year, setYear] = useState(MAX_YEAR);
  const [playing, setPlaying] = useState(false);
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [statusMode, setStatusMode] = useState<"all" | "ongoing" | "historical">("all");
  const [categories, setCategories] = useState<Set<string>>(new Set());

  const atlas = useMemo(() => conflicts.map(toAtlas), [conflicts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return atlas.filter((c) => {
      if (statusMode === "ongoing" && c.endYear !== null) return false;
      if (statusMode === "historical" && c.endYear === null) return false;
      if (categories.size && !categories.has(c.category)) return false;
      if (q) {
        const hay = `${c.name} ${c.region} ${c.category} ${c.summary}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [atlas, query, statusMode, categories]);

  const selected = useMemo(
    () => conflicts.find((c) => c.slug === selectedSlug) ?? null,
    [conflicts, selectedSlug],
  );

  const activeNow = filtered.filter((c) => isActiveInYear(c.startYear, c.endYear, year));

  function toggleCategory(cat: string) {
    setCategories((prev) => {
      const next = new Set(prev);
      if (next.has(cat)) next.delete(cat);
      else next.add(cat);
      return next;
    });
  }

  return (
    <div className="mx-auto max-w-[88rem] px-4 pb-16 pt-28 sm:px-6 lg:pt-32">
      {/* header */}
      <div className="mb-7 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <Kicker>The Living Atlas</Kicker>
          <Reveal>
            <h1 className="mt-4 font-display text-5xl leading-[0.95] tracking-tight sm:text-6xl">
              A century of conflict,
              <span className="text-gradient-accent"> mapped in motion.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
              Scrub through 125 years of history. Watch borders ignite and cool as
              conflicts begin, escalate, and resolve — then open any nation for the
              full story.
            </p>
          </Reveal>
        </div>

        {/* legend + stats */}
        <div className="flex flex-col gap-3">
          <div className="glass flex flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl px-4 py-3">
            {STATUS_LEGEND.map((s) => (
              <span key={s.label} className="inline-flex items-center gap-1.5 text-xs text-foreground/70">
                <span className="h-2 w-2 rounded-full" style={{ background: statusColor(s.status, "dark") }} />
                {s.label}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-2">
            <MiniStat label="Tracked" value={filtered.length} />
            <MiniStat label="Active · " suffix={String(year)} value={activeNow.length} />
            <MiniStat label="Ongoing" value={atlas.filter((c) => c.endYear === null).length} />
          </div>
        </div>
      </div>

      {/* filter bar */}
      <div className="glass mb-4 flex flex-col gap-3 rounded-2xl p-3 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search conflicts, nations, regions…"
            className="w-full rounded-xl border border-border-subtle bg-background/40 py-2.5 pl-9 pr-9 text-sm outline-none transition-colors placeholder:text-muted-2 focus:border-accent/50"
          />
          {query && (
            <button onClick={() => setQuery("")} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted hover:text-foreground">
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="skeuo-inset flex rounded-xl p-0.5">
          {(["all", "ongoing", "historical"] as const).map((m) => (
            <button
              key={m}
              onClick={() => setStatusMode(m)}
              className={cn(
                "rounded-lg px-3 py-1.5 text-xs font-medium capitalize transition-colors",
                statusMode === m ? "bg-foreground text-background" : "text-muted hover:text-foreground",
              )}
            >
              {m}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 lg:pb-0">
          <span className="hidden items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-muted-2 lg:inline-flex">
            <Layers className="h-3 w-3" /> Type
          </span>
          {CATEGORY_LABELS.map((cat) => (
            <button
              key={cat}
              onClick={() => toggleCategory(cat)}
              className={cn(
                "whitespace-nowrap rounded-lg border px-2.5 py-1 text-[11px] transition-colors",
                categories.has(cat)
                  ? "border-accent/40 bg-accent/12 text-foreground"
                  : "border-border-subtle text-muted hover:text-foreground",
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* map */}
      <div className="relative h-[60vh] min-h-[440px] w-full overflow-hidden rounded-[2rem] glass p-1.5">
        <WorldMap
          conflicts={filtered}
          currentYear={year}
          selectedSlug={selectedSlug}
          onSelectConflict={setSelectedSlug}
          onHoverConflict={() => {}}
        />
        <AnimatePresence>
          {selected && <ConflictPanel conflict={selected} onClose={() => setSelectedSlug(null)} />}
        </AnimatePresence>

        {/* year watermark */}
        <div className="pointer-events-none absolute left-5 top-4 z-10 select-none">
          <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted">Year in view</div>
          <div className="font-display text-5xl leading-none tabular-nums text-foreground/15 sm:text-7xl">
            {year}
          </div>
        </div>
      </div>

      {/* timeline */}
      <div className="mt-4">
        <TimelineSlider
          conflicts={filtered}
          year={year}
          min={MIN_YEAR}
          max={MAX_YEAR}
          playing={playing}
          onPlayingChange={setPlaying}
          onChange={setYear}
        />
      </div>
    </div>
  );
}

function MiniStat({
  label,
  value,
  suffix,
}: {
  label: string;
  value: number;
  suffix?: string;
}) {
  return (
    <div className="skeuo-inset rounded-xl px-3 py-2.5">
      <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">{label}{suffix}</div>
      <div className="font-display text-2xl leading-none tabular-nums">
        <AnimatedNumber value={value} />
      </div>
    </div>
  );
}
