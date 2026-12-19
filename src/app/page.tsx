import type { Metadata } from "next";
import { getDictionary } from "@/content";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { Diagnosis } from "@/components/sections/Diagnosis";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { Pricing } from "@/components/sections/Pricing";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";

// Title, description and OpenGraph come from the root layout defaults.
export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  const dict = getDictionary("pl");

  return (
    <>
      <Hero hero={dict.hero} sampleData={dict.common.sampleData} />
      <Diagnosis diagnosis={dict.diagnosis} />
      <Services services={dict.services} />
      <CaseStudies cases={dict.cases} sampleData={dict.common.sampleData} />
      <Process process={dict.process} />
      <Pricing pricing={dict.pricing} sampleData={dict.common.sampleData} />
      <Faq faq={dict.faq} />
    </>
  );
}
