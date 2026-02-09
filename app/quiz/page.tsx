"use client";

import { useMemo, useState } from "react";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { QUIZ_QUESTIONS, scoreQuiz } from "@/lib/quiz";
import { ArrowRight, RefreshCcw } from "lucide-react";

export default function QuizPage() {
  const [answers, setAnswers] = useState<number[]>(Array(QUIZ_QUESTIONS.length).fill(-1));
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);

  const canNext = answers[step] !== -1;

  const result = useMemo(() => {
    if (!done) return null;
    return scoreQuiz(answers);
  }, [answers, done]);

  function pick(i: number) {
    setAnswers((a) => {
      const next = [...a];
      next[step] = i;
      return next;
    });
  }

  function next() {
    if (!canNext) return;
    if (step === QUIZ_QUESTIONS.length - 1) {
      setDone(true);
      return;
    }
    setStep((s) => s + 1);
  }

  function back() {
    setStep((s) => Math.max(0, s - 1));
  }

  function reset() {
    setAnswers(Array(QUIZ_QUESTIONS.length).fill(-1));
    setStep(0);
    setDone(false);
  }

  return (
    <div>
      <Section
        eyebrow="Moonlit Walk"
        title="The Sorting Hat"
        desc="Answer a few quick questions. Get an archetype and a short list of events you’ll actually enjoy."
      >
        <div className="mx-auto max-w-2xl">
          {!done ? (
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 shadow-glow2">
              <div className="flex items-center justify-between gap-4">
                <div className="text-sm text-ash/80">
                  Question <span className="text-gold-2">{step + 1}</span> / {QUIZ_QUESTIONS.length}
                </div>
                <button
                  type="button"
                  onClick={reset}
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-ash/80 hover:border-gold/25 hover:text-gold-2 transition"
                >
                  <RefreshCcw className="h-4 w-4" /> Reset
                </button>
              </div>

              <div className="mt-5 font-display text-2xl text-gold-2">
                {QUIZ_QUESTIONS[step].prompt}
              </div>

              <div className="mt-5 grid gap-3">
                {QUIZ_QUESTIONS[step].options.map((opt, i) => {
                  const selected = answers[step] === i;
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => pick(i)}
                      className={cn(
                        "text-left rounded-2xl border p-4 transition",
                        selected
                          ? "border-gold/35 bg-gold/10 text-gold-2 shadow-glow"
                          : "border-white/10 bg-obsidian/50 text-ash/90 hover:border-gold/25 hover:bg-white/[0.04]"
                      )}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 flex items-center justify-between">
                <Button onClick={back} variant="ghost" disabled={step === 0}>
                  Back
                </Button>
                <Button onClick={next} disabled={!canNext}>
                  {step === QUIZ_QUESTIONS.length - 1 ? "See results" : "Next"}{" "}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ) : result ? (
            <div className="grid gap-4">
              <div className="rounded-3xl border border-gold/25 bg-gold/10 p-6 shadow-glow2">
                <div className="text-xs text-ash/70">Your archetype</div>
                <div className="mt-2 font-display text-3xl text-gold-2">{result.archetype}</div>
                <div className="mt-2 text-sm text-ash/85">{result.summary}</div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {result.topAxes.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-ash/80"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-6">
                  <Button onClick={reset} variant="ghost">
                    Retake
                  </Button>
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
                <div className="font-display text-2xl text-gold-2">Recommended for you</div>
                <div className="mt-2 text-sm text-ash/85">
                  A short list across clubs. Pick what fits your mood.
                </div>

                <div className="mt-5 grid gap-3 md:grid-cols-2">
                  {result.recommendations.map((ev) => (
                    <div
                      key={ev.title}
                      className="rounded-2xl border border-white/10 bg-obsidian/50 p-5 hover:border-gold/25 transition"
                    >
                      <div className="font-display text-xl text-gold-2">{ev.title}</div>
                      <div className="mt-1 text-xs text-ash/70">{ev.club}</div>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {ev.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-ash/80"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6">
                  <Button href="/events" variant="ghost">
                    View all events <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </Section>
    </div>
  );
}
