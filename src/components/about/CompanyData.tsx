import type { AboutPage } from "@/content/types";
import { ButtonLink } from "@/components/ui/Button";
import { GlowCard } from "@/components/ui/GlowCard";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";

/** Company data and contact (DESIGN-SCHEMA.md 3.6): 3×2 grid, the 6th card with a stronger purple ring, CTA below. */
export function CompanyData({ data }: { data: AboutPage["company"] }) {
  const lastIndex = data.items.length - 1;
  return (
    <Section id="dane-firmy" labelledBy="company-title">
      <SectionHeader id="company-title" badge={data.badge} title={data.title} lead={data.lead} />

      <dl className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6">
        {data.items.map((item, index) => (
          <GlowCard key={item.id} emphasis={index === lastIndex ? "strong" : "default"} className="p-6">
            <dt className="font-mono text-xs tracking-[0.08em] text-text-muted uppercase">{item.label}</dt>
            <dd className="mt-2 text-base leading-6 font-semibold break-words text-text-primary">
              {item.href ? (
                <a href={item.href} className="underline decoration-accent/50 underline-offset-4 hover:text-accent-hover">
                  {item.value}
                </a>
              ) : (
                item.value
              )}
            </dd>
          </GlowCard>
        ))}
      </dl>

      <div className="mt-10 flex justify-center">
        <ButtonLink href={data.ctaHref} className="w-full sm:w-auto">
          {data.cta}
        </ButtonLink>
      </div>
    </Section>
  );
}
