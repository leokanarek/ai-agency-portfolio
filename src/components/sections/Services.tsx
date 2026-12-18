import { Check, Globe, Smartphone, Workflow, type LucideIcon } from "lucide-react";
import type { Dictionary } from "@/content/types";
import type { Pillar } from "@/lib/diagnosis";
import { cn } from "@/lib/cn";
import { Badge } from "@/components/ui/Badge";
import { Section, SectionHeading } from "@/components/ui/Section";
import { DualBlock } from "./DualBlock";

const ICONS: Record<Pillar, LucideIcon> = { web: Globe, mobile: Smartphone, ai: Workflow };

const labelClass = "font-mono text-[11px] font-medium tracking-[0.08em] text-text-muted uppercase";

type ServicesProps = { services: Dictionary["services"] };

export function Services({ services }: ServicesProps) {
  const { aiTypes } = services;

  return (
    <Section id="uslugi" labelledBy="uslugi-title" className="border-t border-border">
      <SectionHeading id="uslugi-title" eyebrow={services.eyebrow} title={services.title} lead={services.lead} />

      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-6">
        {services.pillars.map((pillar) => {
          const Icon = ICONS[pillar.id];
          return (
            <li
              key={pillar.id}
              data-reveal=""
              className={cn(
                "flex flex-col rounded-2xl border border-border bg-surface p-6 lg:p-8",
                pillar.id === "ai" && "bg-highlight sm:col-span-2 lg:col-span-1",
              )}
            >
              <span
                aria-hidden="true"
                className="flex size-10 items-center justify-center rounded-xl border border-border bg-surface-3 text-text-primary"
              >
                <Icon size={20} strokeWidth={1.75} />
              </span>
              <h3 className="mt-5 text-xl leading-7 font-semibold tracking-[-0.012em] text-text-primary lg:text-2xl lg:leading-8">
                {pillar.title}
              </h3>
              <p className="mt-2 text-base leading-[26px] text-text-secondary">{pillar.description}</p>

              <p className={cn(labelClass, "mt-6")}>{services.outcomesLabel}</p>
              <ul className="mt-3 space-y-3">
                {pillar.outcomes.map((outcome) => (
                  <li key={outcome} className="flex gap-3 text-[15px] leading-[22px] text-text-secondary">
                    <span
                      aria-hidden="true"
                      className="mt-px flex size-5 shrink-0 items-center justify-center rounded-full bg-accent-tint text-accent"
                    >
                      <Check size={12} strokeWidth={2.5} />
                    </span>
                    {outcome}
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-sm leading-[22px] text-text-muted">
                <span className="font-medium text-text-secondary">{services.makesSenseLabel}</span> {pillar.makesSense}
              </p>

              <div className="mt-auto pt-6">
                <p className="sr-only">{services.stackLabel}</p>
                <ul className="flex flex-wrap gap-2">
                  {pillar.stack.map((tech) => (
                    <li key={tech}>
                      <Badge mono>{tech}</Badge>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="mt-16 lg:mt-24">
        <SectionHeading eyebrow={aiTypes.eyebrow} title={aiTypes.title} as="h3" />
        <ul className="mt-8 grid gap-4 lg:grid-cols-3 lg:gap-6">
          {aiTypes.items.map((item) => (
            <li key={item.id} data-reveal="" className="flex flex-col rounded-2xl border border-border bg-surface p-6">
              <div className="flex items-center justify-between gap-3">
                <h4 className="text-lg leading-6 font-semibold tracking-[-0.01em] text-text-primary">{item.name}</h4>
                <Badge mono tone={item.id === "agent" ? "accent" : "neutral"}>
                  {item.badge}
                </Badge>
              </div>
              <p className="mt-3 text-[15px] leading-6 text-text-secondary">{item.description}</p>
              <dl className="mt-5 space-y-4 border-t border-border pt-5">
                <div>
                  <dt className={labelClass}>{aiTypes.whenLabel}</dt>
                  <dd className="mt-1 text-sm leading-[22px] text-text-secondary">{item.when}</dd>
                </div>
                <div>
                  <dt className={labelClass}>{aiTypes.whenNotLabel}</dt>
                  <dd className="mt-1 text-sm leading-[22px] text-text-muted">{item.whenNot}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>
      </div>

      <DualBlock dual={services.dual} />
    </Section>
  );
}
