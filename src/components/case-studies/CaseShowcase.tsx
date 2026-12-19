"use client";

import { ArrowRight, ArrowUpRight, Globe } from "lucide-react";
import { useRef, useState } from "react";
import type { CaseStudiesPage, CaseStudy, CasesSection } from "@/content/types";
import { TabletMockup } from "@/components/about/TabletMockup";
import { CaseDetails } from "@/components/sections/CaseStudiesBoard";
import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { GlowCard } from "@/components/ui/GlowCard";

type CaseShowcaseProps = { page: CaseStudiesPage; cases: CasesSection; sampleData: string };

/**
 * /nasze-wdrozenia grid (DESIGN-SCHEMA.md 3): tall 2-column cards with a purple gradient, tablet mockup and
 * white domain pill on top, description and "Zobacz Case Study" at the bottom. The button opens the shared
 * case details dialog (with the Before/After slider) fed from `cases.items`.
 */
export function CaseShowcase({ page, cases, sampleData }: CaseShowcaseProps) {
  const [active, setActive] = useState<CaseStudy | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const entries = page.items.flatMap((entry) => {
    const study = cases.items.find((item) => item.id === entry.caseId);
    return study ? [{ entry, study }] : [];
  });

  const open = (study: CaseStudy) => {
    setActive(study);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();

  return (
    <>
      <ul className="grid gap-5 md:grid-cols-2 lg:gap-6">
        {entries.map(({ entry, study }) => (
          <GlowCard as="li" key={study.id} className="flex flex-col overflow-hidden" data-reveal="">
            <div className="relative flex flex-col items-center overflow-hidden border-b border-glow-border bg-[linear-gradient(165deg,rgba(147,51,234,0.55)_0%,rgba(192,38,211,0.22)_55%,rgba(13,13,18,0)_100%)] px-5 pt-5 sm:px-8 sm:pt-7">
              <span className="inline-flex h-8 max-w-full items-center gap-2 rounded-full bg-white px-3.5 text-[13px] font-semibold text-[#0D0D12] shadow-[0_6px_24px_rgba(0,0,0,0.35)]">
                <Globe size={14} strokeWidth={2} aria-hidden="true" className="shrink-0" />
                <span className="sr-only">{page.domainLabel}: </span>
                <span className="truncate">{entry.domain}</span>
              </span>
              <TabletMockup pillar={study.category} label={study.mockupLabel} className="mt-6 max-w-[460px] translate-y-3" />
            </div>

            <div className="flex flex-1 flex-col p-6 lg:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <Badge mono tone="accent">
                  {cases.categoryBadges[study.category]}
                </Badge>
                <span className="min-w-0 text-xs leading-5 text-text-muted">{study.client}</span>
              </div>
              <h2 className="mt-3 text-xl leading-7 font-semibold tracking-[-0.012em] text-balance text-text-primary lg:text-2xl lg:leading-8">
                {study.title}
              </h2>
              <p className="mt-3 text-[15px] leading-[25px] text-text-secondary">{entry.summary}</p>
              <p className="mt-5 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <span className="font-mono text-[28px] leading-8 font-medium tracking-[-0.03em] whitespace-nowrap text-accent">
                  {study.resultMetric.value}
                </span>
                <span className="text-sm leading-5 text-text-muted">{study.resultMetric.label}</span>
              </p>
              <div className="mt-auto pt-6">
                <Button variant="secondary" onClick={() => open(study)} aria-haspopup="dialog" className="w-full sm:w-auto">
                  {page.cta}
                  <span className="sr-only">: {study.title}</span>
                  <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
                </Button>
              </div>
            </div>
          </GlowCard>
        ))}

        <GlowCard as="li" emphasis="strong" className="flex flex-col justify-end bg-glow-bottom p-6 lg:p-8" data-reveal="">
          <Badge mono tone="accent" className="self-start">
            {page.nextCard.badge}
          </Badge>
          <h2 className="mt-4 text-xl leading-7 font-semibold tracking-[-0.012em] text-text-primary lg:text-2xl lg:leading-8">
            {page.nextCard.title}
          </h2>
          <p className="mt-3 text-[15px] leading-[25px] text-text-secondary">{page.nextCard.text}</p>
          <div className="pt-6">
            <ButtonLink href={page.nextCard.href} className="w-full sm:w-auto">
              {page.nextCard.cta}
              <ArrowRight size={16} strokeWidth={2.25} aria-hidden="true" />
            </ButtonLink>
          </div>
        </GlowCard>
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
        {active ? <CaseDetails item={active} cases={cases} sampleData={sampleData} onClose={close} /> : null}
      </dialog>
    </>
  );
}
