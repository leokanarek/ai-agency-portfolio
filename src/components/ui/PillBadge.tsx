import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type PillBadgeProps = {
  tone?: "neutral" | "accent";
  className?: string;
  children: ReactNode;
};

/** Small pill above every section heading (DESIGN-SCHEMA.md 2.3): dark fill, thin white or purple ring. */
export function PillBadge({ tone = "neutral", className, children }: PillBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex h-8 items-center rounded-full bg-surface-2 px-4 text-[13px] font-medium whitespace-nowrap text-text-primary",
        tone === "accent"
          ? "shadow-[inset_0_0_0_1px_var(--glow-border)]"
          : "shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12)]",
        className,
      )}
    >
      {children}
    </span>
  );
}
