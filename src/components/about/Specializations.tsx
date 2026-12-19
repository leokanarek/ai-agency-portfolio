import { Bot, LayoutTemplate, Plug, ShieldCheck, Smartphone, Workflow, type LucideIcon } from "lucide-react";
import type { AboutPage, SpecializationIcon } from "@/content/types";
import { GlowCard } from "@/components/ui/GlowCard";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";

const icons: Record<SpecializationIcon, LucideIcon> = {
  layout: LayoutTemplate,
  smartphone: Smartphone,
  workflow: Workflow,
  bot: Bot,
  plug: Plug,
  shield: ShieldCheck,
};

/** Bento 3×2 with a purple glow at the bottom of each card (DESIGN-SCHEMA.md 3.2). */
export function Specializations({ data }: { data: AboutPage["specializations"] }) {
  return (
    <Section id="specjalizacje" labelledBy="specializations-title">
      <SectionHeader id="specializations-title" badge={data.badge} title={data.title} lead={data.lead} />
      <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6">
        {data.items.map((item) => {
          const Icon = icons[item.icon];
          return (
            <li key={item.id} className="flex">
              <GlowCard as="article" className="flex w-full flex-col p-6 pb-10 lg:p-8 lg:pb-12">
                <span className="grid size-11 place-items-center rounded-xl bg-accent-tint text-accent shadow-[inset_0_0_0_1px_var(--glow-border)]">
                  <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg leading-6 font-semibold tracking-[-0.012em] text-text-primary lg:text-xl lg:leading-7">
                  {item.title}
                </h3>
                <p className="mt-2 text-[15px] leading-6 text-text-secondary">{item.description}</p>
              </GlowCard>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
