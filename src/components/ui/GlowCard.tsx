import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

type GlowCardProps<T extends ElementType> = {
  as?: T;
  /** "strong" = brighter purple ring (e.g. the highlighted card in a grid). */
  emphasis?: "default" | "strong";
  /** Lift on hover; only for cards that are themselves interactive or contain a link. */
  interactive?: boolean;
  className?: string;
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "className" | "children">;

/**
 * Surface card with a purple radial glow at the bottom edge (DESIGN-SCHEMA.md 1).
 * Glow is a static CSS gradient; hover only animates transform.
 */
export function GlowCard<T extends ElementType = "div">({
  as,
  emphasis = "default",
  interactive = false,
  className,
  children,
  ...rest
}: GlowCardProps<T>) {
  const Tag: ElementType = as ?? "div";
  return (
    <Tag
      className={cn(
        "relative isolate overflow-hidden rounded-[20px] border bg-surface bg-glow-bottom",
        emphasis === "strong" ? "border-accent/60" : "border-glow-border",
        interactive &&
          "transition-transform duration-150 ease-[var(--ease-out)] [@media(hover:hover)]:hover:-translate-y-0.5",
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
}
