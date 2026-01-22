import Link from "next/link";
import { FEST } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink/50">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="font-display text-xl text-gold-2">Luna Obscura</div>
            <p className="mt-2 text-sm text-ash/80 max-w-sm">
              The dark side of the moon, but make it literary. Built for Verba Maximus.
            </p>
          </div>

          <div className="text-sm">
            <div className="font-display text-base text-gold-2">Quick links</div>
            <div className="mt-3 grid gap-2 text-ash/85">
              <Link className="hover:text-gold-2" href="/events">Events</Link>
              <Link className="hover:text-gold-2" href="/verble">Verble</Link>
              <Link className="hover:text-gold-2" href="/quiz">Quiz</Link>
              <Link className="hover:text-gold-2" href="/downloads">Downloads</Link>
            </div>
          </div>

          <div className="text-sm">
            <div className="font-display text-base text-gold-2">Contact</div>
            <div className="mt-3 grid gap-2 text-ash/85">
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

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-ash/70 md:flex-row md:items-center md:justify-between">
          <div>© {new Date().getFullYear()} {FEST.name}. Built by ELAS.</div>
          <div className="text-ash/60">Tip: toggle the cursor aura in the header.</div>
        </div>
      </div>
    </footer>
  );
}
