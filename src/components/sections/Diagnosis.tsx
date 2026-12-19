import type { Dictionary } from "@/content/types";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { DiagnosisGrid } from "./DiagnosisGrid";

type DiagnosisProps = { diagnosis: Dictionary["diagnosis"] };

export function Diagnosis({ diagnosis }: DiagnosisProps) {
  return (
    <Section id="diagnoza" labelledBy="diagnoza-title" className="border-t border-border">
      <div data-reveal="">
        <SectionHeader id="diagnoza-title" badge={diagnosis.badge} title={diagnosis.title} lead={diagnosis.lead} />
        <p className="mt-3 text-center text-sm text-text-muted">{diagnosis.draftNote}</p>
      </div>
      <div className="mt-8 lg:mt-12">
        <DiagnosisGrid diagnosis={diagnosis} targetSectionId="wycena" targetHeadingId="wycena-title" />
      </div>
    </Section>
  );
}
