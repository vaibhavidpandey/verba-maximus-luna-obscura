"use client";

import { useEffect, useRef, useState } from "react";
import { Navbar } from "@/components/ui/navbar";
import { Footer } from "@/components/ui/footer";
import { cn } from "@/lib/utils";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const auraRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!enabled) return;
      const el = auraRef.current;
      if (!el) return;
      el.style.transform = `translate(${e.clientX - 160}px, ${e.clientY - 160}px)`;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [enabled]);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-radial-ink">
      {/* ambient layers */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.12] mix-blend-screen">
        <Starfield />
      </div>
      <div
        ref={auraRef}
        className={cn(
          "pointer-events-none absolute left-0 top-0 h-[320px] w-[320px] rounded-full blur-3xl",
          "bg-[radial-gradient(circle_at_30%_30%,rgba(214,181,109,0.35),rgba(6,7,11,0)_55%)]",
          "opacity-60 transition-opacity duration-300"
        )}
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-0 opacity-[0.055]" aria-hidden="true">
        <Noise />
      </div>

      <Navbar
        onToggleAura={() => setEnabled((v) => !v)}
        auraEnabled={enabled}
      />

      <main id="content" className="relative">
        {children}
      </main>

      <Footer />
    </div>
  );
}

function Noise() {
  return (
    <svg className="h-full w-full">
      <filter id="n">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.9"
          numOctaves="3"
          stitchTiles="stitch"
        />
      </filter>
      <rect width="100%" height="100%" filter="url(#n)" opacity="0.35" />
    </svg>
  );
}

function Starfield() {
  // lightweight star dots using SVG — no canvas perf pain.
  const stars = Array.from({ length: 180 }).map((_, i) => {
    const x = (i * 97) % 100;
    const y = (i * 57) % 100;
    const r = ((i * 17) % 10) / 10 + 0.2;
    const o = ((i * 13) % 10) / 10;
    return (
      <circle
        key={i}
        cx={`${x}%`}
        cy={`${y}%`}
        r={r}
        opacity={0.2 + o * 0.35}
        className="fill-gold"
      />
    );
  });
  return (
    <svg className="h-full w-full">
      {stars}
      <radialGradient id="vignette">
        <stop offset="0%" stopColor="rgba(0,0,0,0)" />
        <stop offset="70%" stopColor="rgba(0,0,0,0.15)" />
        <stop offset="100%" stopColor="rgba(0,0,0,0.45)" />
      </radialGradient>
      <rect width="100%" height="100%" fill="url(#vignette)" />
    </svg>
  );
}
