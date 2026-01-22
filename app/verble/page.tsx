import { Section } from "@/components/ui/section";
import { VerbleGame } from "@/components/verble/verble-game";

export default function VerblePage() {
  return (
    <div>
      <Section
        eyebrow="Daily word game"
        title="Verble"
        desc="Wordle, but Luna Obscura-coded. (Yes, it’s Verble — not Verbal.)"
      >
        <VerbleGame />
      </Section>
    </div>
  );
}
