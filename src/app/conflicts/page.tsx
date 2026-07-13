import type { Metadata } from "next";
import { getConflictsList } from "@/lib/queries";
import { ConflictsExplorer } from "@/components/conflicts/explorer";
import { Kicker, Reveal } from "@/components/ui/motion";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Conflict Index",
  description: "Search and filter the full database of documented conflicts.",
};

export default async function ConflictsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; category?: string }>;
}) {
  const sp = await searchParams;
  const list = await getConflictsList();
  const initialStatus =
    sp.status === "ongoing"
      ? "ongoing"
      : sp.status === "historical" || sp.status === "Resolved"
        ? "historical"
        : "all";

  return (
    <div className="mx-auto max-w-7xl px-6 pb-24 pt-32">
      <Kicker>Conflict Index</Kicker>
      <Reveal>
        <h1 className="mt-4 max-w-3xl font-display text-5xl leading-[0.98] tracking-tight sm:text-6xl">
          Every conflict, <span className="text-gradient-accent">filterable.</span>
        </h1>
      </Reveal>
      <Reveal delay={0.1}>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
          Search by nation, conflict, or organization. Filter by type, region, and
          status — then dive into any dossier.
        </p>
      </Reveal>

      <div className="mt-12">
        <ConflictsExplorer list={list} initialStatus={initialStatus} initialCategory={sp.category} />
      </div>
    </div>
  );
}
