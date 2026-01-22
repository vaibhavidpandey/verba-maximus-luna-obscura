export type Axis = "mystery" | "words" | "performance" | "argument" | "writing" | "myth";

export type QuizOption = {
  label: string;
  scores: Partial<Record<Axis, number>>;
};

export type QuizQuestion = {
  id: string;
  prompt: string;
  options: QuizOption[];
};

export const QUIZ: QuizQuestion[] = [
  {
    id: "door",
    prompt: "You find a door in the dark. It’s locked. You…",
    options: [
      { label: "Listen to it. The door has a story.", scores: { mystery: 2, writing: 1 } },
      { label: "Search for patterns. Every lock has a logic.", scores: { words: 2, myth: 1 } },
      { label: "Kick it open with confidence and a speech.", scores: { performance: 2, argument: 1 } },
      { label: "Bargain with it. Convince it to unlock itself.", scores: { argument: 2 } },
    ],
  },
  {
    id: "moon",
    prompt: "The moon speaks. It asks what you want most.",
    options: [
      { label: "Truth.", scores: { mystery: 2 } },
      { label: "A perfect sentence.", scores: { writing: 2, words: 1 } },
      { label: "An audience that can’t look away.", scores: { performance: 2 } },
      { label: "A battle you can win with words.", scores: { argument: 2, words: 1 } },
    ],
  },
  {
    id: "music",
    prompt: "A band starts playing in the distance. Your first instinct?",
    options: [
      { label: "Write something immediately. Capture the feeling.", scores: { writing: 2 } },
      { label: "Turn it into a rapid-fire performance.", scores: { performance: 2 } },
      { label: "Decode the hidden message in the rhythm.", scores: { mystery: 1, myth: 1, words: 1 } },
      { label: "Use it as background while you solve puzzles.", scores: { words: 2 } },
    ],
  },
  {
    id: "crowd",
    prompt: "Pick your ideal chaos:",
    options: [
      { label: "A murder mystery room full of suspects.", scores: { mystery: 2 } },
      { label: "A crossword so hard it feels personal.", scores: { words: 2 } },
      { label: "A stage. A mic. One minute. No mercy.", scores: { performance: 2 } },
      { label: "A debate where you defend the worst take.", scores: { argument: 2 } },
    ],
  },
  {
    id: "myth",
    prompt: "Someone hands you a book. It opens to…",
    options: [
      { label: "Myths, etymology, history. Delicious.", scores: { myth: 2 } },
      { label: "A blank page. Finally.", scores: { writing: 2 } },
      { label: "A riddle. Obviously.", scores: { words: 2, mystery: 1 } },
      { label: "A courtroom transcript.", scores: { argument: 2 } },
    ],
  },
  {
    id: "final",
    prompt: "Choose a lunar weapon:",
    options: [
      { label: "A silver pen.", scores: { writing: 2 } },
      { label: "A dictionary with secrets.", scores: { words: 2 } },
      { label: "A spotlight.", scores: { performance: 2 } },
      { label: "A closing argument.", scores: { argument: 2 } },
    ],
  },
];

export type Result = {
  title: string;
  subtitle: string;
  recommendation: string;
  primaryEvent: string;
};

export const RESULT_MAP: Record<Axis, Result> = {
  mystery: {
    title: "The Investigator",
    subtitle: "You live for the clue that nobody else noticed.",
    recommendation: "You’ll thrive in story-driven puzzles and deduction arcs.",
    primaryEvent: "Sherlocked / ARG",
  },
  words: {
    title: "The Lexicon Duelist",
    subtitle: "Word games are your natural habitat.",
    recommendation: "Bring your reflexes, your vocabulary, and your spite (lovingly).",
    primaryEvent: "Lexicon League",
  },
  performance: {
    title: "The Stage Phantom",
    subtitle: "You turn adrenaline into art.",
    recommendation: "Fast rounds, live pressure, big energy. You’ll shine.",
    primaryEvent: "JAM / Prose Pose Parade / Eclipse Trials",
  },
  argument: {
    title: "The Devil’s Advocate",
    subtitle: "You can defend a cursed opinion and make it sound sane.",
    recommendation: "You’ll eat format-heavy arguments and surprise prompts for breakfast.",
    primaryEvent: "Devil’s Advocate / Eclipse Trials",
  },
  writing: {
    title: "The Moonlit Writer",
    subtitle: "You collect feelings and convert them into language.",
    recommendation: "Give you a prompt and you’ll make it hurt (beautifully).",
    primaryEvent: "Moonlit Margins / Symphonies of the Soul",
  },
  myth: {
    title: "The Lorekeeper",
    subtitle: "You love myth, language, and the why behind everything.",
    recommendation: "Bring your trivia brain. It’s your moment.",
    primaryEvent: "HELM Quiz",
  },
};
