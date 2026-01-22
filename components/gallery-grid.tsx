"use client";

import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { X } from "lucide-react";

export function GalleryGrid({ sources }: { sources: string[] }) {
  const [active, setActive] = useState<string | null>(null);
  const items = useMemo(() => sources.filter(Boolean), [sources]);

  if (items.length === 0) {
    return (
      <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 text-sm text-ash/85">
        No images yet. Drop photos into <span className="text-gold-2">/public/gallery</span> and list them in{" "}
        <span className="text-gold-2">lib/gallery.ts</span>.
      </div>
    );
  }

  return (
    <>
      <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
        {items.map((src) => (
          <button
            key={src}
            onClick={() => setActive(src)}
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-obsidian/40"
          >
            <img
              src={src}
              alt="VM gallery"
              className="h-60 w-full object-cover opacity-90 transition group-hover:scale-[1.03] group-hover:opacity-100"
            />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(700px_circle_at_50%_20%,rgba(214,181,109,0.12),rgba(0,0,0,0)_55%)] opacity-60" />
          </button>
        ))}
      </div>

      {active ? (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-ink/60 shadow-glow2">
            <button
              onClick={() => setActive(null)}
              className="absolute right-3 top-3 rounded-full border border-white/10 bg-white/5 p-2 text-ash hover:text-gold-2 hover:border-gold/30 transition"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
            <img src={active} alt="VM gallery enlarged" className="h-auto w-full" />
          </div>
        </div>
      ) : null}
    </>
  );
}
