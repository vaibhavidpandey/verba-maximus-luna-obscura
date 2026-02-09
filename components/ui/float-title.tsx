"use client";

import { cn } from "@/lib/utils";

export function FloatTitle({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  return (
    <span className={cn("vm-float-title", className)} aria-label={text}>
      {Array.from(text).map((ch, i) => {
        if (ch === " ") {
          return <span key={i} className="vm-float-space">&nbsp;</span>;
        }

        return (
          <span
            key={i}
            className="vm-float-char"
            style={{ ["--i" as any]: i }}
          >
            {ch}
          </span>
        );
      })}
    </span>
  );
}
