"use client";

import { WorldMap } from "@/components/atlas/world-map";
import type { AtlasConflict, DetailConflict } from "@/lib/types";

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

export function ConflictTheatre({ conflict }: { conflict: DetailConflict }) {
  const year = Math.max(conflict.startYear, 1900);
  return (
    <WorldMap
      conflicts={[toAtlas(conflict)]}
      currentYear={year}
      selectedSlug={conflict.slug}
      onSelectConflict={() => {}}
      onHoverConflict={() => {}}
    />
  );
}
