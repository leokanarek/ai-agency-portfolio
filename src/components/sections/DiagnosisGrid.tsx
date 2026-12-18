"use client";

import { ArrowRight, Check } from "lucide-react";
import { useState } from "react";
import { pluralize } from "@/content";
import type { Dictionary } from "@/content/types";
import { buildHandoff, DIAGNOSIS_ITEMS, getRecommendation, saveHandoff, type DiagnosisId } from "@/lib/diagnosis";
import { cn } from "@/lib/cn";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

type DiagnosisGridProps = {
  diagnosis: Dictionary["diagnosis"];
  /** Id of the element that receives focus after scrolling to the configurator. */
  targetHeadingId: string;
  targetSectionId: string;
};

export function DiagnosisGrid({ diagnosis, targetHeadingId, targetSectionId }: DiagnosisGridProps) {
  const [selected, setSelected] = useState<DiagnosisId[]>([]);
  const recommendation = getRecommendation(selected);
  const { result } = diagnosis;

  const toggle = (id: DiagnosisId) => {
    setSelected((current) =>
      current.includes(id)
        ? current.filter((value) => value !== id)
        : DIAGNOSIS_ITEMS.map((item) => item.id).filter((value) => value === id || current.includes(value)),
    );
  };

  const goToPricing = () => {
    const handoff = buildHandoff(selected);
    if (!handoff) return;
    saveHandoff(handoff);

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(targetSectionId)?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    document.getElementById(targetHeadingId)?.focus({ preventScroll: true });
    window.history.replaceState(null, "", `#${targetSectionId}`);
  };

  const count = selected.length;
  const recommendationCopy = recommendation ? result.recommendations[recommendation.kind] : null;
  const dominantHint =
    recommendation?.kind === "combined" && recommendation.dominant
      ? result.dominantHint.replace("{pillar}", diagnosis.pillarNames[recommendation.dominant])
      : null;

  return (
    <>
      <div role="group" aria-label={diagnosis.groupLabel} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {DIAGNOSIS_ITEMS.map((item) => {
          const copy = diagnosis.items[item.id];
          const checked = selected.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              role="checkbox"
              aria-checked={checked}
              onClick={() => toggle(item.id)}
              className={cn(
                "group flex h-full flex-col rounded-2xl border p-5 text-left transition-[background-color,border-color,transform] duration-150 ease-[var(--ease-out)] lg:p-6",
                checked
                  ? "border-accent bg-surface-2 bg-selected"
                  : "border-border bg-surface [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:border-border-strong [@media(hover:hover)]:hover:bg-surface-2",
              )}
            >
              <span className="flex w-full items-center justify-between gap-3">
                <Badge mono>{diagnosis.pillarBadges[item.pillar]}</Badge>
                <span
                  aria-hidden="true"
                  className={cn(
                    "flex size-[22px] shrink-0 items-center justify-center rounded-md border transition-colors duration-150",
                    checked ? "border-accent bg-accent" : "border-border-strong bg-surface-2",
                  )}
                >
                  <Check
                    size={14}
                    strokeWidth={3}
                    className={cn(
                      "text-on-accent transition-[opacity,transform] duration-150 ease-[var(--ease-out)]",
                      checked ? "scale-100 opacity-100" : "scale-50 opacity-0",
                    )}
                  />
                </span>
              </span>
              <span className="mt-4 block text-[17px] leading-[25px] font-medium tracking-[-0.01em] text-text-primary">
                {copy.pain}
              </span>
              <span aria-hidden="true" className="my-4 block h-px w-full bg-border" />
              <span className="block font-mono text-[11px] font-medium tracking-[0.08em] text-accent uppercase">
                {diagnosis.solutionLabel}
              </span>
              <span className="mt-2 block text-sm leading-[22px] text-text-secondary">{copy.solution}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-6 rounded-[20px] border border-border bg-surface p-5 lg:mt-8 lg:p-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
          <div aria-live="polite" aria-atomic="true" className="flex gap-5 lg:col-span-8">
            <p className="flex shrink-0 flex-col">
              <span
                className={cn(
                  "font-mono text-[32px] leading-10 font-medium tracking-[-0.03em]",
                  count > 0 ? "text-accent" : "text-text-subtle",
                )}
              >
                {count}
              </span>
              <span className="sr-only">{pluralize(count, result.countLabel)}</span>
            </p>
            {recommendationCopy ? (
              <div className="min-w-0">
                <p className="text-sm text-text-muted" aria-hidden="true">
                  {pluralize(count, result.countLabel)}
                </p>
                <p className="mt-2 font-mono text-[11px] font-medium tracking-[0.08em] text-text-muted uppercase">
                  {result.recommendationLabel}
                </p>
                <p className="mt-1 text-lg leading-6 font-semibold tracking-[-0.01em] text-text-primary">
                  {recommendationCopy.title}
                </p>
                <p className="mt-2 text-sm leading-[22px] text-text-secondary">
                  {recommendationCopy.text} {dominantHint}
                </p>
              </div>
            ) : (
              <div className="min-w-0">
                <p className="text-base font-medium text-text-primary">{result.emptyTitle}</p>
                <p className="mt-1 text-sm leading-[22px] text-text-muted">{result.emptyHint}</p>
              </div>
            )}
          </div>
          <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
            <Button
              onClick={goToPricing}
              aria-disabled={count === 0 ? "true" : undefined}
              aria-describedby={count === 0 ? "diagnosis-cta-hint" : undefined}
              className="w-full lg:w-auto"
            >
              {result.cta}
              <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
            </Button>
            {count === 0 ? (
              <p id="diagnosis-cta-hint" className="sr-only">
                {result.ctaDisabledHint}
              </p>
            ) : null}
            <p className="text-sm leading-5 text-text-muted lg:text-right">{result.privacyNote}</p>
          </div>
        </div>
      </div>
    </>
  );
}
