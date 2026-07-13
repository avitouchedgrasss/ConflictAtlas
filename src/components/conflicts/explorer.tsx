"use client";

import { useMemo, useState } from "react";
import { Search, X, ArrowUpDown } from "lucide-react";
import { ConflictCard } from "@/components/conflict-card";
import { CATEGORY_LABELS, REGIONS } from "@/lib/geo";
import type { ConflictListItem } from "@/lib/types";
import { cn } from "@/lib/utils";

type SortKey = "recent" | "oldest" | "name" | "intensity";

export function ConflictsExplorer({
  list,
  initialStatus = "all",
  initialCategory,
}: {
  list: ConflictListItem[];
  initialStatus?: "all" | "ongoing" | "historical";
  initialCategory?: string;
}) {
  const [query, setQuery] = useState("");
  const [statusMode, setStatusMode] = useState<"all" | "ongoing" | "historical">(initialStatus);
  const [categories, setCategories] = useState<Set<string>>(
    initialCategory ? new Set([initialCategory]) : new Set(),
  );
  const [regions, setRegions] = useState<Set<string>>(new Set());
  const [sort, setSort] = useState<SortKey>("recent");

  function toggle(set: Set<string>, val: string, setter: (s: Set<string>) => void) {
    const next = new Set(set);
    if (next.has(val)) next.delete(val);
    else next.add(val);
    setter(next);
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const out = list.filter((c) => {
      if (statusMode === "ongoing" && c.endYear !== null) return false;
      if (statusMode === "historical" && c.endYear === null) return false;
      if (categories.size && !categories.has(c.category)) return false;
      if (regions.size && !regions.has(c.region)) return false;
      if (q && !`${c.name} ${c.region} ${c.category} ${c.summary}`.toLowerCase().includes(q))
        return false;
      return true;
    });
    out.sort((a, b) => {
      if (sort === "name") return a.name.localeCompare(b.name);
      if (sort === "intensity") return b.intensity - a.intensity;
      if (sort === "oldest") return a.startYear - b.startYear;
      return b.startYear - a.startYear;
    });
    return out;
  }, [list, query, statusMode, categories, regions, sort]);

  return (
    <div>
      {/* filter bar */}
      <div className="glass sticky top-20 z-20 mb-8 flex flex-col gap-3 rounded-2xl p-3 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by conflict, nation, region…"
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

        <div className="flex items-center gap-1.5">
          <ArrowUpDown className="h-3.5 w-3.5 text-muted-2" />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="skeuo-inset rounded-lg px-2.5 py-1.5 text-xs outline-none"
          >
            <option value="recent">Newest</option>
            <option value="oldest">Oldest</option>
            <option value="name">A–Z</option>
            <option value="intensity">Intensity</option>
          </select>
        </div>
      </div>

      {/* chips */}
      <div className="mb-8 space-y-3">
        <ChipRow
          label="Type"
          options={[...CATEGORY_LABELS]}
          selected={categories}
          onToggle={(v) => toggle(categories, v, setCategories)}
        />
        <ChipRow
          label="Region"
          options={[...REGIONS]}
          selected={regions}
          onToggle={(v) => toggle(regions, v, setRegions)}
        />
      </div>

      <div className="mb-6 font-mono text-xs uppercase tracking-wider text-muted">
        {filtered.length} {filtered.length === 1 ? "conflict" : "conflicts"}
      </div>

      {filtered.length ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((c, i) => (
            <ConflictCard key={c.slug} c={c} index={i} />
          ))}
        </div>
      ) : (
        <div className="glass rounded-3xl py-24 text-center">
          <p className="font-display text-2xl">No conflicts match.</p>
          <p className="mt-2 text-sm text-muted">Try clearing a filter.</p>
        </div>
      )}
    </div>
  );
}

function ChipRow({
  label,
  options,
  selected,
  onToggle,
}: {
  label: string;
  options: string[];
  selected: Set<string>;
  onToggle: (v: string) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="mr-1 font-mono text-[10px] uppercase tracking-wider text-muted-2">{label}</span>
      {options.map((o) => (
        <button
          key={o}
          onClick={() => onToggle(o)}
          className={cn(
            "whitespace-nowrap rounded-lg border px-2.5 py-1 text-[11px] transition-colors",
            selected.has(o)
              ? "border-accent/40 bg-accent/12 text-foreground"
              : "border-border-subtle text-muted hover:text-foreground",
          )}
        >
          {o}
        </button>
      ))}
    </div>
  );
}
