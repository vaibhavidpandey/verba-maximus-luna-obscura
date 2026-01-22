import { differenceInCalendarDays } from "date-fns";
import { VERBLE_WORDS } from "@/lib/content";

export const VERBLE_START_DATE = new Date("2026-01-01T00:00:00"); // change if you want
export const FEST_DATE = new Date("2026-01-31T00:00:00");

export function todaysIndex(now = new Date()) {
  const d = Math.max(0, differenceInCalendarDays(now, VERBLE_START_DATE));
  return d % VERBLE_WORDS.length;
}

export function todaysSolution(now = new Date()) {
  return VERBLE_WORDS[todaysIndex(now)];
}

export type LetterState = "correct" | "present" | "absent";

export function scoreGuess(guess: string, solution: string): LetterState[] {
  const g = guess.toUpperCase().split("");
  const s = solution.toUpperCase().split("");
  const res: LetterState[] = Array(5).fill("absent");

  const used = Array(5).fill(false);

  // correct pass
  for (let i = 0; i < 5; i++) {
    if (g[i] === s[i]) {
      res[i] = "correct";
      used[i] = true;
    }
  }

  // present pass
  for (let i = 0; i < 5; i++) {
    if (res[i] === "correct") continue;
    const idx = s.findIndex((ch, j) => !used[j] && ch === g[i]);
    if (idx !== -1) {
      res[i] = "present";
      used[idx] = true;
    }
  }

  return res;
}

export function isValidWord(word: string) {
  return VERBLE_WORDS.includes(word.toUpperCase());
}

export function keyForDate(now = new Date()) {
  // stable key per day
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `verble:${y}-${m}-${d}`;
}
