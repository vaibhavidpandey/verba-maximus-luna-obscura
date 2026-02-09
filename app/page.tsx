"use client";

import { MoonScene } from "@/components/moon-scene";
import { Button } from "@/components/ui/button";
import { FloatTitle } from "@/components/ui/float-title";
import { Section } from "@/components/ui/section";
import {
  FEST,
  HEADLINERS,
  PASSES,
  PREVIOUS_SPONSORS,
  PARTNERS,
  DOWNLOADS,
} from "@/lib/content";
import {
  ArrowRight,
  Ticket,
  Wand2,
  Sparkles,
  Download,
  Stars,
} from "lucide-react";
import { useState } from "react";
import type { ReactNode } from "react";




console.log("FloatTitle =", FloatTitle);


const VERSES = [
  `By candle’s breath the cards lie bare,
A silver truth in ravened air.
Turn the moon - what fate is spun,
When inked stars bleed and speak as one.`,

  `Where moonlight rots and secrets croon,
The oracle wakes beneath black noon.
Ask not what - but what you owe,
For every card knows what you don’t.`,

  `In velvet night the symbols stare,
Each crown a lie, each blade a prayer.
Draw thy fate with trembling hand
The moon remembers, understands.`,

  `By wax and ash, by bone and rune,
We bargain truths with the darker moon.
Turn the card be warned, be brave:
Not all who ask shall leave the same.`,

  `By moon unturned and omen drawn,
We read the night till self is gone.
The cards speak soft, yet never lie -
Some truths are sealed for those who try.`,

  `Turn the card, but count the cost,
For every truth demands its ghost.
The moon looks on, unblinking, pale
And marks the brave who dare the veil.`,

  `In inked arcana, fate lies bound,
A crown, a blade, a loss, a crown.
Read not the signs with mortal sight
The moon decides who earns the night.`,

  `By shadow cast and silence sworn,
The future bleeds where cards are torn.
Ask thy fate beneath dark tune-
But never lie before the moon.`,

  `By veiled decree and starless sign,
The moon weighs souls like ancient coin.
Speak not in hope, nor plea, nor fear
The cards hear truth, and nothing dear.`,

  `In hollow light the symbols wake,
Each truth a vow you cannot break.
Draw once - then stand where shadows choose,
For fate remembers what you lose.`,

  `Beneath the moon that does not shine,
The cards align, the hours unwind.
What’s drawn is sealed, what’s seen is sworn
Some answers ask to be outgrown.`,

  `By iron night and breath held thin,
The reading carves what lies within.
Turn not the card with borrowed will
The moon exacts what hearts conceal.`,

  `Where silence hums and futures lean,
The arcane waits in inky sheen.
Turn the card - let courage bloom,
Or kneel unnamed before the moon.`,
];

function TarotOracleCard() {
  const [verse, setVerse] = useState<string | null>(null);

  function draw() {
    const pick = VERSES[Math.floor(Math.random() * VERSES.length)];
    setVerse(pick);
  }

  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6 shadow-glow2">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />

      <div className="font-display text-xl text-gold-2">
  <FloatTitle text="The Oracle" />
</div>

      <p className="mt-2 text-sm text-ash/85">A single draw. A single truth.</p>

      <div className="mt-5 rounded-2xl border border-white/10 bg-obsidian/60 p-4">
        {verse ? (
          <pre className="whitespace-pre-wrap font-display text-sm leading-6 text-ash/90">
            {verse}
          </pre>
        ) : (
          <p className="text-sm text-ash/70">Turn the card to begin.</p>
        )}
      </div>

      <div className="mt-5">
        <button
          type="button"
          onClick={draw}
          className="inline-flex items-center justify-center rounded-2xl border border-gold/30 bg-gold/10 px-4 py-2 font-display text-sm text-gold-2 shadow-glow transition hover:bg-gold/15"
        >
          Turn the card
        </button>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <div>
      <Hero />

      <Section
        eyebrow="Flagship roster"
        title="Enter the realm."
        desc="Luna Obscura is a slow-burning world: secrets beneath the surface, clues in the margins, and a moon that keeps score."
      >
        <div className="grid gap-4 md:grid-cols-2">
          {HEADLINERS.map((e) => (
            <div
              key={e.title}
              className="group rounded-3xl border border-white/10 bg-white/[0.03] p-6 shadow-glow2 transition hover:bg-white/[0.05]"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="font-display text-2xl text-gold-2">
  <FloatTitle text={e.title} />
</div>

                  <p className="mt-2 text-sm text-ash/85">{e.blurb}</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                  <Stars className="h-5 w-5 text-gold-2/90" />
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {e.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-ash/80"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-5">
                <Button href="/events" variant="ghost">
                  Explore events <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Interactive"
        title="Play with the website."
        desc="Verble (daily) and a Sorting Hat devised to discern where you belong, and to deliver you to it."
      >
        <div className="grid gap-4 md:grid-cols-3">
          <Feature
            icon={<Wand2 className="h-5 w-5" />}
            title="Verble"
            desc="A Wordle-style daily spell. Guess the lunar word. Keep a streak."
            href="/verble"
          />
          <Feature
            icon={<Sparkles className="h-5 w-5" />}
            title="Which event are you?"
            desc="A branching quiz that recommends the VM event you’d thrive in."


            href="/quiz"
          />
          <Feature
            icon={<Ticket className="h-5 w-5" />}
            title="Passes"
            desc="One night. Multiple ways in. Explore our range of passes and decide which suits you best!"
            href="#passes"
          />
        </div>
      </Section>

      <Section
        eyebrow="Registrations"
        title="Choose your pass."
        desc={`${FEST.datesText} • ${FEST.venueText}`}
        className="scroll-mt-24"
      >
        <div id="passes" className="grid gap-4 md:grid-cols-2">
          {PASSES.map((p) => (
            <div
              key={p.id}
              className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6"
            >
              <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />

              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="font-display text-2xl text-gold-2">
  <FloatTitle text={p.name} />
</div>

                  <div className="mt-1 text-sm text-ash/85">{p.tagline}</div>
                </div>

                <div className="rounded-2xl border border-gold/25 bg-gold/10 px-4 py-2 font-display text-xl text-gold-2 shadow-glow">
                  ₹{p.priceINR}
                </div>
              </div>

              <ul className="mt-4 grid gap-2 text-sm text-ash/85">
                {p.includes.map((i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold/80" />
                    {i}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-3">
                <Button href={FEST.contact.unifest} target="_blank">
                  Register via Unifest <ArrowRight className="h-4 w-4" />
                </Button>
                <Button href="/downloads" variant="ghost">
                  Download brochure <Download className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Section>

    <Section
  eyebrow="Partners"
  title="Stalls & collabs"
  desc="Beyond the stage, beyond the page."
>
  <div className="grid gap-4 md:grid-cols-2">
    {/* Food & Drink */}
    <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
      <div className="font-display text-xl text-gold-2">
  <FloatTitle text="Food & Drink" />
</div>

      <ul className="mt-3 grid gap-2 text-sm text-ash/85">
        <li>Exotic Shawarma</li>
        <li>Burger King</li>
        <li>Gusto Cafe</li>
        <li>La Pizzeria</li>
        <li>Chique Confectionery</li>
        <li>Chosto London</li>
      </ul>
    </div>

    {/* Collabs & Activity Stalls */}
<div className="grid gap-4">
  {/* Existing collabs */}
  {PARTNERS.map((p) => (
    <div
      key={p.name}
      className="rounded-3xl border border-white/10 bg-white/[0.03] p-6"
    >
      <div className="font-display text-xl text-gold-2">
        <FloatTitle text={p.name} />
      </div>
      <p className="mt-2 text-sm text-ash/85">{p.desc}</p>
    </div>
  ))}

  {/* Hair Dyeing – Fashion Club */}
  <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
    <div className="font-display text-xl text-gold-2">
      <FloatTitle text="Hair Dyeing Booth" />
    </div>
    <p className="mt-2 text-sm text-ash/85">
      Temporary colour, bold choices, and quick transformations - step out with a new shade under the moon.
    </p>
    <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-ash/80">
      <span className="h-1.5 w-1.5 rounded-full bg-gold/70 shadow-glow" />
      Fashion Club
    </div>
  </div>

  {/* Origami – ELAS */}
  <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
    <div className="font-display text-xl text-gold-2">
      <FloatTitle text="Origami Corner" />
    </div>
    <p className="mt-2 text-sm text-ash/85">
      Fold paper into creatures, charms, and keepsakes between events and sessions.
    </p>
    <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-ash/80">
      <span className="h-1.5 w-1.5 rounded-full bg-gold/70 shadow-glow" />
      ELAS
    </div>
  </div>
</div>

  </div>
</Section>


      <Section
        eyebrow="Brochures"
        title="Downloads"
        desc="Everything in one place: sponsors, publicity, events, school brochure + crossword."
      >
        <div className="grid gap-3 md:grid-cols-2">
          {DOWNLOADS.map((d) => (
            <a
              key={d.href}
              href={d.href}
              className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-sm text-ash/85 transition hover:border-gold/30 hover:text-gold-2 hover:shadow-glow"
            >
              <span>{d.label}</span>
              <ArrowRight className="h-4 w-4 opacity-70 group-hover:opacity-100" />
            </a>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Credentials"
        title="Previously seen at VM"
        desc="Some of the brands that have backed us before."
      >
        <div className="flex flex-wrap gap-2">
          {PREVIOUS_SPONSORS.map((s) => (
            <span
              key={s}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-ash/80"
            >
              {s}
            </span>
          ))}
        </div>
      </Section>

      <CTA />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/20 bg-gold/10 px-4 py-1.5 text-xs text-gold-2 shadow-glow">
              <span className="h-1.5 w-1.5 rounded-full bg-gold/90" />
              {FEST.datesText}
            </div>

            <h1 className="mt-5 font-display text-4xl tracking-wide text-gold-2 md:text-6xl">
              <FloatTitle text={FEST.theme} />
            </h1>

            <p className="mt-3 text-base text-ash/85 md:text-lg">
              Verba Maximus is BITS Pilani, Hyderabad Campus’ annual literary fest
              by ELAS. This year, we invite you into the dark side of the moon.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button href="/verble">
                Play Verble <Wand2 className="h-4 w-4" />
              </Button>
              <Button href="/quiz" variant="ghost">
                Take the quiz <Ticket className="h-4 w-4" />
              </Button>
              <Button href="/events" variant="ghost">
                Browse events <ArrowRight className="h-4 w-4" />
              </Button>
            </div>

            <div className="mt-8 rounded-3xl border border-white/10 bg-white/[0.03] p-5">
              <div className="text-xs text-ash/70">Contact</div>
              <div className="mt-2 grid gap-2 text-sm text-ash/85 sm:grid-cols-2">
                <a className="hover:text-gold-2" href={`tel:${FEST.contact.phone}`}>
                  {FEST.contact.phone}
                </a>
                <a className="hover:text-gold-2" href={`mailto:${FEST.contact.email}`}>
                  {FEST.contact.email}
                </a>
                <a
                  className="hover:text-gold-2"
                  href={FEST.contact.instagram}
                  target="_blank"
                  rel="noreferrer"
                >
                  Instagram
                </a>
                <a
                  className="hover:text-gold-2"
                  href={FEST.contact.unifest}
                  target="_blank"
                  rel="noreferrer"
                >
                  Unifest listing
                </a>
              </div>
            </div>
          </div>
          <div>
            <MoonScene />
            <div className="mt-4">
              <TarotOracleCard />
            </div>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
    </section>
  );
}

function Feature({
  icon,
  title,
  desc,
  href,
}: {
  icon: ReactNode;
  title: string;
  desc: ReactNode; // allow components
  href: string;
}) {

  return (
    <a
      href={href}
      className="group rounded-3xl border border-white/10 bg-white/[0.03] p-6 shadow-glow2 transition hover:bg-white/[0.05] hover:border-gold/25"
    >
      <div className="flex items-center justify-between">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-3 text-gold-2 transition group-hover:shadow-glow">
          {icon}
        </div>
        <ArrowRight className="h-4 w-4 opacity-60 group-hover:opacity-100" />
      </div>
      <div className="mt-4 font-display text-xl text-gold-2">
  <FloatTitle text={title} />
</div>

      <p className="mt-2 text-sm text-ash/85">{desc}</p>
    </a>
  );
}

function CTA() {
  return (
    <Section
      eyebrow="Last stop"
      title="Build your streak. Then show up."
      desc="Play Verble every day till VM, take the quiz, and step into Luna Obscura on campus."
    >
      <div className="rounded-[2rem] border border-gold/25 bg-gold/10 p-8 shadow-glow2">
        <div className="grid gap-6 md:grid-cols-2 md:items-center">
          <div>
            <div className="font-display text-3xl text-gold-2">
  <FloatTitle text="See you under the moon." />
</div>

          </div>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <Button href="/verble">
              Verble <Wand2 className="h-4 w-4" />
            </Button>
            <Button href="/quiz" variant="ghost">
              Quiz <Ticket className="h-4 w-4" />
            </Button>
            <Button href="/downloads" variant="ghost">
              Downloads <Download className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}


