"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { TiltCard, EASE_OUT } from "@/components/ui/motion";
import { statusColor, statusShort } from "@/lib/geo";
import type { ConflictListItem } from "@/lib/types";

export function ConflictCard({ c, index = 0 }: { c: ConflictListItem; index?: number }) {
  const color = statusColor(c.status, "dark");
  return (
    <motion.div
      initial={{ opacity: 0, y: 32, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: EASE_OUT, delay: index * 0.05 }}
    >
      <Link href={`/conflicts/${c.slug}`} className="group block h-full">
        <TiltCard className="group h-full" intensity={6}>
          <div className="glass relative flex h-full flex-col overflow-hidden rounded-[1.6rem] p-6">
            <div
              className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full opacity-25 blur-2xl transition-opacity duration-500 group-hover:opacity-60"
              style={{ background: `radial-gradient(circle, ${color}, transparent 70%)` }}
            />
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted">
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: color }} />
                {statusShort(c.status)}
              </span>
              <span className="text-lg leading-none">{c.countryFlags.slice(0, 4).join(" ")}</span>
            </div>

            <h3 className="mt-4 font-display text-2xl leading-tight tracking-tight">{c.name}</h3>
            <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{c.summary}</p>

            <div className="mt-auto flex items-center justify-between border-t border-border-subtle pt-4">
              <span className="font-mono text-[11px] text-muted">{c.category}</span>
              <span className="inline-flex items-center gap-1 font-mono text-[11px] tabular-nums text-foreground/70">
                {c.startYear}—{c.endYear ?? "now"}
                <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
              </span>
            </div>
          </div>
        </TiltCard>
      </Link>
    </motion.div>
  );
}
