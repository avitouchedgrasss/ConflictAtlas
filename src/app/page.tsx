import Link from "next/link";
import { Globe3D } from "@/components/home/globe-3d";
import {
  WordsReveal,
  Reveal,
  Kicker,
  AnimatedNumber,
  Marquee,
  Magnetic,
  TiltCard,
} from "@/components/ui/motion";
import { ConflictCard } from "@/components/conflict-card";
import { getConflictsList } from "@/lib/queries";
import { CONFLICTS } from "@/db/seed-data";
import { ArrowUpRight, Map, Clock, BookOpen, Compass } from "lucide-react";

export default async function HomePage() {
  const list = await getConflictsList();
  const featured = (list.filter((c) => c.featured).length
    ? list.filter((c) => c.featured)
    : list
  ).slice(0, 6);
  const nations = new Set(CONFLICTS.flatMap((c) => c.countries.map((x) => x.code))).size;
  const events = CONFLICTS.reduce((s, c) => s + c.events.length, 0);
  const ongoing = list.filter((c) => c.endYear === null).length;

  return (
    <div className="overflow-hidden">
      {/* ===================== HERO ===================== */}
      <section className="relative mx-auto max-w-7xl px-6 pb-12 pt-32 sm:pt-40">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          {/* left */}
          <div>
            <Kicker>Conflict Atlas · v1.0</Kicker>
            <h1 className="mt-6 font-display text-[clamp(2.6rem,7vw,5.4rem)] font-medium leading-[0.92] tracking-[-0.03em]">
              <WordsReveal as="span" text="Watch history" className="block" />
              <WordsReveal as="span" text="refuse to" className="mt-1 block" delay={0.25} />
              <WordsReveal
                as="span"
                text="stand still."
                className="mt-1 block italic text-gradient-accent"
                delay={0.5}
              />
            </h1>

            <Reveal delay={0.7}>
              <p className="mt-7 max-w-md text-[15px] leading-relaxed text-muted">
                An interactive atlas of conflict across 125 years. Scrub the
                timeline, watch the world light up, and read every nation&apos;s
                story — neutral, visual, and built for curious minds.
              </p>
            </Reveal>

            <Reveal delay={0.85}>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Magnetic>
                  <Link
                    href="/atlas"
                    className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-sm font-medium text-background transition-transform hover:scale-[1.03]"
                  >
                    Open the Atlas
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </Magnetic>
                <Link
                  href="/conflicts"
                  className="skeuo-btn inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium text-foreground transition-colors hover:text-accent"
                >
                  Browse conflicts
                </Link>
              </div>
            </Reveal>

            <Reveal delay={1}>
              <div className="mt-12 grid max-w-md grid-cols-3 gap-6">
                {[
                  { v: list.length, l: "Conflicts" },
                  { v: nations, l: "Nations", suffix: "+" },
                  { v: 125, l: "Years" },
                ].map((s) => (
                  <div key={s.l}>
                    <div className="font-display text-4xl leading-none tabular-nums">
                      <AnimatedNumber value={s.v} suffix={s.suffix ?? ""} />
                    </div>
                    <div className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                      {s.l}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* right — globe */}
          <Reveal delay={0.3} y={0} className="relative">
            <div className="relative mx-auto aspect-square w-full max-w-[560px]">
              <div
                className="absolute inset-0 rounded-full opacity-60 blur-3xl"
                style={{ background: "radial-gradient(circle, color-mix(in oklab, var(--accent) 30%, transparent), transparent 60%)" }}
              />
              <div className="absolute inset-4 rounded-full border border-border-subtle" />
              <div className="absolute inset-4 rounded-full glass" />
              <Globe3D className="absolute inset-4 rounded-full" />

              {/* floating chips */}
              <FloatChip className="left-[-4%] top-[16%]" delay={0}>
                <span className="h-1.5 w-1.5 rounded-full bg-active" /> Ongoing
              </FloatChip>
              <FloatChip className="right-[-2%] top-[34%]" delay={1}>
                <Compass className="h-3.5 w-3.5 text-accent" /> 60+ nations
              </FloatChip>
              <FloatChip className="bottom-[14%] left-[2%]" delay={2}>
                {ongoing} active zones
              </FloatChip>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===================== TICKER ===================== */}
      <section className="relative mt-8 border-y border-border-subtle py-5">
        <Marquee duration={55}>
          {list.map((c) => (
            <span key={c.slug} className="flex items-center gap-4 font-mono text-sm uppercase tracking-[0.2em] text-muted">
              <span className="h-1 w-1 rounded-full bg-accent" />
              {c.name}
            </span>
          ))}
        </Marquee>
      </section>

      {/* ===================== FEATURED ===================== */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <Kicker>Dossiers</Kicker>
            <h2 className="mt-4 max-w-xl font-display text-4xl leading-tight tracking-tight sm:text-5xl">
              Featured conflicts, <span className="text-gradient-accent">deeply indexed.</span>
            </h2>
          </div>
          <Link href="/conflicts" className="group inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-muted transition-colors hover:text-foreground">
            All conflicts <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((c, i) => (
            <ConflictCard key={c.slug} c={c} index={i} />
          ))}
        </div>
      </section>

      {/* ===================== HOW IT WORKS ===================== */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="max-w-2xl">
          <Kicker>How it works</Kicker>
          <h2 className="mt-4 font-display text-4xl leading-tight tracking-tight sm:text-5xl">
            Three movements, <span className="italic text-gradient-accent">one map.</span>
          </h2>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {[
            { icon: <Map className="h-5 w-5" />, n: "01", t: "Explore the map", d: "Hover any nation. Conflict zones ignite by status — oceans stay calm, borders tell the story." },
            { icon: <Clock className="h-5 w-5" />, n: "02", t: "Scrub the timeline", d: "Drag the capsule across 125 years. Empires rise and dissolve in real time beneath your hand." },
            { icon: <BookOpen className="h-5 w-5" />, n: "03", t: "Open the dossier", d: "Click for the full record — parties, key events, humanitarian toll, peace efforts, and sources." },
          ].map((s, i) => (
            <Reveal key={s.n} delay={i * 0.1}>
              <TiltCard intensity={5} className="h-full">
                <div className="glass flex h-full flex-col rounded-[1.6rem] p-7">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/12 text-accent ring-1 ring-accent/20">
                      {s.icon}
                    </span>
                    <span className="font-display text-4xl text-foreground/15">{s.n}</span>
                  </div>
                  <h3 className="mt-6 font-display text-2xl tracking-tight">{s.t}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{s.d}</p>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===================== STATS BAND ===================== */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="glass-strong grain relative overflow-hidden rounded-[2rem] p-10 sm:p-14">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { v: list.length, l: "Conflicts documented", s: "" },
              { v: nations, l: "Nations & territories", s: "+" },
              { v: 125, l: "Years of history", s: "" },
              { v: events, l: "Key events indexed", s: "+" },
            ].map((stat, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div className="font-display text-6xl leading-none tabular-nums tracking-tight">
                  <AnimatedNumber value={stat.v} suffix={stat.s} duration={2} />
                </div>
                <div className="mt-3 font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                  {stat.l}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== PHILOSOPHY ===================== */}
      <section className="mx-auto max-w-4xl px-6 py-28 text-center">
        <Kicker className="justify-center">Stance</Kicker>
        <Reveal>
          <p className="mt-8 font-display text-[clamp(1.8rem,4.5vw,3.2rem)] italic leading-[1.1] tracking-tight">
            “We don&apos;t take sides.
            <span className="text-gradient-accent"> We take notes.</span>”
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mx-auto mt-7 max-w-xl text-[15px] leading-relaxed text-muted">
            Every entry is a neutral, fact-based summary drawn from reputable
            sources — built for students, educators, researchers, and Model UN
            delegates. Not a news feed. A way to see.
          </p>
        </Reveal>
      </section>

      {/* ===================== CTA ===================== */}
      <section className="mx-auto max-w-7xl px-6 pb-12">
        <Reveal>
          <div className="glass-strong relative overflow-hidden rounded-[2rem] px-8 py-16 text-center sm:px-16">
            <div
              className="pointer-events-none absolute inset-0 opacity-70"
              style={{ background: "radial-gradient(80% 120% at 50% 0%, color-mix(in oklab, var(--accent) 16%, transparent), transparent 60%)" }}
            />
            <h2 className="relative font-display text-4xl leading-tight tracking-tight sm:text-6xl">
              Begin your journey
              <br />
              <span className="text-gradient-accent">through the atlas.</span>
            </h2>
            <div className="relative mt-9 flex justify-center">
              <Magnetic>
                <Link
                  href="/atlas"
                  className="group inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-4 text-sm font-medium text-background transition-transform hover:scale-[1.03]"
                >
                  Launch the map
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </Magnetic>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

function FloatChip({
  children,
  className,
  delay,
}: {
  children: React.ReactNode;
  className?: string;
  delay: number;
}) {
  return (
    <div
      className={`glass-strong absolute z-20 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-foreground/80 ${className ?? ""}`}
      style={{ animation: `float ${7 + delay}s ease-in-out ${delay * 0.6}s infinite` }}
    >
      {children}
    </div>
  );
}
