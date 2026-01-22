"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { QUIZ, RESULT_MAP, type Axis } from "@/lib/quiz";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sparkles, RotateCcw } from "lucide-react";

type Scores = Record<Axis, number>;

const axes: Axis[] = ["mystery", "words", "performance", "argument", "writing", "myth"];

function emptyScores(): Scores {
  return { mystery: 0, words: 0, performance: 0, argument: 0, writing: 0, myth: 0 };
}

export function MoonQuiz() {
  const [step, setStep] = useState(0);
  const [scores, setScores] = useState<Scores>(emptyScores());
  const done = step >= QUIZ.length;

  const result = useMemo(() => {
    const entries = axes.map((a) => [a, scores[a]] as const);
    entries.sort((a, b) => b[1] - a[1]);
    const top = entries[0]?.[0] ?? "writing";
    return RESULT_MAP[top];
  }, [scores]);

  function pick(optionIdx: number) {
    const q = QUIZ[step];
    const o = q.options[optionIdx];
    setScores((s) => {
      const next = { ...s };
      for (const [k, v] of Object.entries(o.scores)) {
        next[k as Axis] += v ?? 0;
      }
      return next;
    });
    setStep((x) => x + 1);
  }

  function reset() {
    setStep(0);
    setScores(emptyScores());
  }

  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] shadow-glow2">
      <AmbientBackdrop />

      <div className="relative p-6 md:p-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-ash/80">
              <Sparkles className="h-3.5 w-3.5 text-gold-2/80" />
              Moonlit Sorting
            </div>
            <div className="mt-3 font-display text-3xl text-gold-2">
              {done ? "Your result" : `Question ${step + 1} / ${QUIZ.length}`}
            </div>
          </div>

          <button
            onClick={reset}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-ash hover:text-gold-2 hover:border-gold/30 transition"
          >
            <RotateCcw className="h-4 w-4" /> Reset
          </button>
        </div>

        <div className="mt-8">
          <AnimatePresence mode="wait">
            {!done ? (
              <motion.div
                key={QUIZ[step].id}
                initial={{ opacity: 0, y: 14, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -12, filter: "blur(8px)" }}
                transition={{ duration: 0.35 }}
                className="grid gap-4 md:grid-cols-[1fr_340px]"
              >
                <div className="rounded-3xl border border-white/10 bg-obsidian/55 p-6">
                  <div className="text-xs text-ash/70">Prompt</div>
                  <div className="mt-2 font-display text-2xl text-gold-2">
                    {QUIZ[step].prompt}
                  </div>

                  <div className="mt-6 grid gap-3">
                    {QUIZ[step].options.map((o, idx) => (
                      <button
                        key={o.label}
                        onClick={() => pick(idx)}
                        className={cn(
                          "group text-left rounded-2xl border border-white/10 bg-white/5 px-5 py-4",
                          "hover:border-gold/30 hover:bg-white/7 hover:shadow-glow transition"
                        )}
                      >
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-sm text-ash/90 group-hover:text-gold-2 transition">
                            {o.label}
                          </span>
                          <span className="h-2 w-2 rounded-full bg-gold/70 opacity-0 group-hover:opacity-100 transition" />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-3xl border border-white/10 bg-obsidian/40 p-6">
                  <div className="text-xs text-ash/70">Vibe meter</div>
                  <div className="mt-3 grid gap-2">
                    {axes.map((a) => (
                      <Meter key={a} label={a} value={scores[a]} />
                    ))}
                  </div>
                  <div className="mt-6 text-xs text-ash/70">
                    This isn’t MBTI, it’s “what would you enjoy at VM”. Don’t overthink it.
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 16, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.45 }}
                className="grid gap-4 md:grid-cols-2"
              >
                <div className="rounded-3xl border border-gold/25 bg-gold/10 p-7 shadow-glow2">
                  <div className="text-xs text-ash/70">You are</div>
                  <div className="mt-2 font-display text-3xl text-gold-2">
                    {result.title}
                  </div>
                  <div className="mt-2 text-sm text-ash/85">{result.subtitle}</div>
                  <div className="mt-5 text-sm text-ash/85">{result.recommendation}</div>

                  <div className="mt-6 rounded-2xl border border-white/10 bg-obsidian/50 p-4">
                    <div className="text-xs text-ash/70">Recommended</div>
                    <div className="mt-1 font-display text-xl text-gold-2">
                      {result.primaryEvent}
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <Button href="/events">See full events</Button>
                    <Button href="/verble" variant="ghost">Play Verble</Button>
                  </div>
                </div>

                <div className="rounded-3xl border border-white/10 bg-obsidian/40 p-7">
                  <div className="font-display text-2xl text-gold-2">Shareable card</div>
                  <p className="mt-2 text-sm text-ash/85">
                    Screenshot this and flex on your story. (Yes I made it aesthetic on purpose.)
                  </p>

                  <div className="mt-5 rounded-3xl border border-white/10 bg-[radial-gradient(900px_circle_at_50%_20%,rgba(214,181,109,0.14),rgba(6,7,11,0)_60%)] p-6">
                    <div className="text-xs text-ash/70">Luna Obscura</div>
                    <div className="mt-2 font-display text-3xl text-gold-2">{result.title}</div>
                    <div className="mt-2 text-sm text-ash/85">{result.subtitle}</div>
                    <div className="mt-4 text-sm text-ash/85">
                      Recommended: <span className="text-gold-2">{result.primaryEvent}</span>
                    </div>
                    <div className="mt-6 text-xs text-ash/60">
                      Verba Maximus • BPHC • 31 Jan – 1 Feb
                    </div>
                  </div>

                  <div className="mt-6 text-xs text-ash/70">
                    Want this to feel even more Pottermore? Replace the backdrop with your own low-poly forest art and add sound FX.
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function Meter({ label, value }: { label: string; value: number }) {
  const pct = Math.min(100, value * 18);
  return (
    <div>
      <div className="flex items-center justify-between text-xs text-ash/70">
        <span className="capitalize">{label}</span>
        <span className="tabular-nums">{value}</span>
      </div>
      <div className="mt-1 h-2 rounded-full border border-white/10 bg-white/5">
        <div
          className="h-full rounded-full bg-gold/30 shadow-glow transition-[width] duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

function AmbientBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0">
      {/* fog */}
      <div className="absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-gold/10 blur-3xl animate-drift" />
      <div className="absolute -right-40 -bottom-40 h-[520px] w-[520px] rounded-full bg-gold/10 blur-3xl animate-drift" />
      <div className="absolute inset-0 opacity-[0.08]">
        <svg className="h-full w-full">
          <filter id="qnoise">
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" />
          </filter>
          <rect width="100%" height="100%" filter="url(#qnoise)" opacity="0.4" />
        </svg>
      </div>
      {/* vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(900px_circle_at_50%_30%,rgba(214,181,109,0.08),rgba(0,0,0,0)_60%)]" />
    </div>
  );
}
