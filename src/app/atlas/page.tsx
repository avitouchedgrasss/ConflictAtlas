import type { Metadata } from "next";
import { getFullConflicts } from "@/lib/queries";
import { AtlasClient } from "@/components/atlas/atlas-client";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "World Atlas",
  description: "An interactive world map of conflict across 125 years of history.",
};

export default async function AtlasPage() {
  const conflicts = await getFullConflicts();
  return <AtlasClient conflicts={conflicts} />;
}
