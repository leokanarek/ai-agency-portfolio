import { Check } from "lucide-react";
import type { Dictionary } from "@/content/types";
import { Badge } from "@/components/ui/Badge";
import { SectionHeader } from "@/components/ui/SectionHeader";

type DualBlockProps = { dual: Dictionary["services"]["dual"] };

/** Business + Technology block (BRAND.md 6.3). */
export function DualBlock({ dual }: DualBlockProps) {
  const [business, technology] = dual.columns;

  const column = (col: typeof business) => (
    <div className="p-6 lg:p-10">
      <Badge mono tone={col.id === "technology" ? "accent" : "neutral"}>
        {col.badge}
      </Badge>
      <h4 className="mt-4 text-xl leading-7 font-semibold tracking-[-0.012em] text-text-primary lg:text-2xl lg:leading-8">
        {col.title}
      </h4>
      <ul className="mt-5 space-y-3">
        {col.points.map((point) => (
          <li key={point} className="flex gap-3 text-[15px] leading-[22px] text-text-secondary">
            <Check size={16} strokeWidth={2} aria-hidden="true" className="mt-[3px] shrink-0 text-text-muted" />
            {point}
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <div className="mt-16 lg:mt-24">
      <div data-reveal="">
        <SectionHeader as="h3" badge={dual.badge} title={dual.title} lead={dual.lead} />
      </div>
      <div
        data-reveal=""
        className="mt-8 grid overflow-hidden rounded-[20px] border border-border bg-surface lg:grid-cols-[1fr_auto_1fr]"
      >
        {column(business)}
        <div aria-hidden="true" className="flex items-center gap-3 px-6 lg:flex-col lg:px-0 lg:py-10">
          <span className="h-px flex-1 bg-border lg:h-auto lg:w-px" />
          <span className="font-mono text-[11px] font-medium tracking-[0.08em] text-accent uppercase lg:[writing-mode:vertical-rl]">
            {dual.connector}
          </span>
          <span className="h-px flex-1 bg-border lg:h-auto lg:w-px" />
        </div>
        {column(technology)}
      </div>
    </div>
  );
}
