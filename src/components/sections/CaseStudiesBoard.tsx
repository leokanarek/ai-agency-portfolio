"use client";

import { ArrowDown, ArrowUpRight, X } from "lucide-react";
import { useRef, useState } from "react";
import type { CaseStudy, CasesSection } from "@/content/types";
import { PILLARS, type Pillar } from "@/lib/diagnosis";
import { cn } from "@/lib/cn";
import { TabletMockup } from "@/components/about/TabletMockup";
import { Badge } from "@/components/ui/Badge";
import { GlowCard } from "@/components/ui/GlowCard";
import { BeforeAfterSlider } from "./BeforeAfterSlider";

type Filter = "all" | Pillar;
const FILTERS: readonly Filter[] = ["all", ...PILLARS];

const labelClass = "font-mono text-[11px] font-medium tracking-[0.08em] text-text-muted uppercase";

type CaseStudiesBoardProps = { cases: CasesSection; sampleData: string };

export function CaseStudiesBoard({ cases, sampleData }: CaseStudiesBoardProps) {
  const [filter, setFilter] = useState<Filter>("all");
  const [active, setActive] = useState<CaseStudy | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const visible = filter === "all" ? cases.items : cases.items.filter((item) => item.category === filter);

  const open = (item: CaseStudy) => {
    setActive(item);
    dialogRef.current?.showModal();
  };

  const close = () => dialogRef.current?.close();

  return (
    <>
      <div
        role="group"
        aria-label={cases.filterLabel}
        className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0"
      >
        {FILTERS.map((value) => {
          const pressed = filter === value;
          return (
            <button
              key={value}
              type="button"
              aria-pressed={pressed}
              onClick={() => setFilter(value)}
              className={cn(
                "h-11 shrink-0 rounded-full px-4 text-sm font-medium transition-colors duration-150",
                pressed
                  ? "bg-accent-tint text-text-primary shadow-[inset_0_0_0_1px_var(--glow-border)]"
                  : "bg-white/5 text-text-muted shadow-[inset_0_0_0_1px_var(--border)] hover:text-text-primary",
              )}
            >
              {cases.filters[value]}
            </button>
          );
        })}
      </div>

      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:mt-8 lg:grid-cols-3 lg:gap-6">
        {visible.map((item) => (
          <GlowCard key={item.id} as="li" interactive className="flex flex-col">
            <div className="overflow-hidden rounded-t-[20px] border-b border-border bg-surface-2/60 px-5 pt-5">
              <TabletMockup pillar={item.category} label={item.mockupLabel} className="translate-y-2" />
            </div>
            <div className="flex flex-1 flex-col p-5 lg:p-6">
              <div className="flex flex-wrap items-center gap-2">
                <Badge mono tone="accent">
                  {cases.categoryBadges[item.category]}
                </Badge>
                <span className="min-w-0 text-xs leading-5 text-text-muted">{item.client}</span>
              </div>
              <h3 className="mt-3 text-lg leading-6 font-semibold tracking-[-0.01em] text-text-primary lg:text-xl lg:leading-7">
                {item.title}
              </h3>

              <ol className="mt-5 grid gap-2">
                <FlowStep label={cases.problemLabel} text={item.problem} />
                <FlowArrow />
                <FlowStep label={cases.architectureLabel} text={item.architecture} />
                <FlowArrow />
                <li className="rounded-xl border border-glow-border bg-accent-tint/60 p-3.5">
                  <p className={cn(labelClass, "text-accent")}>{cases.resultLabel}</p>
                  <p className="mt-1 font-mono text-[28px] leading-8 font-medium tracking-[-0.03em] text-accent">
                    {item.resultMetric.value}
                  </p>
                  <p className="text-sm leading-5 text-text-secondary">{item.resultMetric.label}</p>
                </li>
              </ol>

              <div className="mt-auto pt-5">
                <button
                  type="button"
                  onClick={() => open(item)}
                  aria-haspopup="dialog"
                  className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-text-primary after:absolute after:inset-0 after:rounded-[20px] after:content-[''] hover:text-accent-hover"
                >
                  {cases.openLabel}
                  <span className="sr-only">: {item.title}</span>
                  <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
                </button>
              </div>
            </div>
          </GlowCard>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-labelledby="case-dialog-title"
        onClose={() => setActive(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        className="m-auto max-h-[calc(100dvh-24px)] w-[calc(100%-24px)] max-w-[880px] overflow-y-auto overscroll-contain rounded-[20px] bg-transparent p-0 text-text-primary backdrop:bg-black/75"
      >
        {active ? (
          <CaseDetails item={active} cases={cases} sampleData={sampleData} onClose={close} />
        ) : null}
      </dialog>
    </>
  );
}

function FlowStep({ label, text }: { label: string; text: string }) {
  return (
    <li className="rounded-xl border border-border bg-surface-2 p-3.5">
      <p className={labelClass}>{label}</p>
      <p className="mt-1 text-sm leading-[22px] text-text-secondary">{text}</p>
    </li>
  );
}

function FlowArrow() {
  return (
    <li aria-hidden="true" className="flex justify-center text-text-subtle">
      <ArrowDown size={16} strokeWidth={2} />
    </li>
  );
}

type CaseDetailsProps = { item: CaseStudy; cases: CasesSection; sampleData: string; onClose: () => void };

export function CaseDetails({ item, cases, sampleData, onClose }: CaseDetailsProps) {
  const { modal } = cases;
  return (
    <div className="glow-card rounded-[20px] p-5 sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <Badge mono tone="accent">
              {cases.categoryBadges[item.category]}
            </Badge>
            <span className="text-xs leading-5 text-text-muted">{item.client}</span>
          </div>
          <h3
            id="case-dialog-title"
            className="mt-3 text-xl leading-7 font-semibold tracking-[-0.012em] text-balance lg:text-2xl lg:leading-8"
          >
            {item.title}
          </h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={modal.closeLabel}
          className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white/5 text-text-secondary shadow-[inset_0_0_0_1px_var(--border)] transition-colors hover:text-text-primary"
        >
          <X size={20} strokeWidth={2} aria-hidden="true" />
        </button>
      </div>

      <dl className="mt-6 grid gap-3 sm:grid-cols-3">
        {[
          { label: cases.problemLabel, text: item.problem },
          { label: cases.architectureLabel, text: item.architecture },
          { label: cases.resultLabel, text: item.result },
        ].map((block) => (
          <div key={block.label} className="rounded-xl border border-border bg-surface-2 p-4">
            <dt className={labelClass}>{block.label}</dt>
            <dd className="mt-1.5 text-sm leading-[22px] text-text-secondary">{block.text}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div>
          <h4 className={labelClass}>{modal.detailsLabel}</h4>
          <ul className="mt-3 grid gap-2.5">
            {item.details.map((detail) => (
              <li key={detail} className="flex gap-2.5 text-sm leading-[22px] text-text-secondary">
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                {detail}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className={labelClass}>{modal.stackLabel}</h4>
          <ul className="mt-3 flex flex-wrap gap-2">
            {item.stack.map((tech) => (
              <li key={tech}>
                <Badge mono>{tech}</Badge>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-8 border-t border-border pt-6">
        <h4 className="text-lg leading-6 font-semibold tracking-[-0.01em]">{modal.comparisonTitle}</h4>
        <p className="mt-1 mb-4 text-sm leading-5 text-text-muted">{modal.comparisonHint}</p>
        <BeforeAfterSlider key={item.id} comparison={item.comparison} copy={cases.slider} sampleData={sampleData} />
      </div>
    </div>
  );
}
