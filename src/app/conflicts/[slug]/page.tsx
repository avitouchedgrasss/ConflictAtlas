import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Users,
  HeartPulse,
  ScrollText,
  Link2,
  MapPin,
} from "lucide-react";
import { getConflictBySlug, getConflictsList } from "@/lib/queries";
import { ConflictTheatre } from "@/components/conflicts/conflict-theatre";
import { ConflictCard } from "@/components/conflict-card";
import { Kicker, Reveal } from "@/components/ui/motion";
import { statusColor, statusShort } from "@/lib/geo";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const c = await getConflictBySlug(slug);
  if (!c) return { title: "Not found" };
  return { title: c.name, description: c.summary };
}

const sideLabel = (s: string) => (s === "A" ? "Side A" : s === "B" ? "Side B" : "Neutral / Other");

export default async function ConflictDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const conflict = await getConflictBySlug(slug);
  if (!conflict) notFound();

  const list = await getConflictsList();
  const related = list.filter((c) => c.region === conflict.region && c.slug !== conflict.slug).slice(0, 3);
  const color = statusColor(conflict.status, "dark");

  return (
    <article className="mx-auto max-w-6xl px-6 pb-24 pt-28">
      <Reveal>
        <Link
          href="/conflicts"
          className="group inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-muted transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
          Conflict Index
        </Link>
      </Reveal>

      {/* header */}
      <header className="mt-8 max-w-3xl">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.26em] text-muted">
          <span>{conflict.region}</span>
          <span className="text-muted-2">·</span>
          <span>{conflict.category}</span>
        </div>
        <Reveal>
          <h1 className="mt-4 font-display text-[clamp(2.6rem,6vw,4.6rem)] font-medium leading-[0.95] tracking-[-0.03em]">
            {conflict.name}
          </h1>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium"
              style={{ background: `color-mix(in oklab, ${color} 16%, transparent)`, color }}
            >
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: color }} />
              {statusShort(conflict.status)}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-foreground/5 px-3.5 py-1.5 font-mono text-sm tabular-nums text-foreground/80">
              {conflict.startYear} — {conflict.endYear ?? "present"}
            </span>
            <div className="inline-flex items-center gap-1 rounded-full bg-foreground/5 px-3.5 py-1.5">
              {[1, 2, 3, 4, 5].map((i) => (
                <span
                  key={i}
                  className="h-1.5 rounded-full"
                  style={{
                    width: i <= conflict.intensity ? 13 : 5,
                    background: i <= conflict.intensity ? color : "color-mix(in oklab, var(--foreground) 18%, transparent)",
                  }}
                />
              ))}
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mt-7 text-lg leading-relaxed text-foreground/85">{conflict.overview}</p>
        </Reveal>
      </header>

      {/* theatre map */}
      <Reveal delay={0.1}>
        <div className="relative mt-12 h-[48vh] min-h-[360px] w-full overflow-hidden rounded-[2rem] glass p-1.5">
          <ConflictTheatre conflict={conflict} />
          <div className="pointer-events-none absolute left-5 top-4 z-10">
            <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted">Theatre of conflict</div>
            <div className="font-display text-4xl leading-none tabular-nums text-foreground/15">
              {conflict.startYear}
            </div>
          </div>
        </div>
      </Reveal>

      {/* main grid */}
      <div className="mt-16 grid gap-12 lg:grid-cols-[1.5fr_1fr]">
        {/* left */}
        <div>
          {/* timeline */}
          <section>
            <SectionHead icon={<ScrollText className="h-4 w-4" />} title="Timeline" />
            <div className="relative mt-6 pl-7">
              <div className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px bg-border-strong" />
              <div className="space-y-7">
                {conflict.events.map((e, i) => (
                  <Reveal key={i} delay={i * 0.05} y={20}>
                    <div className="relative">
                      <span
                        className="absolute -left-7 top-1.5 h-[15px] w-[15px] rounded-full border-2"
                        style={{ borderColor: color, background: "var(--background)" }}
                      />
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-display text-2xl tabular-nums text-accent">{e.year}</span>
                        {e.date && <span className="font-mono text-[11px] text-muted">{e.date}</span>}
                      </div>
                      <h3 className="mt-1 text-lg font-medium leading-snug">{e.title}</h3>
                      {e.description && (
                        <p className="mt-1.5 max-w-prose text-sm leading-relaxed text-muted">{e.description}</p>
                      )}
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* humanitarian + peace */}
          <div className="mt-14 grid gap-5 sm:grid-cols-2">
            <div className="glass rounded-2xl p-6">
              <SectionHead icon={<HeartPulse className="h-4 w-4" />} title="Humanitarian impact" inline />
              <div className="mt-4 grid grid-cols-2 gap-3">
                <Fact label="Casualties" value={conflict.casualties ?? "—"} />
                <Fact label="Displaced" value={conflict.displaced ?? "—"} />
              </div>
              {conflict.humanitarianImpact && (
                <p className="mt-4 text-sm leading-relaxed text-muted">{conflict.humanitarianImpact}</p>
              )}
            </div>
            <div className="glass rounded-2xl p-6">
              <SectionHead icon={<ScrollText className="h-4 w-4" />} title="Peace efforts" inline />
              {conflict.peaceEfforts ? (
                <p className="mt-4 text-sm leading-relaxed text-muted">{conflict.peaceEfforts}</p>
              ) : (
                <p className="mt-4 text-sm text-muted-2">No documented peace process.</p>
              )}
            </div>
          </div>
        </div>

        {/* sidebar */}
        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          {/* quick facts */}
          <div className="glass rounded-2xl p-6">
            <SectionHead icon={<MapPin className="h-4 w-4" />} title="At a glance" inline />
            <dl className="mt-4 space-y-3 text-sm">
              <Row k="Category" v={conflict.category} />
              <Row k="Region" v={conflict.region} />
              <Row k="Status" v={statusShort(conflict.status)} />
              <Row k="Began" v={String(conflict.startYear)} />
              <Row k="Ended" v={conflict.endYear ? String(conflict.endYear) : "Ongoing"} />
            </dl>
          </div>

          {/* parties */}
          <div className="glass rounded-2xl p-6">
            <SectionHead icon={<Users className="h-4 w-4" />} title="Parties" inline />
            <div className="mt-4 space-y-4">
              {["A", "B", "N"].map((side) => {
                const items = conflict.parties.filter((p) => p.side === side);
                if (!items.length) return null;
                return (
                  <div key={side}>
                    <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.2em] text-muted-2">{sideLabel(side)}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {items.map((p, i) => (
                        <span key={i} className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-foreground/[0.03] px-2.5 py-1 text-xs">
                          {p.name}
                          <span className="font-mono text-[9px] uppercase text-muted-2">{p.type}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* nations */}
          <div className="glass rounded-2xl p-6">
            <SectionHead icon={<MapPin className="h-4 w-4" />} title="Nations & territory" inline />
            <div className="mt-4 flex flex-wrap gap-1.5">
              {conflict.countries.map((c, i) => (
                <span
                  key={i}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs",
                    c.role === "primary"
                      ? "bg-accent/12 ring-1 ring-accent/25"
                      : "border border-border-subtle",
                  )}
                >
                  <span className="text-sm leading-none">{c.flag}</span>
                  {c.name}
                </span>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* references */}
      <section className="mt-16">
        <SectionHead icon={<Link2 className="h-4 w-4" />} title="Sources & references" />
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {conflict.references.map((r, i) =>
            r.url ? (
              <a
                key={i}
                href={r.url}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-3 rounded-2xl border border-border-subtle p-4 transition-colors hover:border-accent/40 hover:bg-accent/5"
              >
                <span className="text-sm text-foreground/85">{r.source}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ) : (
              <div key={i} className="rounded-2xl border border-border-subtle p-4 text-sm text-foreground/70">
                {r.source}
              </div>
            ),
          )}
        </div>
      </section>

      {/* related */}
      {related.length > 0 && (
        <section className="mt-20">
          <div className="flex items-end justify-between">
            <h2 className="font-display text-3xl tracking-tight">More from <span className="text-gradient-accent">{conflict.region}</span></h2>
            <Link href="/conflicts" className="group inline-flex items-center gap-1 font-mono text-xs uppercase tracking-wider text-muted hover:text-foreground">
              All <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((c, i) => (
              <ConflictCard key={c.slug} c={c} index={i} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}

function SectionHead({
  icon,
  title,
  inline,
}: {
  icon: React.ReactNode;
  title: string;
  inline?: boolean;
}) {
  return (
    <div className={cn("flex items-center gap-2", inline && "mb-0")}>
      <span className="text-accent">{icon}</span>
      <h2 className={cn("font-mono uppercase tracking-[0.26em] text-muted", inline ? "text-[10px]" : "text-[11px]")}>
        {title}
      </h2>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-border-subtle pb-2.5 last:border-0 last:pb-0">
      <dt className="text-muted">{k}</dt>
      <dd className="font-medium text-foreground/90">{v}</dd>
    </div>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="skeuo-inset rounded-xl px-3 py-2.5">
      <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">{label}</div>
      <div className="mt-1 font-display text-lg leading-tight">{value}</div>
    </div>
  );
}
