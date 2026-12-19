import { Check } from "lucide-react";
import type { AboutPage } from "@/content/types";
import { Badge } from "@/components/ui/Badge";
import { GlowCard } from "@/components/ui/GlowCard";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TabletMockup } from "./TabletMockup";

type ExperienceProps = {
  data: AboutPage["experience"];
  pillarBadges: Record<string, string>;
  sampleDataLabel: string;
};

const pad = (n: number) => String(n).padStart(2, "0");

/** Experience (DESIGN-SCHEMA.md 3.4): client logo strip + wide horizontal cards with a 01 / 0N counter, tablet mockup and 4 bullets. */
export function Experience({ data, pillarBadges, sampleDataLabel }: ExperienceProps) {
  const total = data.cases.length;
  return (
    <Section id="doswiadczenie" labelledBy="experience-title">
      <SectionHeader id="experience-title" badge={data.badge} title={data.title} lead={data.lead} />

      <div className="mt-10">
        <p className="text-center font-mono text-xs tracking-[0.08em] text-text-muted uppercase">{data.logosLabel}</p>
        <ul className="mt-4 flex flex-wrap justify-center gap-3">
          {Array.from({ length: data.logoCount }, (_, i) => (
            <li
              key={i}
              className="grid h-12 w-28 place-items-center rounded-xl border border-dashed border-border-strong font-mono text-xs text-text-muted"
            >
              {data.logoPlaceholder}
            </li>
          ))}
        </ul>
      </div>

      <ol className="mt-12 flex flex-col gap-6 lg:mt-16">
        {data.cases.map((item, index) => (
          <li key={item.id}>
            <GlowCard
              as="article"
              aria-labelledby={`case-${item.id}`}
              className="grid items-center gap-8 p-5 lg:grid-cols-2 lg:gap-12 lg:p-10"
            >
              <TabletMockup pillar={item.pillar} label={item.mockupLabel} />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="mr-2 font-mono text-sm text-text-muted">
                    <span className="text-accent-hover">{pad(index + 1)}</span> {data.counterSeparator} {pad(total)}
                  </span>
                  <Badge tone="accent" mono>
                    {pillarBadges[item.pillar]}
                  </Badge>
                  <Badge tone="warning">{sampleDataLabel}</Badge>
                </div>
                <p className="mt-4 font-mono text-xs text-text-muted">{item.client}</p>
                <h3
                  id={`case-${item.id}`}
                  className="mt-2 text-xl leading-7 font-semibold tracking-[-0.012em] text-text-primary lg:text-2xl lg:leading-8"
                >
                  {item.title}
                </h3>
                <ul className="mt-5 flex flex-col gap-3">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-3 text-[15px] leading-6 text-text-secondary">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent-tint text-accent">
                        <Check size={12} strokeWidth={2.5} aria-hidden="true" />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </GlowCard>
          </li>
        ))}
      </ol>
    </Section>
  );
}
