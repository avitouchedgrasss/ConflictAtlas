import type { Metadata } from "next";
import { QuizClient } from "@/components/learn/quiz-client";
import { Kicker, Reveal } from "@/components/ui/motion";
import { Brain, Trophy, Target, Layers } from "lucide-react";

export const metadata: Metadata = {
  title: "Learning Center",
  description: "Test your geopolitical knowledge with self-grading quizzes.",
};

const TOPICS = [
  { icon: <Target className="h-4 w-4" />, t: "Guess the country", d: "Match conflicts to the nations they shaped." },
  { icon: <Layers className="h-4 w-4" />, t: "Identify the type", d: "Civil war, interstate, insurgency — classify each conflict." },
  { icon: <Brain className="h-4 w-4" />, t: "Chronology", d: "Order events and pinpoint when conflicts began." },
  { icon: <Trophy className="h-4 w-4" />, t: "Earn badges", d: "Rise from Initiate to Grand Strategist." },
];

export default function LearnPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 pb-24 pt-32">
      <Kicker>Learning Center</Kicker>
      <Reveal>
        <h1 className="mt-4 max-w-3xl font-display text-5xl leading-[0.98] tracking-tight sm:text-6xl">
          Learn by playing. <span className="text-gradient-accent">Remember by doing.</span>
        </h1>
      </Reveal>
      <Reveal delay={0.1}>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
          A self-grading quiz drawn straight from the atlas database. Eight
          questions, four ways to think, and a badge at the end.
        </p>
      </Reveal>

      <div className="mt-12">
        <QuizClient />
      </div>

      <div className="mt-16">
        <h2 className="font-mono text-[11px] uppercase tracking-[0.26em] text-muted">What you&apos;ll practice</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TOPICS.map((t, i) => (
            <Reveal key={t.t} delay={i * 0.06}>
              <div className="glass h-full rounded-2xl p-5">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/12 text-accent ring-1 ring-accent/20">
                  {t.icon}
                </span>
                <h3 className="mt-4 font-display text-lg">{t.t}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{t.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
