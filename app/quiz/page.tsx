import { Section } from "@/components/ui/section";
import { MoonQuiz } from "@/components/quiz/moon-quiz";

export default function QuizPage() {
  return (
    <div>
      <Section
        eyebrow="Pottermore vibes"
        title="Moonlit Sorting"
        desc="Answer a few cursed questions and we’ll tell you which VM event you’d enjoy the most."
      >
        <MoonQuiz />
      </Section>
    </div>
  );
}
