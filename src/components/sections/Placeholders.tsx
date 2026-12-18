import type { ReactNode } from "react";
import type { Dictionary, HeadingPair } from "@/content/types";
import { Badge } from "@/components/ui/Badge";
import { Section, SectionHeading } from "@/components/ui/Section";
import { PricingHandoffPreview } from "./PricingHandoffPreview";

type PlaceholderProps = {
  id: string;
  badge: string;
  copy: { eyebrow: string; title: HeadingPair; text: string };
  children?: ReactNode;
};

/** Temporary section so nav anchors work. Replaced by the real modules in the next stages. */
function PlaceholderSection({ id, badge, copy, children }: PlaceholderProps) {
  return (
    <Section id={id} labelledBy={`${id}-title`} className="border-t border-border">
      <SectionHeading id={`${id}-title`} eyebrow={copy.eyebrow} title={copy.title} headingTabIndex={-1} />
      <div className="mt-8 rounded-[20px] border border-dashed border-border-strong p-6 lg:p-8" data-reveal="">
        <Badge tone="warning">{badge}</Badge>
        <p className="mt-3 text-base leading-[26px] text-text-muted">{copy.text}</p>
        {children}
      </div>
    </Section>
  );
}

type PlaceholdersProps = { placeholders: Dictionary["placeholders"]; pricing: Dictionary["pricing"] };

export function CasesPlaceholder({ placeholders }: Pick<PlaceholdersProps, "placeholders">) {
  return <PlaceholderSection id="realizacje" badge={placeholders.badge} copy={placeholders.cases} />;
}

export function ProcessPlaceholder({ placeholders }: Pick<PlaceholdersProps, "placeholders">) {
  return <PlaceholderSection id="proces" badge={placeholders.badge} copy={placeholders.process} />;
}

export function PricingPlaceholder({ placeholders, pricing }: PlaceholdersProps) {
  return (
    <PlaceholderSection id="wycena" badge={placeholders.badge} copy={placeholders.pricing}>
      <PricingHandoffPreview copy={placeholders.pricing} pricing={pricing} />
    </PlaceholderSection>
  );
}
