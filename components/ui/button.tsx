import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const variants = {
  gold: "border-gold/30 bg-gold/10 text-gold-2 hover:bg-gold/15 hover:shadow-glow",
  ghost:
    "border-white/10 bg-white/5 text-ash hover:text-gold-2 hover:border-gold/30 hover:bg-white/8",
} as const;

type Variant = keyof typeof variants;

type Props =
  | ({
      href: string;
      children: React.ReactNode;
      variant?: "gold" | "ghost";
      className?: string;
      target?: string;
    } & React.AnchorHTMLAttributes<HTMLAnchorElement>)
  | ({
      onClick: () => void;
      children: React.ReactNode;
      variant?: "gold" | "ghost";
      className?: string;
    } & React.ButtonHTMLAttributes<HTMLButtonElement>);

export function Button(props: Props) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm transition border";

  // @ts-expect-error discriminated union by href
  if (props.href) {
    const { href, children, variant = "gold", className, ...rest } = props as any;
    return (
      <Link
        href={href}
        className={cn(base, variants[(variant ?? "gold") as Variant], className)}
        {...rest}
      >
        {children}
      </Link>
    );
  }

  const { onClick, children, variant = "gold", className, ...rest } = props as any;
  return (
    <button
      onClick={onClick}
      className={cn(base, variants[(variant ?? "gold") as Variant], className)}
      {...rest}
    >
      {children}
    </button>
  );
}
