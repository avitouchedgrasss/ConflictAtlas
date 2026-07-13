"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  X,
  ArrowUpRight,
  Users,
  HeartPulse,
  ScrollText,
  Link2,
  Flag,
} from "lucide-react";
import type { DetailConflict } from "@/lib/types";
import { statusColor, statusShort } from "@/lib/geo";
import { cn } from "@/lib/utils";

function Section({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-7">
      <div className="mb-3 flex items-center gap-2">
        <span className="text-accent">{icon}</span>
        <h3 className="font-mono text-[10px] uppercase tracking-[0.28em] text-muted">{title}</h3>
      </div>
      {children}
    </section>
  );
}

export function ConflictPanel({
  conflict,
  onClose,
}: {
  conflict: DetailConflict;
  onClose: () => void;
}) {
  const color = statusColor(conflict.status, "dark");
  const sideLabel = (s: string) => (s === "A" ? "Side A" : s === "B" ? "Side B" : "Neutral");

  return (
    <motion.div
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      exit={{ x: "100%" }}
      transition={{ type: "spring", stiffness: 320, damping: 38 }}
      className="glass-strong absolute inset-0 z-30 flex flex-col overflow-hidden rounded-[2rem] md:inset-y-0 md:right-0 md:w-[26rem] md:rounded-[2rem]"
    >
      {/* header */}
      <div className="relative shrink-0 border-b border-border-subtle p-6 pb-5">
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{ background: `radial-gradient(120% 90% at 100% 0%, color-mix(in oklab, ${color} 22%, transparent), transparent 60%)` }}
        />
        <div className="relative flex items-start justify-between gap-3">
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.26em] text-muted">
            <span>{conflict.region}</span>
            <span className="text-muted-2">·</span>
            <span>{conflict.category}</span>
          </div>
          <button
            onClick={onClose}
            className="skeuo-btn flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <h2 className="relative mt-3 font-display text-3xl leading-[1.05] tracking-tight">
          {conflict.name}
        </h2>

        <div className="relative mt-4 flex flex-wrap items-center gap-2">
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium"
            style={{ background: `color-mix(in oklab, ${color} 16%, transparent)`, color }}
          >
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: color }} />
            {statusShort(conflict.status)}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-foreground/5 px-3 py-1 font-mono text-xs text-foreground/80">
            {conflict.startYear} — {conflict.endYear ?? "present"}
          </span>
          <div className="flex items-center gap-1 rounded-full bg-foreground/5 px-3 py-1" title="Intensity">
            {[1, 2, 3, 4, 5].map((i) => (
              <span
                key={i}
                className="h-1.5 rounded-full transition-all"
                style={{
                  width: i <= conflict.intensity ? 12 : 5,
                  background: i <= conflict.intensity ? color : "color-mix(in oklab, var(--foreground) 18%, transparent)",
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* scroll body */}
      <div className="grain relative flex-1 overflow-y-auto p-6 pt-5">
        <p className="text-[15px] leading-relaxed text-foreground/85">{conflict.overview}</p>

        {/* timeline */}
        <Section icon={<ScrollText className="h-3.5 w-3.5" />} title="Timeline">
          <div className="relative pl-5">
            <div className="absolute left-[5px] top-1 h-[calc(100%-0.5rem)] w-px bg-border-strong" />
            <div className="space-y-4">
              {conflict.events.map((e, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * i + 0.1 }}
                  className="relative"
                >
                  <span
                    className="absolute -left-5 top-1.5 h-[11px] w-[11px] rounded-full border-2"
                    style={{ borderColor: color, background: "var(--background)" }}
                  />
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-xs tabular-nums text-accent">{e.year}</span>
                    {e.date && <span className="font-mono text-[10px] text-muted">{e.date}</span>}
                  </div>
                  <p className="mt-0.5 text-sm font-medium leading-snug">{e.title}</p>
                  {e.description && (
                    <p className="mt-1 text-xs leading-relaxed text-muted">{e.description}</p>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </Section>

        {/* parties */}
        <Section icon={<Users className="h-3.5 w-3.5" />} title="Parties involved">
          <div className="space-y-3">
            {["A", "B", "N"].map((side) => {
              const list = conflict.parties.filter((p) => p.side === side);
              if (!list.length) return null;
              return (
                <div key={side}>
                  <p className="mb-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-muted-2">
                    {sideLabel(side)}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {list.map((p, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-foreground/[0.03] px-2.5 py-1 text-xs"
                      >
                        {p.name}
                        <span className="font-mono text-[9px] uppercase text-muted-2">{p.type}</span>
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </Section>

        {/* countries */}
        <Section icon={<Flag className="h-3.5 w-3.5" />} title="Nations & territory">
          <div className="flex flex-wrap gap-1.5">
            {conflict.countries.map((c, i) => (
              <span
                key={i}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs",
                  c.role === "primary"
                    ? "bg-accent/12 text-foreground ring-1 ring-accent/25"
                    : "border border-border-subtle text-foreground/80",
                )}
              >
                <span className="text-sm leading-none">{c.flag}</span>
                {c.name}
              </span>
            ))}
          </div>
        </Section>

        {/* humanitarian */}
        <Section icon={<HeartPulse className="h-3.5 w-3.5" />} title="Humanitarian impact">
          <div className="grid grid-cols-2 gap-2">
            <Stat label="Casualties" value={conflict.casualties ?? "—"} />
            <Stat label="Displaced" value={conflict.displaced ?? "—"} />
          </div>
          {conflict.humanitarianImpact && (
            <p className="mt-3 text-xs leading-relaxed text-muted">{conflict.humanitarianImpact}</p>
          )}
        </Section>

        {/* peace */}
        {conflict.peaceEfforts && (
          <Section icon={<ScrollText className="h-3.5 w-3.5" />} title="Peace efforts">
            <p className="text-xs leading-relaxed text-muted">{conflict.peaceEfforts}</p>
          </Section>
        )}

        {/* references */}
        <Section icon={<Link2 className="h-3.5 w-3.5" />} title="Sources & references">
          <div className="space-y-2">
            {conflict.references.map((r, i) =>
              r.url ? (
                <a
                  key={i}
                  href={r.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-2 rounded-lg border border-border-subtle px-3 py-2 text-xs transition-colors hover:border-accent/40 hover:bg-accent/5"
                >
                  <span className="truncate text-foreground/80">{r.source}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ) : (
                <div key={i} className="rounded-lg border border-border-subtle px-3 py-2 text-xs text-foreground/70">
                  {r.source}
                </div>
              ),
            )}
          </div>
        </Section>
      </div>

      {/* footer cta */}
      <div className="shrink-0 border-t border-border-subtle p-4">
        <Link
          href={`/conflicts/${conflict.slug}`}
          className="group flex items-center justify-between rounded-2xl bg-foreground px-5 py-3.5 text-sm font-medium text-background transition-transform hover:scale-[1.01]"
        >
          Open full dossier
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </motion.div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="skeuo-inset rounded-xl px-3 py-2.5">
      <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">{label}</div>
      <div className="mt-1 font-display text-base leading-tight">{value}</div>
    </div>
  );
}
