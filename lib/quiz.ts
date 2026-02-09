// lib/quiz.ts

export type QuizAxis =
  | "mystery"
  | "words"
  | "performance"
  | "creative"
  | "strategy"
  | "culture";

export type ArchetypeId =
  | "The Sleuth"
  | "The Wordsmith"
  | "The Performer"
  | "The Tactician"
  | "The Storyweaver"
  | "The All-Rounder";

export type QuizOption = {
  label: string;
  points: Partial<Record<QuizAxis, number>>;
};

export type QuizQuestion = {
  id: string;
  prompt: string;
  options: QuizOption[];
};

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "q1",
    prompt: "You find yourself in an unfamiliar place. What stands out first?",
    options: [
      { label: "The layout", points: { strategy: 2, mystery: 1 } },
      { label: "The atmosphere", points: { creative: 2, culture: 1 } },
      { label: "The people already there", points: { performance: 2 } },
    ],
  },
  {
    id: "q2",
    prompt: "When decisions need to be made, you usually rely on:",
    options: [
      { label: "Careful consideration", points: { strategy: 2 } },
      { label: "Intuition in the moment", points: { creative: 2 } },
      { label: "Prior experience", points: { culture: 2 } },
      { label: "Speed, with room to adapt later", points: { performance: 2 } },
    ],
  },
  {
    id: "q3",
    prompt: "You are working through something that has no clear right answer. You tend to:",
    options: [
      { label: "Take time to weigh possible outcomes", points: { strategy: 2 } },
      { label: "Follow what feels internally consistent", points: { creative: 2 } },
      { label: "Look for reference points or precedents", points: { culture: 2 } },
      { label: "Commit to a direction and adjust along the way", points: { performance: 2 } },
    ],
  },
  {
    id: "q4",
    prompt: "In unfamiliar situations, you tend to:",
    options: [
      { label: "Observe before engaging", points: { mystery: 2 } },
      { label: "Ask questions early", points: { words: 2 } },
      { label: "Respond as things unfold", points: { performance: 2 } },
    ],
  },
  {
    id: "q5",
    prompt: "You are given a task with very few instructions. What matters most to you?",
    options: [
      { label: "Understanding the underlying intent", points: { mystery: 2 } },
      { label: "Using language or structure effectively", points: { words: 2 } },
      { label: "How it comes across in execution", points: { performance: 2 } },
      { label: "Having room for interpretation", points: { creative: 2 } },
    ],
  },
  {
    id: "q6",
    prompt: "Which word pulls at you the most?",
    options: [
      { label: "Resolve", points: { strategy: 2 } },
      { label: "Curiosity", points: { mystery: 2 } },
      { label: "Poise", points: { performance: 2 } },
      { label: "Imagination", points: { creative: 2 } },
    ],
  },
];



// --- Event catalogue (across all clubs) ---
// Keep titles EXACTLY as on your Events mapping
export type QuizEvent = {
  title: string;
  club: string;
  tags: QuizAxis[];
};

export const QUIZ_EVENTS: QuizEvent[] = [
  // ELAS
  { title: "Sherlocked", club: "ELAS", tags: ["mystery", "strategy"] },
  { title: "ARG (Alternate Reality Game)", club: "ELAS", tags: ["mystery", "strategy"] },
  { title: "Lexicon League", club: "ELAS", tags: ["words", "strategy"] },
  { title: "Eclipse Trials", club: "ELAS", tags: ["strategy", "words"] },
  { title: "JAM", club: "ELAS", tags: ["performance"] },
  { title: "Devil’s Advocate", club: "ELAS", tags: ["performance", "strategy"] },
  { title: "Literary Labyrinth", club: "ELAS", tags: ["mystery", "creative"] },
  { title: "Moonlit Margins", club: "ELAS", tags: ["creative", "words"] },

  // Hindi Tarang
  { title: "Antakshari", club: "Hindi Tarang", tags: ["culture", "performance"] },

  // SAFL
  { title: "Geeta Spardha", club: "SAFL", tags: ["culture", "performance"] },
  { title: "Bamboozled", club: "SAFL", tags: ["strategy", "mystery"] },

  // Quiz Club
  { title: "HELM Quiz", club: "Quiz Club", tags: ["culture", "strategy"] },

  // Fashion Club
  { title: "Prose Pose Parade", club: "Fashion Club", tags: ["performance", "creative"] },

  // Music Club
  { title: "Symphonies of the Soul", club: "Music Club", tags: ["creative", "culture"] },
];

export type QuizResult = {
  archetype: ArchetypeId;
  summary: string;
  topAxes: QuizAxis[];
  recommendations: QuizEvent[];
};

function topAxesFromScores(scores: Record<QuizAxis, number>): QuizAxis[] {
  return (Object.keys(scores) as QuizAxis[])
    .sort((a, b) => scores[b] - scores[a])
    .slice(0, 2);
}

export function scoreQuiz(answers: number[]): QuizResult {
  const scores: Record<QuizAxis, number> = {
    mystery: 0,
    words: 0,
    performance: 0,
    creative: 0,
    strategy: 0,
    culture: 0,
  };

  answers.forEach((choiceIndex, qi) => {
    const q = QUIZ_QUESTIONS[qi];
    const opt = q.options[choiceIndex];
    if (!opt) return;
    for (const k of Object.keys(opt.points) as QuizAxis[]) {
      scores[k] += opt.points[k] ?? 0;
    }
  });

  const top2 = topAxesFromScores(scores);
  const key = top2.join("+");

  const archetypeMap: Record<string, { id: ArchetypeId; summary: string }> = {
    "mystery+strategy": {
      id: "The Sleuth",
      summary: "You like layered problems, hidden structure, and the satisfaction of a clean solve.",
    },
    "words+strategy": {
      id: "The Wordsmith",
      summary: "You’re sharp with language and you enjoy games where precision wins.",
    },
    "performance+strategy": {
      id: "The Tactician",
      summary: "You like pressure, formats, and the thrill of nailing it in real time.",
    },
    "creative+words": {
      id: "The Storyweaver",
      summary: "You’re here for prompts, style, and writing that feels like you.",
    },
    "performance+creative": {
      id: "The Performer",
      summary: "You do well when the room is watching. Presence is your superpower.",
    },
    "culture+strategy": {
      id: "The All-Rounder",
      summary: "You like knowledge, themes, and structured competition. You’ll fit in everywhere.",
    },
  };

  const archetype =
    archetypeMap[key]?.id ??
    (top2.includes("mystery") ? "The Sleuth"
    : top2.includes("words") ? "The Wordsmith"
    : top2.includes("performance") ? "The Performer"
    : top2.includes("creative") ? "The Storyweaver"
    : "The All-Rounder");

  const summary =
    archetypeMap[key]?.summary ??
    "You’re flexible, curious, and you’ll have a good time across formats.";

  // Recommend 4 events:
  // - prioritize matches on top axes
  // - ensure variety across clubs (so it’s not 4 ELAS events)
  const sorted = [...QUIZ_EVENTS].sort((a, b) => {
    const scoreA = a.tags.filter((t) => top2.includes(t)).length;
    const scoreB = b.tags.filter((t) => top2.includes(t)).length;
    return scoreB - scoreA;
  });

  const picks: QuizEvent[] = [];
  const usedClubs = new Set<string>();

  // first pass: best matches, try unique clubs
  for (const ev of sorted) {
    if (picks.length >= 4) break;
    const match = ev.tags.some((t) => top2.includes(t));
    if (!match) continue;
    if (!usedClubs.has(ev.club)) {
      picks.push(ev);
      usedClubs.add(ev.club);
    }
  }

  // second pass: fill remaining spots with best remaining (any club)
  for (const ev of sorted) {
    if (picks.length >= 4) break;
    if (picks.some((p) => p.title === ev.title)) continue;
    const match = ev.tags.some((t) => top2.includes(t));
    if (!match) continue;
    picks.push(ev);
  }

  // safety: if still short, just top items
  for (const ev of sorted) {
    if (picks.length >= 4) break;
    if (picks.some((p) => p.title === ev.title)) continue;
    picks.push(ev);
  }

  return { archetype, summary, topAxes: top2, recommendations: picks };
}
