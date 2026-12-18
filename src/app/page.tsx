import { getDictionary } from "@/content";
import { Diagnosis } from "@/components/sections/Diagnosis";
import { Hero } from "@/components/sections/Hero";
import { CasesPlaceholder, PricingPlaceholder, ProcessPlaceholder } from "@/components/sections/Placeholders";
import { Services } from "@/components/sections/Services";

export default function HomePage() {
  const dict = getDictionary("pl");

  return (
    <>
      <Hero hero={dict.hero} sampleData={dict.common.sampleData} />
      <Diagnosis diagnosis={dict.diagnosis} />
      <Services services={dict.services} />
      <CasesPlaceholder placeholders={dict.placeholders} />
      <ProcessPlaceholder placeholders={dict.placeholders} />
      <PricingPlaceholder placeholders={dict.placeholders} pricing={dict.pricing} />
    </>
  );
}
