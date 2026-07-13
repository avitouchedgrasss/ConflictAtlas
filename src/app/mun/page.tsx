import type { Metadata } from "next";
import { getMunProfiles } from "@/lib/queries";
import { Kicker, Reveal } from "@/components/ui/motion";
import { Handshake, Swords, Building2, Compass, Crosshair, Newspaper } from "lucide-react";
import type { MunProfile } from "@/lib/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "MUN Toolkit",
  description: "Diplomatic profiles, alliances, and strategic interests for Model UN delegates.",
};

export default async function MunPage() {
  const profiles = await getMunProfiles();

  return (
    <div className="mx-auto max-w-6xl px-6 pb-24 pt-32">
      <Kicker>MUN Toolkit</Kicker>
      <Reveal>
        <h1 className="mt-4 max-w-3xl font-display text-5xl leading-[0.98] tracking-tight sm:text-6xl">
          Walk into committee <span className="text-gradient-accent">already briefed.</span>
        </h1>
      </Reveal>
      <Reveal delay={0.1}>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
          Country dossiers built for Model UN delegates — foreign policy,
          strategic interests, allies, rivals, and recent diplomatic moves at a
          glance.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-5 lg:grid-cols-2">
        {profiles.map((p, i) => (
          <ProfileCard key={p.numericCode} p={p} index={i} />
        ))}
      </div>

      <Reveal>
        <div className="glass mt-12 rounded-2xl p-6 text-center">
          <p className="font-mono text-xs uppercase tracking-wider text-muted">
            More country profiles arriving each release — request a nation via the roadmap.
          </p>
        </div>
      </Reveal>
    </div>
  );
}

function ProfileCard({ p, index }: { p: MunProfile; index: number }) {
  return (
    <Reveal delay={index * 0.06} y={28}>
      <div className="glass relative h-full overflow-hidden rounded-[1.75rem] p-7">
        <div
          className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full opacity-20 blur-3xl"
          style={{ background: "radial-gradient(circle, var(--accent), transparent 70%)" }}
        />
        <div className="relative flex items-center gap-3">
          <span className="text-4xl leading-none">{p.country?.flag ?? "🏳️"}</span>
          <div>
            <h2 className="font-display text-2xl tracking-tight">{p.country?.name ?? p.numericCode}</h2>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">{p.country?.region}</p>
          </div>
        </div>

        {p.summary && <p className="relative mt-4 text-sm leading-relaxed text-muted">{p.summary}</p>}

        <div className="relative mt-6 space-y-4">
          <Field icon={<Compass className="h-3.5 w-3.5" />} label="Foreign policy" value={p.foreignPolicy} />
          {p.strategicInterests && (
            <Field icon={<Crosshair className="h-3.5 w-3.5" />} label="Strategic interests" value={p.strategicInterests} />
          )}
          <div className="grid gap-4 sm:grid-cols-2">
            {p.allies && <Field icon={<Handshake className="h-3.5 w-3.5" />} label="Allies" value={p.allies} accent="peace" />}
            {p.rivals && <Field icon={<Swords className="h-3.5 w-3.5" />} label="Rivals" value={p.rivals} accent="active" />}
          </div>
          {p.organizations && (
            <Field icon={<Building2 className="h-3.5 w-3.5" />} label="Organizations" value={p.organizations} />
          )}
          {p.recentActions && (
            <Field icon={<Newspaper className="h-3.5 w-3.5" />} label="Recent diplomatic actions" value={p.recentActions} />
          )}
        </div>
      </div>
    </Reveal>
  );
}

function Field({
  icon,
  label,
  value,
  accent,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  accent?: "peace" | "active";
}) {
  const color =
    accent === "peace" ? "var(--peace)" : accent === "active" ? "var(--active)" : "var(--accent)";
  return (
    <div>
      <div className="mb-1.5 flex items-center gap-1.5" style={{ color }}>
        {icon}
        <span className="font-mono text-[10px] uppercase tracking-[0.22em]">{label}</span>
      </div>
      <p className="text-sm leading-relaxed text-foreground/85">{value}</p>
    </div>
  );
}
