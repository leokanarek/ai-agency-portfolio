import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Tone = "neutral" | "accent" | "danger" | "warning";

const tones: Record<Tone, string> = {
  neutral: "bg-white/5 text-text-secondary shadow-[inset_0_0_0_1px_var(--border)]",
  accent: "bg-accent-tint text-accent",
  danger: "bg-danger-tint text-danger",
  warning: "bg-[rgba(245,196,81,0.12)] text-warning",
};

type BadgeProps = { tone?: Tone; mono?: boolean; className?: string; children: ReactNode };

export function Badge({ tone = "neutral", mono = false, className, children }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex h-6 shrink-0 items-center rounded-full px-2.5 whitespace-nowrap",
        mono ? "font-mono text-[11px] font-medium tracking-[0.04em]" : "text-xs font-medium",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
