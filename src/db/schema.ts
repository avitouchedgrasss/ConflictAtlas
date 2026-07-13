import {
  pgTable,
  serial,
  text,
  integer,
  boolean,
  timestamp,
  primaryKey,
  real,
} from "drizzle-orm/pg-core";

/* ============================================================
   CONFLICT ATLAS — Database schema
   ============================================================ */

export const regions = [
  "Europe",
  "Middle East",
  "Africa",
  "Asia",
  "Americas",
  "Global",
] as const;

export const conflictStatus = [
  "Ongoing",
  "Ceasefire",
  "Frozen",
  "Resolved",
  "Historical",
] as const;

export const conflictCategories = [
  "Civil War",
  "Interstate War",
  "Border Dispute",
  "Insurgency",
  "Terrorism",
  "Peace Process",
  "Genocide",
  "War of Independence",
] as const;

export const countries = pgTable("countries", {
  id: serial("id").primaryKey(),
  numericCode: text("numeric_code").notNull().unique(),
  name: text("name").notNull(),
  region: text("region"),
  flag: text("flag"),
  lat: real("lat"),
  lon: real("lon"),
});

export const conflicts = pgTable("conflicts", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  category: text("category").notNull(),
  status: text("status").notNull(),
  region: text("region").notNull(),
  startYear: integer("start_year").notNull(),
  endYear: integer("end_year"),
  intensity: integer("intensity").default(3).notNull(),
  overview: text("overview").notNull(),
  summary: text("summary").notNull(),
  humanitarianImpact: text("humanitarian_impact"),
  peaceEfforts: text("peace_efforts"),
  casualties: text("casualties"),
  displaced: text("displaced"),
  featured: boolean("featured").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const conflictCountries = pgTable(
  "conflict_countries",
  {
    conflictId: integer("conflict_id")
      .notNull()
      .references(() => conflicts.id, { onDelete: "cascade" }),
    numericCode: text("numeric_code").notNull(),
    role: text("role").notNull().default("involved"),
  },
  (t) => [primaryKey({ columns: [t.conflictId, t.numericCode] })],
);

export const conflictEvents = pgTable("conflict_events", {
  id: serial("id").primaryKey(),
  conflictId: integer("conflict_id")
    .notNull()
    .references(() => conflicts.id, { onDelete: "cascade" }),
  year: integer("year").notNull(),
  date: text("date"),
  title: text("title").notNull(),
  description: text("description"),
});

export const conflictParties = pgTable("conflict_parties", {
  id: serial("id").primaryKey(),
  conflictId: integer("conflict_id")
    .notNull()
    .references(() => conflicts.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  type: text("type").notNull().default("state"),
  side: text("side").default("A"),
});

export const references = pgTable("references", {
  id: serial("id").primaryKey(),
  conflictId: integer("conflict_id")
    .notNull()
    .references(() => conflicts.id, { onDelete: "cascade" }),
  source: text("source").notNull(),
  url: text("url"),
});

export const countryMunProfiles = pgTable("country_mun_profiles", {
  id: serial("id").primaryKey(),
  numericCode: text("numeric_code").notNull().unique(),
  foreignPolicy: text("foreign_policy").notNull(),
  strategicInterests: text("strategic_interests"),
  allies: text("allies"),
  rivals: text("rivals"),
  organizations: text("organizations"),
  recentActions: text("recent_actions"),
  summary: text("summary"),
});

export type ConflictRow = typeof conflicts.$inferSelect;
export type ConflictEventRow = typeof conflictEvents.$inferSelect;
