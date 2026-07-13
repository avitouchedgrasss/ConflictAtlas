import Link from "next/link";
import { Logo } from "./brand";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative mt-32 border-t border-border-subtle">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-muted">
              An interactive atlas of historical and ongoing conflict — built to
              make geopolitics legible for students, educators, and the
              relentlessly curious.
            </p>
          </div>

          <FooterCol
            title="Explore"
            links={[
              { href: "/atlas", label: "World Atlas" },
              { href: "/conflicts", label: "Conflict Index" },
              { href: "/learn", label: "Learning Center" },
              { href: "/mun", label: "MUN Toolkit" },
            ]}
          />
          <FooterCol
            title="Data"
            links={[
              { href: "/conflicts?status=Ongoing", label: "Ongoing" },
              { href: "/conflicts?status=Resolved", label: "Resolved" },
              { href: "/conflicts?category=Civil+War", label: "Civil Wars" },
              { href: "/conflicts?category=Interstate+War", label: "Interstate" },
            ]}
          />
          <FooterCol
            title="About"
            links={[
              { href: "/atlas", label: "How it works" },
              { href: "/conflicts", label: "Methodology" },
              { href: "/atlas", label: "Sources" },
              { href: "/atlas", label: "Roadmap" },
            ]}
          />
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-border-subtle pt-8 text-xs text-muted sm:flex-row sm:items-center">
          <p className="font-mono uppercase tracking-wider">
            © {new Date().getFullYear()} Conflict Atlas — Educational use
          </p>
          <p className="max-w-md font-mono leading-relaxed">
            Neutral, fact-based summaries for learning. Not a news source.
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string }[];
}) {
  return (
    <div>
      <h4 className="font-mono text-[11px] uppercase tracking-[0.28em] text-muted">
        {title}
      </h4>
      <ul className="mt-5 space-y-3">
        {links.map((l) => (
          <li key={l.label}>
            <Link
              href={l.href}
              className="group inline-flex items-center gap-1 text-sm text-foreground/80 transition-colors hover:text-foreground"
            >
              {l.label}
              <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
