"use client";

import React, { useEffect, useRef, useState } from "react";
import { Navbar } from "@/components/ui/navbar";
import { Footer } from "@/components/ui/footer";
import { cn } from "@/lib/utils";
import { useVeil } from "@/components/veil-provider";


export function SiteShell({ children }: { children: React.ReactNode }) {
  const auraRef = useRef<HTMLDivElement | null>(null);

  const { veil, toggle } = useVeil();

  

  useEffect(() => {
  const onMove = (e: MouseEvent) => {
    const el = auraRef.current;
    if (!el) return;
    el.style.transform = `translate(${e.clientX - 160}px, ${e.clientY - 160}px)`;
  };
  window.addEventListener("mousemove", onMove, { passive: true });
  return () => window.removeEventListener("mousemove", onMove);
}, []);


  return (
  <div
  className={cn(
    "relative min-h-screen overflow-x-hidden bg-radial-ink",
    veil && "vm-veil"
  )}
>




      {/* slow ambient drift (only when veil is on) */}
      <div
  className="pointer-events-none fixed inset-0 z-0 opacity-100 transition-opacity duration-500"
  aria-hidden="true"
>
  <div className="vm-ambient-drift absolute inset-0" />
</div>


      {/* starfield */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-[0.12] mix-blend-screen">
  <Starfield />
</div>

{/* veil sparkles (only when veil is on) */}
<div
  className={cn(
    "pointer-events-none fixed inset-0 z-[2] transition-opacity duration-500 mix-blend-screen",
    veil ? "opacity-100" : "opacity-0"
  )}
  aria-hidden="true"
>
  <VeilSparkles />
</div>


 {/* grain */}
 <div
  className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-[0.055]"
  aria-hidden="true"
>
  <Noise />
</div>


      {/* stardust trail (only when veil is on) */}
      <Stardust />

<Navbar onToggleVeil={toggle} veilOn={veil} />

      

      <main id="content" className="relative z-10">

        {children}
      </main>

      <Footer />
    </div>
  );
}

function VeilSparkles() {
  // deterministic sprinkle of stars
  const stars = Array.from({ length: 140 }).map((_, i) => {
    const x = (i * 73) % 100;
    const y = (i * 41 + (i % 7) * 3) % 100;

    // tiny sizes with slight variation
    const r = 0.12 + ((i * 17) % 10) / 100; // 0.12–0.22

    // stagger twinkle timing
    const dur = 2.6 + ((i * 29) % 22) / 10; // 2.6–4.8s
    const del = -((i * 37) % 30) / 10;      // -0.0–-3.0s

    return (
      <circle
        key={i}
        cx={`${x}%`}
        cy={`${y}%`}
        r={r}
        className="vm-sparkle fill-gold"
        style={{
          animationDuration: `${dur}s`,
          animationDelay: `${del}s`,
          opacity: 0.4,
        }}
      />
    );
  });

  return (
    <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      {stars}
    </svg>
  );
}


function Noise() {
  return (
    <svg
      className="absolute inset-0 h-full w-full overflow-hidden"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
    >

      <filter id="n">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" stitchTiles="stitch" />
      </filter>
      <rect width="100%" height="100%" filter="url(#n)" opacity="0.35" />
    </svg>
  );
}

function Starfield() {
  const stars = Array.from({ length: 220 }).map((_, i) => {
    const x = (i * 71) % 100;
    const y = (i * 47) % 100;
    const r = ((i * 13) % 9) / 10 + 0.15; // tiny
    const o = ((i * 19) % 10) / 10;       // opacity variation

    return (
      <circle
        key={i}
        cx={`${x}%`}
        cy={`${y}%`}
        r={r}
        opacity={0.12 + o * 0.22}
        className="fill-gold"
      />
    );
  });

  return (
    <svg className="h-full w-full">
      {stars}
      <rect width="100%" height="100%" fill="rgba(0,0,0,0.25)" />
    </svg>
  );
}



function Stardust() {
  const ref = useRef<HTMLCanvasElement | null>(null);
  const dots = useRef<{ x: number; y: number; t: number; s: number }[]>([]);
  const raf = useRef<number | null>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    let w = 0,
      h = 0;

    const resize = () => {
      const dpr = Math.max(1, window.devicePixelRatio || 1);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMove = (e: PointerEvent) => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;

      // subtle: only a couple per move
      for (let i = 0; i < 2; i++) {
        dots.current.push({
          x: e.clientX + (Math.random() * 10 - 5),
          y: e.clientY + (Math.random() * 10 - 5),
          t: performance.now(),
          s: 0.7 + Math.random() * 1.1,
        });
      }
      if (dots.current.length > 220) dots.current.splice(0, dots.current.length - 220);
    };

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      const now = performance.now();
      const life = 850;

      for (let i = dots.current.length - 1; i >= 0; i--) {
        const d = dots.current[i];
        const age = now - d.t;
        if (age > life) {
          dots.current.splice(i, 1);
          continue;
        }
        const a = 1 - age / life;

        ctx.globalAlpha = a * 0.35;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.s, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(214,181,109,1)";
        ctx.fill();

        ctx.globalAlpha = a * 0.10;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.s * 4.2, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(214,181,109,1)";
        ctx.fill();
      }

      raf.current = requestAnimationFrame(tick);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    raf.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
  <canvas
    ref={ref}
    aria-hidden="true"
    className="pointer-events-none fixed inset-0 z-[15] block"
    style={{ overflow: "hidden" }}
  />
);

}
