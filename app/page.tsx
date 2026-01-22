import { MoonScene } from "@/components/moon-scene";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { FEST, HEADLINERS, PASSES, PREVIOUS_SPONSORS, PARTNERS, DOWNLOADS } from "@/lib/content";
import { ArrowRight, Ticket, Wand2, Sparkles, Download, Stars } from "lucide-react";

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
                    {e.title}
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
        desc="Pottermore energy, but make it BPHC-coded. Verble (daily), a moonlit quiz, hidden side quests, and cursed little easter eggs."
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
            desc="A branching, animated quiz that recommends the VM event you’d thrive in."
            href="/quiz"
          />
          <Feature
            icon={<Ticket className="h-5 w-5" />}
            title="Passes"
            desc="Clean checkout-style cards you can wire to Unifest or your own payments later."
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
                    {p.name}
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
        desc="Little worlds inside the bigger world."
      >
        <div className="grid gap-4 md:grid-cols-2">
          {PARTNERS.map((p) => (
            <div
              key={p.name}
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-6"
            >
              <div className="font-display text-xl text-gold-2">{p.name}</div>
              <p className="mt-2 text-sm text-ash/85">{p.desc}</p>
              <div className="mt-5 rounded-2xl border border-white/10 bg-obsidian/60 p-3">
                <img
                  src="/merch.jpg"
                  alt="Luna Obscura merch"
                  className="h-auto w-full rounded-xl opacity-95"
                />
              </div>
            </div>
          ))}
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
              className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-sm text-ash/85 hover:text-gold-2 hover:border-gold/30 hover:shadow-glow transition"
            >
              <span>{d.label}</span>
              <ArrowRight className="h-4 w-4 opacity-70 group-hover:opacity-100" />
            </a>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Social proof"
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
              {FEST.theme}
            </h1>
            <p className="mt-3 text-base text-ash/85 md:text-lg">
              Verba Maximus is BITS Pilani, Hyderabad Campus’ annual literary fest by ELAS.
              This year, we invite you into the dark side of the moon.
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
                <a className="hover:text-gold-2" href={FEST.contact.instagram} target="_blank" rel="noreferrer">
                  Instagram
                </a>
                <a className="hover:text-gold-2" href={FEST.contact.unifest} target="_blank" rel="noreferrer">
                  Unifest listing
                </a>
              </div>
            </div>
          </div>

          <div>
            <MoonScene />
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <MiniCard title="Gothic UI" desc="Gold-on-ink, moonlight glow, soft grain." />
              <MiniCard title="Easter eggs" desc="Hidden interactions. Hover. Click. Explore." />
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
  icon: React.ReactNode;
  title: string;
  desc: string;
  href: string;
}) {
  return (
    <a
      href={href}
      className="group rounded-3xl border border-white/10 bg-white/[0.03] p-6 shadow-glow2 transition hover:bg-white/[0.05] hover:border-gold/25"
    >
      <div className="flex items-center justify-between">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-3 text-gold-2 group-hover:shadow-glow transition">
          {icon}
        </div>
        <ArrowRight className="h-4 w-4 opacity-60 group-hover:opacity-100" />
      </div>
      <div className="mt-4 font-display text-xl text-gold-2">{title}</div>
      <p className="mt-2 text-sm text-ash/85">{desc}</p>
    </a>
  );
}

function MiniCard({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
      <div className="font-display text-lg text-gold-2">{title}</div>
      <div className="mt-1 text-sm text-ash/85">{desc}</div>
    </div>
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
            <div className="font-display text-3xl text-gold-2">See you under the moon.</div>
            <p className="mt-3 text-sm text-ash/85">
              Want to make this even more Pottermore? Add your gallery images and event coordinators, and wire the
              registration buttons to your payment/Unifest flow.
            </p>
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
