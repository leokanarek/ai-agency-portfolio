import type { Metadata } from "next";
import { getDictionary } from "@/content";
import { pageMetadata } from "@/lib/seo";
import { CaseShowcase } from "@/components/case-studies/CaseShowcase";
import { Container } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";

const { caseStudiesPage, cases, common } = getDictionary("pl");

export const metadata: Metadata = pageMetadata({
  title: caseStudiesPage.metaTitle,
  description: caseStudiesPage.metaDescription,
  path: "/nasze-wdrozenia",
});

/** /nasze-wdrozenia (DESIGN-SCHEMA.md 3): centered header + 2-column grid of tall case study cards. */
export default function CaseStudiesPageRoute() {
  return (
    <section aria-labelledby="case-studies-title" className="pt-10 pb-20 lg:pt-16 lg:pb-32">
      <Container>
        <div data-reveal="">
          <SectionHeader
            as="h1"
            id="case-studies-title"
            badge={caseStudiesPage.badge}
            title={caseStudiesPage.title}
            lead={caseStudiesPage.lead}
          />
          <p className="mt-3 text-center text-sm text-text-muted">{caseStudiesPage.draftNote}</p>
        </div>
        <div className="mt-12 lg:mt-16">
          <CaseShowcase page={caseStudiesPage} cases={cases} sampleData={common.sampleData} />
        </div>
      </Container>
    </section>
  );
}
