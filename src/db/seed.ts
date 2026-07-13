import { db } from "./index";
import {
  countries,
  conflicts,
  conflictCountries,
  conflictEvents,
  conflictParties,
  references,
  countryMunProfiles,
} from "./schema";
import { COUNTRIES, CONFLICTS, MUN_PROFILES } from "./seed-data";

async function seed() {
  console.log("🌱 Seeding Conflict Atlas…");

  await db.transaction(async (tx) => {
    await tx.delete(countryMunProfiles);
    await tx.delete(references);
    await tx.delete(conflictParties);
    await tx.delete(conflictEvents);
    await tx.delete(conflictCountries);
    await tx.delete(conflicts);
    await tx.delete(countries);

    // Countries (dedupe by numeric code)
    const seenCodes = new Set<string>();
    await tx.insert(countries).values(
      COUNTRIES.filter((c) => {
        if (seenCodes.has(c.code)) return false;
        seenCodes.add(c.code);
        return true;
      }).map((c) => ({
        numericCode: c.code,
        name: c.name,
        region: c.region,
        flag: c.flag,
        lat: c.lat,
        lon: c.lon,
      })),
    );

    // Conflicts + children
    for (const c of CONFLICTS) {
      const [inserted] = await tx
        .insert(conflicts)
        .values({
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
        })
        .returning({ id: conflicts.id });

      const id = inserted.id;

      await tx.insert(conflictCountries).values(
        c.countries.map((cc) => ({
          conflictId: id,
          numericCode: cc.code,
          role: cc.role,
        })),
      );

      await tx.insert(conflictEvents).values(
        c.events.map((e) => ({
          conflictId: id,
          year: e.year,
          date: e.date ?? null,
          title: e.title,
          description: e.description ?? null,
        })),
      );

      await tx.insert(conflictParties).values(
        c.parties.map((p) => ({
          conflictId: id,
          name: p.name,
          type: p.type,
          side: p.side,
        })),
      );

      await tx.insert(references).values(
        c.references.map((r) => ({
          conflictId: id,
          source: r.source,
          url: r.url ?? null,
        })),
      );
    }

    await tx.insert(countryMunProfiles).values(
      MUN_PROFILES.map((m) => ({
        numericCode: m.numericCode,
        foreignPolicy: m.foreignPolicy,
        strategicInterests: m.strategicInterests,
        allies: m.allies,
        rivals: m.rivals,
        organizations: m.organizations,
        recentActions: m.recentActions,
        summary: m.summary,
      })),
    );
  });

  console.log("✅ Seed complete.");
  process.exit(0);
}

seed().catch((e) => {
  console.error("❌ Seed failed:", e);
  process.exit(1);
});
