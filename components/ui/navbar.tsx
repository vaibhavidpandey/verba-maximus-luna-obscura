"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MoonStar, Sparkles, Wand2, Grid3X3, Ticket, Download, ToggleLeft, ToggleRight } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home", icon: MoonStar },
  { href: "/events", label: "Events", icon: Sparkles },
  { href: "/verble", label: "Verble", icon: Wand2 },
  { href: "/quiz", label: "Quiz", icon: Ticket },
  { href: "/gallery", label: "Gallery", icon: Grid3X3 },
  { href: "/downloads", label: "Downloads", icon: Download },
];

export function Navbar({
  onToggleAura,
  auraEnabled,
}: {
  onToggleAura: () => void;
  auraEnabled: boolean;
}) {
  const path = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/55 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="group flex items-center gap-3">
          <div className="relative h-10 w-10 rounded-full border border-gold/30 bg-obsidian shadow-glow">
            <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(214,181,109,0.35),rgba(0,0,0,0)_55%)] animate-pulseGlow" />
            <div className="absolute inset-[8px] rounded-full border border-gold/30" />
          </div>
          <div className="leading-tight">
            <div className="font-display text-lg tracking-wide text-gold-2">
              Verba Maximus
            </div>
            <div className="text-xs text-ash/80">
              Luna Obscura • dark side of the moon
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map(({ href, label, icon: Icon }) => {
            const active = path === href;
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "group flex items-center gap-2 rounded-full px-3 py-2 text-sm transition",
                  "text-ash hover:text-gold-2 hover:bg-white/5",
                  active && "bg-white/7 text-gold-2 shadow-glow"
                )}
              >
                <Icon className="h-4 w-4 opacity-80 group-hover:opacity-100" />
                {label}
              </Link>
            );
          })}
        </nav>

        <button
          onClick={onToggleAura}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-ash hover:text-gold-2 hover:border-gold/30 hover:shadow-glow transition"
          title="Toggle cursor aura"
        >
          {auraEnabled ? (
            <ToggleRight className="h-4 w-4" />
          ) : (
            <ToggleLeft className="h-4 w-4" />
          )}
          Aura
        </button>
      </div>

      {/* mobile nav */}
      <div className="md:hidden border-t border-white/10">
        <div className="mx-auto grid max-w-6xl grid-cols-3 gap-2 px-3 py-2">
          {links.slice(0, 6).map(({ href, label, icon: Icon }) => {
            const active = path === href;
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs transition",
                  "text-ash hover:text-gold-2 hover:bg-white/5",
                  active && "bg-white/7 text-gold-2 shadow-glow"
                )}
              >
                <Icon className="h-4 w-4 opacity-80" />
                {label}
              </Link>
            );
          })}
        </div>
      </div>
    </header>
  );
}
