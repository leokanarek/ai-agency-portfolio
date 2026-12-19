import type { CasesSection } from "@/content/types";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CaseStudiesBoard } from "./CaseStudiesBoard";

type CaseStudiesProps = { cases: CasesSection; sampleData: string };

/** Case studies (SPEC 2.C): category filter, Problem → Architecture → ROI cards, modal with Before/After. */
export function CaseStudies({ cases, sampleData }: CaseStudiesProps) {
  return (
    <Section id="realizacje" labelledBy="realizacje-title" className="border-t border-border">
      <div data-reveal="">
        <SectionHeader id="realizacje-title" badge={cases.badge} title={cases.title} lead={cases.lead} />
        <p className="mt-3 text-center text-sm text-text-muted">{cases.draftNote}</p>
      </div>
      <div className="mt-8 lg:mt-12">
        <CaseStudiesBoard cases={cases} sampleData={sampleData} />
      </div>
    </Section>
  );
}
