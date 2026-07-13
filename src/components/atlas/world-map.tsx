"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { geoEqualEarth, geoPath, geoGraticule10 } from "d3-geo";
import { feature } from "topojson-client";
import worldData from "world-atlas/countries-110m.json";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import { Minus, Plus, Locate } from "lucide-react";
import { COUNTRY_MAP, isActiveInYear, statusColor } from "@/lib/geo";
import type { AtlasConflict } from "@/lib/types";
import { clamp } from "@/lib/utils";

interface GeoFeature {
  type: string;
  id?: string | number;
  properties: { name?: string };
  geometry: unknown;
}

const W = 980;
const H = 460;

const worldTopo = worldData as unknown as { objects: { countries: unknown } };
const fc = feature(worldTopo as never, worldTopo.objects.countries as never) as unknown as {
  features: GeoFeature[];
};
const FEATURES = fc.features;

const projection = geoEqualEarth().fitExtent(
  [
    [6, 6],
    [W - 6, H - 6],
  ],
  { type: "Sphere" } as never,
);
const pathGen = geoPath(projection);
const GRATICULE = pathGen(geoGraticule10()) ?? "";
const SPHERE = pathGen({ type: "Sphere" } as never) ?? "";

const statusRank: Record<string, number> = {
  Ongoing: 5,
  Frozen: 4,
  Ceasefire: 3,
  Resolved: 2,
  Historical: 1,
};

export function WorldMap({
  conflicts,
  currentYear,
  selectedSlug,
  onSelectConflict,
  onHoverConflict,
}: {
  conflicts: AtlasConflict[];
  currentYear: number;
  selectedSlug: string | null;
  onSelectConflict: (slug: string | null) => void;
  onHoverConflict: (slug: string | null) => void;
}) {
  const { resolvedTheme } = useTheme();
  const theme = resolvedTheme === "light" ? "light" : "dark";

  const containerRef = useRef<HTMLDivElement>(null);
  const [k, setK] = useState(1);
  const [t, setT] = useState({ x: 0, y: 0 });
  const drag = useRef<{ x: number; y: number; tx: number; ty: number } | null>(null);

  const [hovered, setHovered] = useState<{ code: string; name: string; x: number; y: number } | null>(null);
  const [hoverConflict, setHoverConflict] = useState<string | null>(null);

  /* ---- precompute path strings once ---- */
  const paths = useMemo(
    () =>
      FEATURES.map((f) => ({
        code: f.id != null ? String(Number(f.id)) : "-1",
        name: f.properties?.name ?? "Unknown",
        d: pathGen(f as never) ?? "",
      })).filter((p) => p.d && p.code !== "-1"),
    [],
  );

  /* ---- active conflicts at year ---- */
  const active = useMemo(
    () => conflicts.filter((c) => isActiveInYear(c.startYear, c.endYear, currentYear)),
    [conflicts, currentYear],
  );

  const byCountry = useMemo(() => {
    const m = new Map<string, AtlasConflict[]>();
    for (const c of active) {
      for (const code of c.countryCodes) {
        const arr = m.get(code);
        if (arr) arr.push(c);
        else m.set(code, [c]);
      }
    }
    return m;
  }, [active]);

  function topStatus(code: string): string | null {
    const list = byCountry.get(code);
    if (!list || !list.length) return null;
    return list.reduce<string | null>((acc, c) => {
      if (!acc || (statusRank[c.status] ?? 0) > (statusRank[acc] ?? 0)) return c.status;
      return acc;
    }, null);
  }

  /* ---- markers ---- */
  const markers = useMemo(() => {
    return active
      .map((c) => {
        const primaries = c.primaryCodes.length ? c.primaryCodes : c.countryCodes;
        const pts = primaries
          .map((code) => COUNTRY_MAP.get(code))
          .filter((v): v is NonNullable<typeof v> => !!v)
          .map((country) => projection([country.lon, country.lat]))
          .filter((v): v is [number, number] => !!v);
        if (!pts.length) return null;
        const x = pts.reduce((s, p) => s + p[0], 0) / pts.length;
        const y = pts.reduce((s, p) => s + p[1], 0) / pts.length;
        return { slug: c.slug, name: c.name, status: c.status, x, y };
      })
      .filter((v): v is NonNullable<typeof v> => !!v);
  }, [active]);

  /* ---- arcs for selected/hovered conflict ---- */
  const arcSlug = selectedSlug ?? hoverConflict;
  const arcs = useMemo(() => {
    const c = active.find((x) => x.slug === arcSlug);
    if (!c) return [];
    const primaries = c.primaryCodes.length ? c.primaryCodes : c.countryCodes;
    const pts = primaries
      .map((code) => COUNTRY_MAP.get(code))
      .filter((v): v is NonNullable<typeof v> => !!v)
      .map((country) => projection([country.lon, country.lat]))
      .filter((v): v is [number, number] => !!v);
    const segs: string[] = [];
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const [x1, y1] = pts[i];
        const [x2, y2] = pts[j];
        const mx = (x1 + x2) / 2;
        const my = (y1 + y2) / 2;
        const dist = Math.hypot(x2 - x1, y2 - y1);
        const cx = mx;
        const cy = my - dist * 0.28;
        segs.push(`M${x1},${y1} Q${cx},${cy} ${x2},${y2}`);
      }
    }
    return segs;
  }, [active, arcSlug]);

  /* ---- zoom & pan ---- */
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const rect = el.getBoundingClientRect();
      const cx = e.clientX - rect.left - rect.width / 2;
      const cy = e.clientY - rect.top - rect.height / 2;
      const factor = e.deltaY < 0 ? 1.12 : 1 / 1.12;
      setK((prevK) => {
        const newK = clamp(prevK * factor, 1, 7);
        setT((prevT) => ({
          x: prevT.x + cx * (prevK - newK),
          y: prevT.y + cy * (prevK - newK),
        }));
        return newK;
      });
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  function zoom(dir: number) {
    setK((prevK) => {
      const newK = clamp(prevK * (dir > 0 ? 1.25 : 1 / 1.25), 1, 7);
      return newK;
    });
  }
  function reset() {
    setK(1);
    setT({ x: 0, y: 0 });
  }

  function onPointerDown(e: React.PointerEvent) {
    (e.target as Element).setPointerCapture?.(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY, tx: t.x, ty: t.y };
  }
  function onPointerMove(e: React.PointerEvent) {
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect) {
      setHovered((h) =>
        h ? { ...h, x: e.clientX - rect.left, y: e.clientY - rect.top } : h,
      );
    }
    if (!drag.current) return;
    setT({
      x: drag.current.tx + (e.clientX - drag.current.x),
      y: drag.current.ty + (e.clientY - drag.current.y),
    });
  }
  function onPointerUp() {
    drag.current = null;
  }

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full cursor-grab touch-none select-none overflow-hidden rounded-[2rem] active:cursor-grabbing"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={() => {
        setHovered(null);
        onPointerUp();
      }}
    >
      {/* ocean sheen */}
      <div className="absolute inset-0" style={{ background: "radial-gradient(120% 90% at 50% 0%, color-mix(in oklab, var(--accent-2) 12%, transparent), transparent 55%)" }} />

      <div
        className="absolute inset-0"
        style={{
          transform: `translate(${t.x}px, ${t.y}px) scale(${k})`,
          transformOrigin: "center",
          transition: drag.current ? "none" : "transform 0.18s ease-out",
        }}
      >
        <svg viewBox={`0 0 ${W} ${H}`} className="h-full w-full" preserveAspectRatio="xMidYMid meet">
          <defs>
            <radialGradient id="ocean" cx="50%" cy="35%" r="75%">
              <stop offset="0%" stopColor="color-mix(in oklab, var(--accent-2) 14%, var(--surface))" />
              <stop offset="100%" stopColor="var(--surface)" />
            </radialGradient>
            <filter id="soft" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="6" />
            </filter>
            <filter id="glow" x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur stdDeviation="3.4" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* sphere */}
          <path d={SPHERE} fill="url(#ocean)" stroke="var(--border-subtle)" strokeWidth="0.6" />
          {/* graticule */}
          <path d={GRATICULE} fill="none" stroke="var(--grid-line)" strokeWidth="0.5" />

          {/* countries */}
          <g>
            {paths.map((p, i) => {
              const status = topStatus(p.code);
              const activeNow = !!status;
              const isSel =
                activeNow &&
                (byCountry.get(p.code)?.some((c) => c.slug === selectedSlug) ?? false);
              const fill = activeNow ? statusColor(status, theme) : "var(--surface-2)";
              return (
                <path
                  key={p.code + i}
                  d={p.d}
                  fill={fill}
                  fillOpacity={activeNow ? 0.92 : 1}
                  stroke={isSel ? "var(--accent)" : activeNow ? statusColor(status, theme) : "var(--border-subtle)"}
                  strokeOpacity={activeNow ? 0.9 : 0.5}
                  strokeWidth={isSel ? 0.9 : activeNow ? 0.55 : 0.4}
                  style={{
                    transition: "fill 0.5s ease, stroke 0.5s ease, fill-opacity 0.5s ease",
                    filter: activeNow ? "saturate(1.05)" : undefined,
                  }}
                  onMouseEnter={() => {
                    const rect = containerRef.current?.getBoundingClientRect();
                    setHovered({
                      code: p.code,
                      name: p.name,
                      x: rect ? 0 : 0,
                      y: rect ? 0 : 0,
                    });
                  }}
                  onMouseLeave={() => setHovered(null)}
                  onClick={() => {
                    const list = byCountry.get(p.code);
                    if (list && list.length) {
                      const top = list.reduce((a, b) =>
                        (statusRank[b.status] ?? 0) > (statusRank[a.status] ?? 0) ? b : a,
                      );
                      onSelectConflict(top.slug);
                    }
                  }}
                />
              );
            })}
          </g>

          {/* arcs */}
          <g pointerEvents="none">
            {arcs.map((d, i) => (
              <motion.path
                key={i}
                d={d}
                fill="none"
                stroke="var(--accent)"
                strokeWidth={0.9}
                strokeLinecap="round"
                filter="url(#glow)"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.85 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: i * 0.05 }}
                strokeDasharray="2 5"
              />
            ))}
          </g>

          {/* markers */}
          <g>
            {markers.map((m) => {
              const color = statusColor(m.status, theme);
              const isSel = m.slug === selectedSlug;
              return (
                <g
                  key={m.slug}
                  transform={`translate(${m.x},${m.y})`}
                  className="cursor-pointer"
                  onMouseEnter={() => {
                    onHoverConflict(m.slug);
                    setHoverConflict(m.slug);
                  }}
                  onMouseLeave={() => {
                    onHoverConflict(null);
                    setHoverConflict(null);
                  }}
                  onClick={() => onSelectConflict(m.slug)}
                >
                  <circle r={isSel ? 11 : 8} fill={color} opacity={0.18} filter="url(#soft)" />
                  <circle
                    r={3.4}
                    fill={color}
                    filter="url(#glow)"
                    style={{ transformBox: "fill-box", transformOrigin: "center" }}
                  />
                  <circle
                    r={3.4}
                    fill="none"
                    stroke={color}
                    strokeWidth={1.4}
                    className="animate-ring"
                    style={{ transformBox: "fill-box", transformOrigin: "center" }}
                  />
                </g>
              );
            })}
          </g>
        </svg>
      </div>

      {/* zoom controls */}
      <div className="absolute bottom-4 right-4 z-20 flex flex-col gap-2">
        <button onClick={() => zoom(1)} className="skeuo-btn flex h-9 w-9 items-center justify-center rounded-xl text-foreground" aria-label="Zoom in">
          <Plus className="h-4 w-4" />
        </button>
        <button onClick={() => zoom(-1)} className="skeuo-btn flex h-9 w-9 items-center justify-center rounded-xl text-foreground" aria-label="Zoom out">
          <Minus className="h-4 w-4" />
        </button>
        <button onClick={reset} className="skeuo-btn flex h-9 w-9 items-center justify-center rounded-xl text-foreground" aria-label="Reset view">
          <Locate className="h-4 w-4" />
        </button>
      </div>

      {/* hover tooltip */}
      {hovered && (
        <div
          className="pointer-events-none absolute z-30 w-60"
          style={{ left: hovered.x, top: hovered.y, transform: "translate(14px, 14px)" }}
        >
          <div className="glass-strong rounded-2xl p-3.5">
            <p className="font-display text-base leading-tight">{hovered.name}</p>
            {byCountry.get(hovered.code)?.length ? (
              <div className="mt-2 space-y-1.5">
                {byCountry.get(hovered.code)!.map((c) => (
                  <div key={c.slug} className="flex items-center gap-2 text-xs">
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ background: statusColor(c.status, theme) }}
                    />
                    <span className="truncate text-foreground/80">{c.name}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-1.5 font-mono text-[10px] uppercase tracking-wider text-muted">
                No active conflict · {currentYear}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
