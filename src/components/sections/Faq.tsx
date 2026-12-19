import { Plus } from "lucide-react";
import type { Dictionary } from "@/content/types";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";

type FaqProps = { faq: Dictionary["faq"] };

/** FAQ (SPEC 2.E): native <details>, works with keyboard and without JS. */
export function Faq({ faq }: FaqProps) {
  return (
    <Section id="faq" labelledBy="faq-title" className="border-t border-border">
      <div data-reveal="">
        <SectionHeader id="faq-title" badge={faq.badge} title={faq.title} lead={faq.lead} />
      </div>
      <div className="mx-auto mt-8 grid max-w-[820px] gap-3 lg:mt-12">
        {faq.items.map((item) => (
          <details
            key={item.id}
            className="group rounded-2xl border border-border bg-surface transition-colors duration-150 open:border-glow-border open:bg-surface-2"
            data-reveal=""
          >
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left text-base leading-6 font-semibold text-text-primary lg:px-6 [&::-webkit-details-marker]:hidden">
              {item.question}
              <span
                aria-hidden="true"
                className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white/5 text-text-muted transition-transform duration-200 ease-[var(--ease-out)] group-open:rotate-45 group-open:text-accent"
              >
                <Plus size={16} strokeWidth={2} />
              </span>
            </summary>
            <p className="px-5 pb-5 text-[15px] leading-6 text-text-secondary lg:px-6">{item.answer}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
