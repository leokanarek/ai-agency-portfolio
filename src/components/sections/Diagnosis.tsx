import type { Dictionary } from "@/content/types";
import { Section, SectionHeading } from "@/components/ui/Section";
import { DiagnosisGrid } from "./DiagnosisGrid";

type DiagnosisProps = { diagnosis: Dictionary["diagnosis"] };

export function Diagnosis({ diagnosis }: DiagnosisProps) {
  return (
    <Section id="diagnoza" labelledBy="diagnoza-title" className="border-t border-border">
      <SectionHeading id="diagnoza-title" eyebrow={diagnosis.eyebrow} title={diagnosis.title} lead={diagnosis.lead} />
      <p className="mt-3 text-sm text-text-muted">{diagnosis.draftNote}</p>
      <div className="mt-8 lg:mt-12">
        <DiagnosisGrid diagnosis={diagnosis} targetSectionId="wycena" targetHeadingId="wycena-title" />
      </div>
    </Section>
  );
}
