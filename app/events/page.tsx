import { EVENTS } from "@/lib/content";
import { Section } from "@/components/ui/section";

export default function EventsPage() {
  return (
    <div>
      <Section
        eyebrow="Line-up"
        title="Events"
        desc="Everything from murder mysteries to word games to writing under live music."
      >
        <div className="grid gap-6">
          {EVENTS.map((sec) => (
            <div key={sec.section} className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
              <div className="font-display text-2xl text-gold-2">{sec.section}</div>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                {sec.items.map((e) => (
                  <div
                    key={e.title}
                    className="rounded-2xl border border-white/10 bg-obsidian/50 p-5 hover:border-gold/25 transition"
                  >
                    <div className="font-display text-xl text-gold-2">{e.title}</div>
                    <p className="mt-2 text-sm text-ash/85">{e.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
