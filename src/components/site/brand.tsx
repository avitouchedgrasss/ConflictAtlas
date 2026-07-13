import { cn } from "@/lib/utils";

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={cn("h-8 w-8", className)}
      fill="none"
      aria-hidden
    >
      <circle cx="20" cy="20" r="15.5" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
      <ellipse cx="20" cy="20" rx="6.5" ry="15.5" stroke="currentColor" strokeWidth="1.2" opacity="0.35" />
      <path
        d="M4.5 20h31M20 4.5v31"
        stroke="currentColor"
        strokeWidth="1.2"
        opacity="0.35"
      />
      {/* fault line */}
      <path
        d="M9 14.5 L15 19 L11.5 23 L18 28"
        stroke="var(--accent)"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="20" cy="20" r="2.4" fill="var(--accent)" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <BrandMark className="text-foreground" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[15px] font-medium tracking-tight text-foreground">
          Conflict Atlas
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-muted">
          Geopolitics, mapped
        </span>
      </span>
    </span>
  );
}
