"use client";

import { cn } from "@/lib/utils";
import { FloatTitle } from "@/components/ui/float-title";

export function Section({
  eyebrow,
  title,
  desc,
  children,
  className,
}: {
  eyebrow?: string;
  title: string;
  desc?: React.ReactNode; // allow components
  children: React.ReactNode;
  className?: string;
}) {

  return (
    <section className={cn("py-14", className)}>
      <div className="mx-auto max-w-6xl px-4">
        <div className="max-w-3xl">
          {eyebrow ? (
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-ash/80">
              <span className="h-1.5 w-1.5 rounded-full bg-gold/70 shadow-glow" />
              {eyebrow}
            </div>
          ) : null}

          <h2 className="mt-4 font-display text-3xl tracking-wide text-gold-2 md:text-4xl">
            <FloatTitle text={title} />
          </h2>

          {desc ? (
            <p className="mt-3 text-base text-ash/85 md:text-lg">{desc}</p>
          ) : null}
        </div>

        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}
