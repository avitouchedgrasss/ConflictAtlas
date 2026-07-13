import { COUNTRIES } from "@/db/seed-data";

export const COUNTRY_MAP = new Map<string, (typeof COUNTRIES)[number]>();
for (const c of COUNTRIES) {
  // first occurrence wins (avoids duplicate-code collisions)
  if (!COUNTRY_MAP.has(c.code)) COUNTRY_MAP.set(c.code, c);
}

export function countryName(code: string): string {
  return COUNTRY_MAP.get(code)?.name ?? code;
}

/** Active = overlapping a given year. Ongoing conflicts (null end) are open-ended. */
export function isActiveInYear(
  start: number,
  end: number | null,
  year: number,
): boolean {
  if (year < start) return false;
  if (end === null) return year <= new Date().getFullYear() + 1;
  return year <= end;
}

export interface StatusMeta {
  label: string;
  token: string; // css var token name, e.g. "--status-active"
  hex: (theme: "dark" | "light") => string;
  short: string;
}

const STATUS_META: Record<string, { short: string; dark: string; light: string }> = {
  Ongoing: { short: "Active", dark: "#f0583a", light: "#d8401f" },
  Ceasefire: { short: "Ceasefire", dark: "#5fa37a", light: "#3f8059" },
  Frozen: { short: "Frozen", dark: "#f2a93c", light: "#b9760f" },
  Resolved: { short: "Resolved", dark: "#7c8694", light: "#5c6470" },
  Historical: { short: "Historical", dark: "#7c8694", light: "#5c6470" },
};

export function statusColor(status: string, theme: "dark" | "light" = "dark"): string {
  return (STATUS_META[status] ?? STATUS_META.Resolved)[theme];
}

export function statusShort(status: string): string {
  return (STATUS_META[status] ?? STATUS_META.Resolved).short;
}

export const CATEGORY_LABELS = [
  "Civil War",
  "Interstate War",
  "Border Dispute",
  "Insurgency",
  "Terrorism",
  "Peace Process",
  "Genocide",
  "War of Independence",
] as const;

export const REGIONS = ["Global", "Europe", "Middle East", "Africa", "Asia", "Americas"] as const;
