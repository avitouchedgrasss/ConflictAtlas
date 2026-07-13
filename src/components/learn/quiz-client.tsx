"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, X, RotateCcw, Trophy, Sparkles, ArrowRight } from "lucide-react";
import { CONFLICTS } from "@/db/seed-data";
import { COUNTRY_MAP } from "@/lib/geo";
import { cn } from "@/lib/utils";
import { EASE_OUT } from "@/components/ui/motion";

interface Question {
  prompt: string;
  options: string[];
  answer: number;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const pick = <T,>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)];
const sample = <T,>(arr: T[], n: number, exclude?: (x: T) => boolean) => {
  const pool = arr.filter((x) => !exclude || !exclude(x));
  return shuffle(pool).slice(0, n);
};

function buildQuestions(n: number): Question[] {
  const pool: Question[] = [];
  const used = new Set<string>();

  const add = (q: Question) => {
    const key = q.prompt;
    if (used.has(key)) return;
    used.add(key);
    pool.push(q);
  };

  // year -> conflict
  for (let i = 0; i < 4 && pool.length < n; i++) {
    const c = pick(CONFLICTS);
    const distractors = sample(
      CONFLICTS.map((x) => x.name),
      3,
      (x) => x === c.name,
    );
    const options = shuffle([c.name, ...distractors]);
    add({
      prompt: `Which conflict began in ${c.startYear}?`,
      options,
      answer: options.indexOf(c.name),
    });
  }
  // region of conflict
  for (let i = 0; i < 4 && pool.length < n; i++) {
    const c = pick(CONFLICTS);
    const regions = Array.from(new Set(CONFLICTS.map((x) => x.region)));
    const distractors = sample(regions, 3, (x) => x === c.region);
    const options = shuffle([c.region, ...distractors]);
    add({
      prompt: `Where did “${c.name}” primarily unfold?`,
      options,
      answer: options.indexOf(c.region),
    });
  }
  // category
  for (let i = 0; i < 4 && pool.length < n; i++) {
    const c = pick(CONFLICTS);
    const cats = Array.from(new Set(CONFLICTS.map((x) => x.category)));
    const distractors = sample(cats, 3, (x) => x === c.category);
    const options = shuffle([c.category, ...distractors]);
    add({
      prompt: `What type of conflict is “${c.name}”?`,
      options,
      answer: options.indexOf(c.category),
    });
  }
  // ongoing
  for (let i = 0; i < 3 && pool.length < n; i++) {
    const ongoing = CONFLICTS.filter((x) => x.endYear === null);
    const resolved = CONFLICTS.filter((x) => x.endYear !== null);
    const target = pick(ongoing);
    const distractors = sample(resolved.map((x) => x.name), 3, (x) => x === target.name);
    const options = shuffle([target.name, ...distractors]);
    add({ prompt: "Which of these conflicts is still ongoing?", options, answer: options.indexOf(target.name) });
  }
  // country -> conflict
  for (let i = 0; i < 4 && pool.length < n; i++) {
    const c = pick(CONFLICTS);
    const primary = c.countries.find((x) => x.role === "primary") ?? c.countries[0];
    const country = COUNTRY_MAP.get(primary.code);
    if (!country) continue;
    const distractors = sample(CONFLICTS.map((x) => x.name), 3, (x) => x === c.name);
    const options = shuffle([c.name, ...distractors]);
    add({ prompt: `Which conflict directly involved ${country.name}?`, options, answer: options.indexOf(c.name) });
  }
  // chronology
  for (let i = 0; i < 3 && pool.length < n; i++) {
    const [a, b] = sample(CONFLICTS, 2);
    const earlier = a.startYear <= b.startYear ? a : b;
    const options = shuffle([a.name, b.name]);
    add({ prompt: `Which began first — “${a.name}” or “${b.name}”?`, options, answer: options.indexOf(earlier.name) });
  }

  return shuffle(pool).slice(0, n);
}

const N = 8;

export function QuizClient() {
  const [seed, setSeed] = useState(0);
  const questions = useMemo(() => buildQuestions(N), [seed]);
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const q = questions[qIndex];

  function select(i: number) {
    if (selected !== null) return;
    setSelected(i);
    if (i === q.answer) setScore((s) => s + 1);
  }
  function next() {
    if (qIndex < N - 1) {
      setQIndex((x) => x + 1);
      setSelected(null);
    } else {
      setDone(true);
    }
  }
  function restart() {
    setSeed((s) => s + 1);
    setQIndex(0);
    setSelected(null);
    setScore(0);
    setDone(false);
  }

  const pct = Math.round((score / N) * 100);
  const badge =
    score >= 7 ? { t: "Grand Strategist", e: "🏆" } : score >= 5 ? { t: "Geopolitician", e: "🌍" } : score >= 3 ? { t: "Field Cadet", e: "🎖️" } : { t: "Initiate", e: "🌱" };

  return (
    <div className="glass-strong relative min-h-[34rem] overflow-hidden rounded-[2rem] p-6 sm:p-10">
      <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full opacity-20 blur-3xl" style={{ background: "radial-gradient(circle, var(--accent), transparent 70%)" }} />

      <AnimatePresence mode="wait">
        {done ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            className="flex flex-col items-center py-10 text-center"
          >
            <motion.div
              initial={{ scale: 0, rotate: -30 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.1 }}
              className="flex h-20 w-20 items-center justify-center rounded-full bg-accent/15 text-accent ring-1 ring-accent/30"
            >
              <Trophy className="h-9 w-9" />
            </motion.div>
            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.3em] text-muted">You earned</p>
            <h3 className="mt-2 font-display text-4xl tracking-tight">
              {badge.e} {badge.t}
            </h3>
            <p className="mt-4 font-display text-6xl tabular-nums text-gradient-accent">
              {score}
              <span className="text-foreground/30">/{N}</span>
            </p>
            <p className="mt-2 text-sm text-muted">{pct}% correct</p>
            <button
              onClick={restart}
              className="group mt-9 inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-sm font-medium text-background transition-transform hover:scale-[1.03]"
            >
              <RotateCcw className="h-4 w-4 transition-transform group-hover:-rotate-180" />
              Play again
            </button>
          </motion.div>
        ) : (
          <motion.div key="q" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {/* progress */}
            <div className="mb-8 flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-muted">
                Question {qIndex + 1} <span className="text-muted-2">/ {N}</span>
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-accent">
                Score {score}
              </span>
            </div>
            <div className="skeuo-inset mb-8 h-1.5 overflow-hidden rounded-full">
              <motion.div
                className="h-full rounded-full"
                style={{ background: "linear-gradient(90deg, var(--accent), var(--accent-2))" }}
                animate={{ width: `${((qIndex + (selected !== null ? 1 : 0)) / N) * 100}%` }}
                transition={{ ease: EASE_OUT, duration: 0.5 }}
              />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={qIndex}
                initial={{ opacity: 0, x: 40, filter: "blur(8px)" }}
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, x: -40, filter: "blur(8px)" }}
                transition={{ duration: 0.4, ease: EASE_OUT }}
              >
                <h3 className="font-display text-2xl leading-snug tracking-tight sm:text-3xl">{q.prompt}</h3>
                <div className="mt-7 grid gap-2.5">
                  {q.options.map((opt, i) => {
                    const isAnswer = i === q.answer;
                    const isPicked = selected === i;
                    const reveal = selected !== null;
                    return (
                      <button
                        key={i}
                        onClick={() => select(i)}
                        disabled={reveal}
                        className={cn(
                          "group flex items-center justify-between gap-3 rounded-2xl border px-5 py-4 text-left transition-all",
                          !reveal && "border-border-subtle hover:border-accent/40 hover:bg-accent/5",
                          reveal && isAnswer && "border-peace/50 bg-peace/10",
                          reveal && isPicked && !isAnswer && "border-active/50 bg-active/10",
                          reveal && !isAnswer && !isPicked && "border-border-subtle opacity-50",
                        )}
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className={cn(
                              "flex h-7 w-7 items-center justify-center rounded-lg font-mono text-xs",
                              reveal && isAnswer ? "bg-peace/20 text-peace" : reveal && isPicked ? "bg-active/20 text-active" : "bg-foreground/5 text-muted",
                            )}
                          >
                            {String.fromCharCode(65 + i)}
                          </span>
                          <span className="text-[15px]">{opt}</span>
                        </span>
                        {reveal && isAnswer && <Check className="h-5 w-5 text-peace" />}
                        {reveal && isPicked && !isAnswer && <X className="h-5 w-5 text-active" />}
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence>
                  {selected !== null && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-6 flex items-center justify-between"
                    >
                      <span className="font-mono text-xs text-muted">
                        {selected === q.answer ? "Correct." : "Not quite."}
                      </span>
                      <button
                        onClick={next}
                        className="group inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-transform hover:scale-[1.03]"
                      >
                        {qIndex < N - 1 ? "Next" : "See results"}
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {!done && (
        <div className="mt-8 flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-muted-2">
          <Sparkles className="h-3 w-3 text-accent" />
          Questions regenerate every round
        </div>
      )}
    </div>
  );
}
