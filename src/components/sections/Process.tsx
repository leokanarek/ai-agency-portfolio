import { Code2, LayoutTemplate, Rocket, Search, type LucideIcon } from "lucide-react";
import type { ProcessIcon, ProcessSection } from "@/content/types";
import { GlowCard } from "@/components/ui/GlowCard";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";

const ICONS: Record<ProcessIcon, LucideIcon> = { search: Search, layout: LayoutTemplate, code: Code2, rocket: Rocket };

const labelClass = "font-mono text-[11px] font-medium tracking-[0.08em] text-text-muted uppercase";

type ProcessProps = { process: ProcessSection };

/** Collaboration process (SPEC 2.E): "what happens after the brief" + 4 steps. */
export function Process({ process }: ProcessProps) {
  const { afterBrief } = process;

  return (
    <Section id="proces" labelledBy="proces-title" className="border-t border-border">
      <div data-reveal="">
        <SectionHeader id="proces-title" badge={process.badge} title={process.title} lead={process.lead} />
      </div>

      <section
        aria-labelledby="after-brief-title"
        className="mt-10 rounded-[20px] border border-border bg-surface bg-highlight p-5 lg:mt-14 lg:p-8"
        data-reveal=""
      >
        <div className="lg:flex lg:items-end lg:justify-between lg:gap-8">
          <h3 id="after-brief-title" className="text-xl leading-7 font-semibold tracking-[-0.012em] text-text-primary">
            {afterBrief.title}
          </h3>
          <p className="mt-1 text-sm leading-[22px] text-text-muted lg:mt-0">{afterBrief.lead}</p>
        </div>
        <ol className="mt-5 grid gap-3 sm:grid-cols-3 lg:gap-4">
          {afterBrief.items.map((item) => (
            <li key={item.id} className="rounded-xl border border-border bg-surface-2 p-4">
              <span aria-hidden="true" className="font-mono text-xs font-medium text-accent">
                {item.label}
              </span>
              <p className="mt-2 text-[15px] leading-[22px] font-semibold text-text-primary">{item.title}</p>
              <p className="mt-1.5 text-sm leading-[22px] text-text-secondary">{item.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <ol aria-label={process.stepsLabel} className="mt-6 grid gap-4 sm:grid-cols-2 lg:mt-8 lg:grid-cols-4 lg:gap-6">
        {process.steps.map((step, index) => {
          const Icon = ICONS[step.icon];
          return (
            <GlowCard as="li" key={step.id} className="flex flex-col p-6" data-reveal="">
              <div className="flex items-center justify-between">
                <span aria-hidden="true" className="glass-icon text-text-primary">
                  <Icon size={20} strokeWidth={1.75} />
                </span>
                <span aria-hidden="true" className="font-mono text-sm font-medium text-text-subtle">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-5 text-lg leading-6 font-semibold tracking-[-0.01em] text-text-primary">{step.title}</h3>
              <p className="mt-2 mb-5 text-[15px] leading-6 text-text-secondary">{step.text}</p>
              <dl className="mt-auto grid gap-3 border-t border-border pt-4 text-sm leading-5">
                <div className="flex flex-col gap-1">
                  <dt className={labelClass}>{process.durationLabel}</dt>
                  <dd className="font-mono text-text-primary">{step.duration}</dd>
                </div>
                <div className="flex flex-col gap-1">
                  <dt className={labelClass}>{process.deliverableLabel}</dt>
                  <dd className="text-text-secondary">{step.deliverable}</dd>
                </div>
              </dl>
            </GlowCard>
          );
        })}
      </ol>
    </Section>
  );
}
