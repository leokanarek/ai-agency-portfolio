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
 * Surface card with a layered purple glow from the bottom edge, a glowing frame and a soft shadow
 * behind it (`.glow-card` in globals.css). Static CSS; hover only animates opacity and transform.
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
        "glow-card rounded-[20px]",
        interactive &&
          "transition-transform duration-150 ease-[var(--ease-out)] [@media(hover:hover)]:hover:-translate-y-0.5",
        className,
      )}
      data-emphasis={emphasis}
      {...rest}
    >
      {children}
    </Tag>
  );
}
