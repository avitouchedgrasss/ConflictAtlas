"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion, AnimatePresence, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Logo } from "./brand";
import { ThemeToggle } from "./theme-toggle";
import { Magnetic } from "@/components/ui/motion";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/atlas", label: "Atlas" },
  { href: "/conflicts", label: "Conflicts" },
  { href: "/learn", label: "Learn" },
  { href: "/mun", label: "MUN" },
];

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 24));

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-3 sm:pt-4">
      <motion.nav
        initial={false}
        animate={{
          width: scrolled ? "min(100%, 56rem)" : "min(100%, 70rem)",
        }}
        transition={{ type: "spring", stiffness: 260, damping: 30 }}
        className={cn(
          "flex items-center justify-between gap-4 rounded-full px-3 py-2 transition-colors duration-500",
          scrolled ? "glass-strong" : "border border-transparent",
        )}
        style={{ maxWidth: "100%" }}
      >
        <Link href="/" className="pl-2 transition-opacity hover:opacity-70">
          <Logo />
        </Link>

        {/* desktop links */}
        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => {
            const active = pathname === l.href || pathname.startsWith(l.href + "/");
            return (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  "relative rounded-full px-4 py-2 text-sm transition-colors",
                  active ? "text-foreground" : "text-muted hover:text-foreground",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-accent/12 ring-1 ring-accent/25"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                )}
                {l.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Magnetic className="hidden sm:block">
            <Link
              href="/atlas"
              className="group inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-transform hover:scale-[1.02]"
            >
              Open Atlas
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Magnetic>
          <button
            onClick={() => setOpen((o) => !o)}
            className="skeuo-btn flex h-9 w-9 items-center justify-center rounded-full md:hidden"
            aria-label="Menu"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </motion.nav>

      {/* mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 top-0 z-40 md:hidden"
          >
            <div className="absolute inset-0 bg-background/70 backdrop-blur-xl" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="glass-strong absolute inset-x-4 top-24 rounded-3xl p-4"
            >
              <div className="flex flex-col">
                {LINKS.map((l, i) => (
                  <motion.div
                    key={l.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i }}
                  >
                    <Link
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between border-b border-border-subtle py-4 font-display text-2xl"
                    >
                      {l.label}
                      <ArrowUpRight className="h-5 w-5 text-muted" />
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
