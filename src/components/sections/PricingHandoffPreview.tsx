"use client";

import { useMemo, useSyncExternalStore } from "react";
import type { Dictionary } from "@/content/types";
import { DIAGNOSIS_EVENT, parseHandoff, readHandoffRaw } from "@/lib/diagnosis";

type PricingHandoffPreviewProps = {
  copy: Dictionary["placeholders"]["pricing"];
  pricing: Dictionary["pricing"];
};

function subscribe(onChange: () => void) {
  window.addEventListener(DIAGNOSIS_EVENT, onChange);
  return () => window.removeEventListener(DIAGNOSIS_EVENT, onChange);
}

const getServerSnapshot = () => null;

/** Shows what the diagnosis passed on. Temporary until the configurator (stage 3) consumes the same handoff. */
export function PricingHandoffPreview({ copy, pricing }: PricingHandoffPreviewProps) {
  const raw = useSyncExternalStore(subscribe, readHandoffRaw, getServerSnapshot);
  const handoff = useMemo(() => parseHandoff(raw), [raw]);

  return (
    <div className="mt-6 border-t border-border pt-6" aria-live="polite">
      <p className="font-mono text-[11px] font-medium tracking-[0.08em] text-text-muted uppercase">{copy.handoffTitle}</p>
      {handoff ? (
        <dl className="mt-3 grid gap-3 text-sm leading-[22px] sm:grid-cols-[auto_1fr] sm:gap-x-6">
          <dt className="text-text-muted">{copy.projectTypeLabel}</dt>
          <dd className="font-medium text-accent">{pricing.projectTypes[handoff.projectType]}</dd>
          <dt className="text-text-muted">{copy.modulesLabel}</dt>
          <dd className="text-text-secondary">
            {handoff.modules.length > 0 ? handoff.modules.map((module) => pricing.modules[module]).join(", ") : copy.noModules}
          </dd>
        </dl>
      ) : (
        <p className="mt-2 text-sm leading-[22px] text-text-muted">{copy.handoffEmpty}</p>
      )}
    </div>
  );
}
