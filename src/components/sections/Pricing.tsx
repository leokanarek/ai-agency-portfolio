import type { PricingSection } from "@/content/types";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { PricingConfigurator } from "./PricingConfigurator";

type PricingProps = { pricing: PricingSection; sampleData: string };

/** Pricing configurator section (#wycena). The heading is the focus target after the diagnosis CTA. */
export function Pricing({ pricing, sampleData }: PricingProps) {
  return (
    <Section id="wycena" labelledBy="wycena-title" className="border-t border-border">
      <div data-reveal="">
        <SectionHeader
          id="wycena-title"
          headingTabIndex={-1}
          badge={pricing.badge}
          title={pricing.title}
          lead={pricing.lead}
        />
      </div>
      <div className="mt-8 lg:mt-12">
        <PricingConfigurator pricing={pricing} sampleData={sampleData} privacyHref="/polityka-prywatnosci" />
      </div>
    </Section>
  );
}
