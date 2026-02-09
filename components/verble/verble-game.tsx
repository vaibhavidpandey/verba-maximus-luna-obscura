"use client";

import { useEffect, useMemo, useState } from "react";
import { differenceInSeconds } from "date-fns";
import { cn } from "@/lib/utils";
import { FEST_DATE, keyForDate, scoreGuess, todaysSolution } from "@/lib/verble";
import type { LetterState } from "@/lib/verble";
import { RefreshCcw, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";

type SaveState = {
  guesses: string[];
  current: string;
  status: "playing" | "won" | "lost";
};

const ROWS = 6;


export function VerbleGame() {
  const solution = useMemo(() => todaysSolution(new Date()), []);
  const storageKey = useMemo(() => keyForDate(new Date()), []);

  const [guesses, setGuesses] = useState<string[]>([]);
  const [current, setCurrent] = useState("");
  const [status, setStatus] = useState<SaveState["status"]>("playing");
  const [toast, setToast] = useState<string | null>(null);
  const [tick, setTick] = useState(0);
  const [dict, setDict] = useState<Set<string> | null>(null);
  const [dictError, setDictError] = useState<string | null>(null);
  const [dictLoading, setDictLoading] = useState(true);
  const [mounted, setMounted] = useState(false);

  // mount
    useEffect(() => {
    setMounted(true);
  }, []);



  // load
  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw) as SaveState;
        setGuesses(parsed.guesses ?? []);
        setCurrent(parsed.current ?? "");
        setStatus(parsed.status ?? "playing");
      }
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // save
  useEffect(() => {
    const s: SaveState = { guesses, current, status };
    try {
      localStorage.setItem(storageKey, JSON.stringify(s));
    } catch {}
  }, [guesses, current, status, storageKey]);

  // countdown tick
  useEffect(() => {
    const id = window.setInterval(() => setTick((t) => t + 1), 1000);
    return () => window.clearInterval(id);
  }, []);

  // load valid guesses dictionary
  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const res = await fetch("/wordlists/valid-guesses-5.txt", { cache: "force-cache" });
        if (!res.ok) throw new Error(`Failed to load wordlist (${res.status})`);
        const text = await res.text();

        const words = text
          .split(/\r?\n/)
          .map((w) => w.trim().toUpperCase())
          .filter((w) => w.length === 5 && /^[A-Z]{5}$/.test(w));

        if (!cancelled) setDict(new Set(words));
      } catch (e: any) {
        if (!cancelled) setDictError(e?.message ?? "Failed to load wordlist.");
      } finally {
        if (!cancelled) setDictLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);


  // keyboard input
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (status !== "playing") return;

      if (e.key === "Enter") {
        onEnter();
        return;
      }
      if (e.key === "Backspace") {
        setCurrent((c) => c.slice(0, -1));
        return;
      }
      const ch = e.key.toUpperCase();
      if (/^[A-Z]$/.test(ch)) {
        setCurrent((c) => (c.length < 5 ? c + ch : c));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current, status, guesses]);

  const grid = useMemo(() => {
    const rows: { letters: string[]; states: (LetterState | null)[] }[] = [];
    for (let r = 0; r < ROWS; r++) {
      const word = guesses[r] ?? (r === guesses.length ? current : "");
      const letters = word.padEnd(5).slice(0, 5).split("");
      const states =
        guesses[r] ? scoreGuess(guesses[r], solution) : Array(5).fill(null);
      rows.push({ letters, states });
    }
    return rows;
  }, [guesses, current, solution]);

  const keyboardState = useMemo(() => {
    const map = new Map<string, LetterState>();
    for (const g of guesses) {
      const states = scoreGuess(g, solution);
      const letters = g.split("");
      for (let i = 0; i < 5; i++) {
        const l = letters[i];
        const s = states[i];
        const prev = map.get(l);
        // priority: correct > present > absent
        const rank = (x: LetterState) =>
          x === "correct" ? 3 : x === "present" ? 2 : 1;
        if (!prev || rank(s) > rank(prev)) map.set(l, s);
      }
    }
    return map;
  }, [guesses, solution]);

  const secondsLeft = Math.max(0, differenceInSeconds(new Date(FEST_DATE), new Date()));
  const dd = Math.floor(secondsLeft / 86400);
  const hh = Math.floor((secondsLeft % 86400) / 3600);
  const mm = Math.floor((secondsLeft % 3600) / 60);
  const ss = secondsLeft % 60;

  function flash(msg: string) {
    setToast(msg);
    window.setTimeout(() => setToast(null), 1200);
  }

  function onEnter() {
    if (current.length !== 5) return flash("Five letters. One spell.");
    const guess = current.toUpperCase();

    if (dictLoading) return flash("Loading word list...");
    if (dictError) return flash("Word list failed to load.");
    if (!dict?.has(guess)) return flash("Not a valid English word.");

    const next = [...guesses, guess];
    setGuesses(next);
    setCurrent("");

    if (guess === solution) {
      setStatus("won");
      flash("Moon approves. ✅");
      return;
    }
    if (next.length >= ROWS) {
      setStatus("lost");
      flash(`The word was ${solution}.`);
    }
  }

  function onClickKey(k: string) {
    if (status !== "playing") return;
    if (k === "ENTER") return onEnter();
    if (k === "⌫") return setCurrent((c) => c.slice(0, -1));
    if (/^[A-Z]$/.test(k)) setCurrent((c) => (c.length < 5 ? c + k : c));
  }

  function share() {
  const lines = guesses.map((g) => {
    const s = scoreGuess(g, solution);
    return s
      .map((x) =>
        x === "correct" ? "🟩" : x === "present" ? "🟨" : "⬛"
      )
      .join("");
  });

  const wonAt = guesses.findIndex((g) => g === solution);
  const score =
    wonAt !== -1 ? `${wonAt + 1}/${ROWS}` : `X/${ROWS}`;

  const text = `Verble - Luna Obscura ${score}\n${lines.join(
    "\n"
  )}\n#VerbaMaximus`;

  navigator.clipboard?.writeText(text);
  flash("Copied to clipboard.");
}


  function resetLocal() {
    try { localStorage.removeItem(storageKey); } catch {}
    setGuesses([]);
    setCurrent("");
    setStatus("playing");
    flash("Fresh slate.");
  }

  return (
    <div className="relative">
      {toast ? (
        <div className="pointer-events-none fixed left-1/2 top-20 z-[90] -translate-x-1/2 rounded-full border border-gold/25 bg-ink/70 px-5 py-2 text-sm text-gold-2 shadow-glow backdrop-blur">
          {toast}
        </div>
      ) : null}

      <div className="grid gap-6 md:grid-cols-[1fr_320px]">
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="font-display text-3xl text-gold-2">Verble</div>
              <div className="mt-1 text-sm text-ash/85">
                Guess the {solution.length}-letter lunar word. Six tries.
              </div>
            </div>
            <div className="flex gap-2">
              <Button onClick={share} variant="ghost">
                <Share2 className="h-4 w-4" /> Share
              </Button>
              <Button onClick={resetLocal} variant="ghost">
                <RefreshCcw className="h-4 w-4" /> Reset
              </Button>
            </div>
          </div>

          <div className="mt-6 grid gap-2">
            {grid.map((row, ri) => (
              <div key={ri} className="grid grid-cols-5 gap-2">
                {row.letters.map((ch, ci) => (
                  <Tile key={ci} letter={ch} state={row.states[ci]} />
                ))}
              </div>
            ))}
          </div>

          <div className="mt-6">
            <Keyboard state={keyboardState} onKey={onClickKey} />
          </div>

          {status !== "playing" ? (
            <div className="mt-6 rounded-2xl border border-gold/25 bg-gold/10 p-4 text-sm text-ash/90">
              {status === "won" ? (
                <div>
                  <span className="text-gold-2">You did it.</span> The Moon approves.
                </div>
              ) : (
                <div>
                  <span className="text-gold-2">Out of tries.</span> The word was{" "}
                  <span className="font-display">{solution}</span>.
                </div>
              )}
            </div>
          ) : null}
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
          <div className="font-display text-xl text-gold-2">Countdown to VM</div>
          <div className="mt-2 text-sm text-ash/85">Till the gates open.</div>

          <div className="mt-5 grid grid-cols-4 gap-2">
            <TimeBox label="D" value={mounted ? dd : 0} />
            <TimeBox label="H" value={mounted ? hh : 0} />
            <TimeBox label="M" value={mounted ? mm : 0} />
            <TimeBox label="S" value={mounted ? ss : 0} />

          </div>

          <div className="mt-6 rounded-2xl border border-white/10 bg-obsidian/50 p-4 text-sm text-ash/85">
            <div className="text-xs text-ash/70">Tip</div>
            <div className="mt-2">
              The daily word is synced by date. Come back tomorrow for a new one.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Tile({ letter, state }: { letter: string; state: LetterState | null }) {
  const cls =
    state === "correct"
      ? "border-gold/40 bg-gold/20 text-gold-2 shadow-glow"
      : state === "present"
      ? "border-gold/25 bg-white/10 text-gold-2/90"
      : state === "absent"
      ? "border-white/10 bg-obsidian/60 text-ash/60"
      : "border-white/10 bg-obsidian/40 text-ash/90";

  return (
    <div
      className={cn(
        "flex aspect-square items-center justify-center rounded-2xl border text-lg font-semibold",
        cls
      )}
    >
      {letter}
    </div>
  );
}

function TimeBox({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-obsidian/60 p-3 text-center">
      <div className="font-display text-2xl text-gold-2 tabular-nums">{value}</div>
      <div className="mt-1 text-xs text-ash/70">{label}</div>
    </div>
  );
}

function Keyboard({
  state,
  onKey,
}: {
  state: Map<string, LetterState>;
  onKey: (k: string) => void;
}) {
  const rows = [
    "QWERTYUIOP".split(""),
    "ASDFGHJKL".split(""),
    ["ENTER", ..."ZXCVBNM".split(""), "⌫"],
  ];

  const clsFor = (k: string) => {
    if (k === "ENTER" || k === "⌫") return "px-3";
    const s = state.get(k);
    if (s === "correct") return "bg-gold/20 border-gold/30 text-gold-2 shadow-glow";
    if (s === "present") return "bg-white/10 border-gold/20 text-gold-2/90";
    if (s === "absent") return "bg-obsidian/70 border-white/10 text-ash/60";
    return "bg-white/5 border-white/10 text-ash/90";
  };

  return (
    <div className="grid gap-2">
      {rows.map((r, i) => (
        <div key={i} className="flex justify-center gap-1.5">
          {r.map((k) => (
            <button
              key={k}
              onClick={() => onKey(k)}
              className={cn(
                "h-10 rounded-xl border text-xs font-semibold transition hover:border-gold/30 hover:text-gold-2",
                "min-w-[32px] sm:min-w-[38px]",
                clsFor(k)
              )}
            >
              {k}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}
