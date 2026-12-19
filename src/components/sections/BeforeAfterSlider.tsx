"use client";

import { Check, ChevronsLeftRight, X } from "lucide-react";
import { useId, useState, type CSSProperties } from "react";
import type { CaseStudy, CasesSection } from "@/content/types";
import { cn } from "@/lib/cn";
import { Badge } from "@/components/ui/Badge";

type BeforeAfterSliderProps = {
  comparison: CaseStudy["comparison"];
  copy: CasesSection["slider"];
  sampleData: string;
};

type LayerProps = {
  tone: "before" | "after";
  label: string;
  comparison: CaseStudy["comparison"];
};

/** One state of the process. PRZED sits in the left half, PO in the right half: at 50% both are readable, sliding reveals one. */
function Layer({ tone, label, comparison }: LayerProps) {
  const before = tone === "before";
  const items = before ? comparison.before : comparison.after;
  return (
    <div
      className={cn(
        "flex h-full flex-col gap-5 p-5 sm:p-6",
        before
          ? "bg-[#141113] bg-[radial-gradient(70%_90%_at_0_0,rgba(255,107,107,0.12),transparent_70%)]"
          : "bg-surface bg-[radial-gradient(70%_90%_at_100%_100%,rgba(168,85,247,0.16),transparent_70%)]",
      )}
    >
      <div className={cn("flex", before ? "justify-start" : "justify-end")}>
        <Badge mono tone={before ? "danger" : "accent"} className="uppercase">
          {label}
        </Badge>
      </div>
      <div className={cn("flex flex-1 flex-col gap-5", before ? "w-1/2 pr-7" : "ml-auto w-1/2 pl-7 text-right")}>
      <dl className="grid gap-4">
        {comparison.metrics.map((metric) => (
          <div key={metric.label} className="flex flex-col gap-1">
            <dt className="text-sm leading-5 text-text-muted">{metric.label}</dt>
            <dd
              className={cn(
                "font-mono text-[22px] leading-7 font-medium tracking-[-0.03em] sm:text-[28px] sm:leading-8 lg:text-[36px] lg:leading-10",
                before ? "text-danger" : "text-accent",
              )}
            >
              {before ? metric.before : metric.after}
            </dd>
          </div>
        ))}
      </dl>
      <ul className="mt-auto grid gap-2.5 border-t border-border pt-4">
        {items.map((item) => (
          <li key={item} className={cn("flex gap-2.5 text-sm leading-5 text-text-secondary", !before && "flex-row-reverse")}>
            <span
              aria-hidden="true"
              className={cn(
                "mt-px hidden size-5 shrink-0 items-center justify-center rounded-full sm:flex",
                before ? "bg-danger-tint text-danger" : "bg-accent-tint text-accent",
              )}
            >
              {before ? <X size={12} strokeWidth={2.5} /> : <Check size={12} strokeWidth={2.5} />}
            </span>
            <span className="min-w-0 [overflow-wrap:anywhere]">{item}</span>
          </li>
        ))}
      </ul>
      </div>
    </div>
  );
}

/**
 * Before/after comparison (BRAND.md 6.4). GPU-only: `--p` (0–100) drives three translateX transforms,
 * no width/clip-path animation. Controlled by a native range input (keyboard, touch, screen readers).
 */
export function BeforeAfterSlider({ comparison, copy, sampleData }: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const inputId = useId();

  const valueText = copy.valueText
    .replace("{after}", String(100 - position))
    .replace("{before}", String(position));

  return (
    <div>
      <div className="mb-3 flex items-center justify-between gap-3">
        <Badge tone="warning">{sampleData}</Badge>
      </div>
      <div
        className="group relative overflow-hidden rounded-[20px] border border-border select-none"
        style={{ "--p": position } as CSSProperties}
      >
        {/* PO: in normal flow, defines the height. Screen readers read both layers in full. */}
        <Layer tone="after" label={copy.afterLabel} comparison={comparison} />

        {/* PRZED: clipped window slides with --p, its content slides back so it stays in place. */}
        <div
          className="absolute inset-0 overflow-hidden will-change-transform"
          style={{ transform: "translateX(calc((var(--p) - 100) * 1%))" }}
        >
          <div className="h-full will-change-transform" style={{ transform: "translateX(calc((100 - var(--p)) * 1%))" }}>
            <Layer tone="before" label={copy.beforeLabel} comparison={comparison} />
          </div>
        </div>

        {/* Handle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 will-change-transform"
          style={{ transform: "translateX(calc(var(--p) * 1%))" }}
        >
          <div className="absolute inset-y-0 left-0 w-0.5 -translate-x-1/2 bg-white/80" />
          <div className="absolute top-1/2 left-0 flex size-10 -translate-1/2 items-center justify-center rounded-full bg-accent-gradient text-on-accent shadow-[0_0_24px_rgba(168,85,247,0.55)] outline-offset-2 group-has-[input:focus-visible]:outline-2 group-has-[input:focus-visible]:outline-white">
            <ChevronsLeftRight size={18} strokeWidth={2} />
          </div>
        </div>

        <label htmlFor={inputId} className="sr-only">
          {copy.inputLabel}
        </label>
        <input
          id={inputId}
          type="range"
          min={0}
          max={100}
          step={1}
          value={position}
          aria-valuetext={valueText}
          onChange={(event) => setPosition(Number(event.target.value))}
          className="absolute inset-0 z-10 h-full w-full cursor-ew-resize touch-pan-y appearance-none opacity-0"
        />
      </div>
    </div>
  );
}
