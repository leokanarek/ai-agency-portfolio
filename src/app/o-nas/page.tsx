import type { Metadata } from "next";
import { getDictionary } from "@/content";
import { pageMetadata } from "@/lib/seo";
import { AboutHero } from "@/components/about/AboutHero";
import { CompanyData } from "@/components/about/CompanyData";
import { Education } from "@/components/about/Education";
import { Experience } from "@/components/about/Experience";
import { Specializations } from "@/components/about/Specializations";
import { TeamSection } from "@/components/about/TeamSection";

const dict = getDictionary("pl");
const { aboutPage } = dict;

export const metadata: Metadata = pageMetadata({
  title: aboutPage.metaTitle,
  description: aboutPage.metaDescription,
  path: "/o-nas",
});

/** /o-nas (DESIGN-SCHEMA.md 3): hero, specializations, team, experience, education, company data. */
export default function AboutPageRoute() {
  return (
    <>
      <AboutHero hero={aboutPage.hero} />
      <Specializations data={aboutPage.specializations} />
      <TeamSection team={aboutPage.team} />
      <Experience
        data={aboutPage.experience}
        pillarBadges={dict.diagnosis.pillarBadges}
        sampleDataLabel={dict.common.sampleData}
      />
      <Education data={aboutPage.education} />
      <CompanyData data={aboutPage.company} />
    </>
  );
}
