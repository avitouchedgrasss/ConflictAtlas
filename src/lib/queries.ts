import { db } from "@/db";
import {
  countries,
  conflicts,
  conflictCountries,
  conflictEvents,
  conflictParties,
  references,
  countryMunProfiles,
} from "@/db/schema";
import { asc, eq } from "drizzle-orm";
import { COUNTRIES, CONFLICTS, MUN_PROFILES } from "@/db/seed-data";
import { COUNTRY_MAP } from "./geo";
import type {
  AtlasConflict,
  DetailConflict,
  ConflictListItem,
  CountryInfo,
  MunProfile,
} from "./types";

/* ---------------- seed-derived builders (fallback) ---------------- */

export function seedAtlas(): AtlasConflict[] {
  return CONFLICTS.map((c, i) => ({
    id: i + 1,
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
  }));
}

export function seedDetail(slug: string): DetailConflict | null {
  const idx = CONFLICTS.findIndex((c) => c.slug === slug);
  if (idx === -1) return null;
  const c = CONFLICTS[idx];
  const toInfo = (code: string): CountryInfo => {
    const found = COUNTRY_MAP.get(code);
    return {
      code,
      name: found?.name ?? code,
      region: found?.region ?? "—",
      flag: found?.flag ?? "🏳️",
      lat: found?.lat ?? 0,
      lon: found?.lon ?? 0,
    };
  };
  return {
    id: idx + 1,
    slug: c.slug,
    name: c.name,
    category: c.category,
    status: c.status,
    region: c.region,
    startYear: c.startYear,
    endYear: c.endYear,
    intensity: c.intensity,
    overview: c.overview,
    summary: c.summary,
    humanitarianImpact: c.humanitarianImpact,
    peaceEfforts: c.peaceEfforts,
    casualties: c.casualties,
    displaced: c.displaced,
    featured: c.featured,
    countries: c.countries.map((x) => ({ ...toInfo(x.code), role: x.role })),
    events: c.events.map((e) => ({
      year: e.year,
      date: e.date ?? null,
      title: e.title,
      description: e.description ?? null,
    })),
    parties: c.parties.map((p) => ({ name: p.name, type: p.type, side: p.side })),
    references: c.references.map((r) => ({ source: r.source, url: r.url ?? null })),
  };
}

export function seedAllDetails(): DetailConflict[] {
  return CONFLICTS.map((c) => seedDetail(c.slug)).filter((c): c is DetailConflict => !!c);
}

function groupBy<T, K extends string | number>(arr: T[], key: (x: T) => K): Map<K, T[]> {
  const m = new Map<K, T[]>();
  for (const x of arr) {
    const kk = key(x);
    const a = m.get(kk);
    if (a) a.push(x);
    else m.set(kk, [x]);
  }
  return m;
}

export async function getFullConflicts(): Promise<DetailConflict[]> {
  try {
    const [cRows, ccRows, evRows, paRows, rfRows] = await Promise.all([
      db.select().from(conflicts).orderBy(asc(conflicts.startYear)),
      db.select().from(conflictCountries),
      db.select().from(conflictEvents),
      db.select().from(conflictParties),
      db.select().from(references),
    ]);
    if (!cRows.length) return seedAllDetails();

    const countryLookup = new Map(COUNTRIES.map((c) => [c.code, c]));
    const toInfo = (code: string): CountryInfo => {
      const found = countryLookup.get(code);
      return {
        code,
        name: found?.name ?? code,
        region: found?.region ?? "—",
        flag: found?.flag ?? "🏳️",
        lat: found?.lat ?? 0,
        lon: found?.lon ?? 0,
      };
    };

    const ccBy = groupBy(ccRows, (r) => r.conflictId);
    const evBy = groupBy(evRows, (r) => r.conflictId);
    const paBy = groupBy(paRows, (r) => r.conflictId);
    const rfBy = groupBy(rfRows, (r) => r.conflictId);

    return cRows.map((r) => ({
      id: r.id,
      slug: r.slug,
      name: r.name,
      category: r.category,
      status: r.status,
      region: r.region,
      startYear: r.startYear,
      endYear: r.endYear,
      intensity: r.intensity,
      overview: r.overview,
      summary: r.summary,
      humanitarianImpact: r.humanitarianImpact,
      peaceEfforts: r.peaceEfforts,
      casualties: r.casualties,
      displaced: r.displaced,
      featured: r.featured,
      countries: (ccBy.get(r.id) ?? []).map((x) => ({ ...toInfo(x.numericCode), role: x.role })),
      events: (evBy.get(r.id) ?? [])
        .map((e) => ({ year: e.year, date: e.date, title: e.title, description: e.description }))
        .sort((a, b) => a.year - b.year),
      parties: (paBy.get(r.id) ?? []).map((p) => ({ name: p.name, type: p.type, side: p.side ?? "A" })),
      references: (rfBy.get(r.id) ?? []).map((x) => ({ source: x.source, url: x.url })),
    }));
  } catch {
    return seedAllDetails();
  }
}

function seedList(): ConflictListItem[] {
  return CONFLICTS.map((c) => ({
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
    countryFlags: Array.from(
      new Set(c.countries.map((x) => COUNTRY_MAP.get(x.code)?.flag).filter(Boolean)),
    ) as string[],
  }));
}

/* ---------------- DB queries ---------------- */

export async function getAtlasConflicts(): Promise<AtlasConflict[]> {
  try {
    const rows = await db.select().from(conflicts).orderBy(asc(conflicts.startYear));
    const links = await db.select().from(conflictCountries);
    const map = new Map<number, AtlasConflict>();
    for (const r of rows) {
      map.set(r.id, {
        id: r.id,
        slug: r.slug,
        name: r.name,
        category: r.category,
        status: r.status,
        region: r.region,
        startYear: r.startYear,
        endYear: r.endYear,
        intensity: r.intensity,
        summary: r.summary,
        featured: r.featured,
        countryCodes: [],
        primaryCodes: [],
      });
    }
    for (const l of links) {
      const c = map.get(l.conflictId);
      if (!c) continue;
      c.countryCodes.push(l.numericCode);
      if (l.role === "primary") c.primaryCodes.push(l.numericCode);
    }
    const result = [...map.values()];
    return result.length ? result : seedAtlas();
  } catch {
    return seedAtlas();
  }
}

export async function getConflictBySlug(slug: string): Promise<DetailConflict | null> {
  try {
    const [row] = await db.select().from(conflicts).where(eq(conflicts.slug, slug));
    if (!row) return seedDetail(slug);
    const [cc, ev, pa, rf] = await Promise.all([
      db.select().from(conflictCountries).where(eq(conflictCountries.conflictId, row.id)),
      db
        .select()
        .from(conflictEvents)
        .where(eq(conflictEvents.conflictId, row.id))
        .orderBy(asc(conflictEvents.year)),
      db.select().from(conflictParties).where(eq(conflictParties.conflictId, row.id)),
      db.select().from(references).where(eq(references.conflictId, row.id)),
    ]);

    const countryLookup = new Map(COUNTRIES.map((c) => [c.code, c]));
    const toInfo = (code: string): CountryInfo => {
      const found = countryLookup.get(code);
      return {
        code,
        name: found?.name ?? code,
        region: found?.region ?? "—",
        flag: found?.flag ?? "🏳️",
        lat: found?.lat ?? 0,
        lon: found?.lon ?? 0,
      };
    };

    return {
      id: row.id,
      slug: row.slug,
      name: row.name,
      category: row.category,
      status: row.status,
      region: row.region,
      startYear: row.startYear,
      endYear: row.endYear,
      intensity: row.intensity,
      overview: row.overview,
      summary: row.summary,
      humanitarianImpact: row.humanitarianImpact,
      peaceEfforts: row.peaceEfforts,
      casualties: row.casualties,
      displaced: row.displaced,
      featured: row.featured,
      countries: cc.map((x) => ({ ...toInfo(x.numericCode), role: x.role })),
      events: ev.map((e) => ({
        year: e.year,
        date: e.date,
        title: e.title,
        description: e.description,
      })),
      parties: pa.map((p) => ({ name: p.name, type: p.type, side: p.side ?? "A" })),
      references: rf.map((r) => ({ source: r.source, url: r.url })),
    };
  } catch {
    return seedDetail(slug);
  }
}

export async function getConflictsList(): Promise<ConflictListItem[]> {
  try {
    const rows = await db.select().from(conflicts).orderBy(asc(conflicts.startYear));
    const links = await db.select().from(conflictCountries);
    if (!rows.length) return seedList();
    const flagByConflict = new Map<number, string[]>();
    for (const l of links) {
      const arr = flagByConflict.get(l.conflictId) ?? [];
      const f = COUNTRY_MAP.get(l.numericCode)?.flag;
      if (f && !arr.includes(f)) arr.push(f);
      flagByConflict.set(l.conflictId, arr);
    }
    return rows.map((r) => ({
      slug: r.slug,
      name: r.name,
      category: r.category,
      status: r.status,
      region: r.region,
      startYear: r.startYear,
      endYear: r.endYear,
      intensity: r.intensity,
      summary: r.summary,
      featured: r.featured,
      countryFlags: flagByConflict.get(r.id) ?? [],
    }));
  } catch {
    return seedList();
  }
}

export async function getMunProfiles(): Promise<MunProfile[]> {
  const mapToProfile = (m: {
    numericCode: string;
    foreignPolicy: string;
    strategicInterests: string | null;
    allies: string | null;
    rivals: string | null;
    organizations: string | null;
    recentActions: string | null;
    summary: string | null;
  }): MunProfile => {
    const c = COUNTRY_MAP.get(m.numericCode);
    return {
      ...m,
      country: c
        ? {
            code: c.code,
            name: c.name,
            region: c.region,
            flag: c.flag,
            lat: c.lat,
            lon: c.lon,
          }
        : undefined,
    };
  };

  try {
    const rows = await db.select().from(countryMunProfiles);
    if (!rows.length) return MUN_PROFILES.map(mapToProfile);
    return rows.map(mapToProfile);
  } catch {
    return MUN_PROFILES.map(mapToProfile);
  }
}
