import { cn } from "@/lib/cn";
import { PillBadge } from "./PillBadge";

type SectionHeaderProps = {
  badge: string;
  title: string;
  lead?: string;
  as?: "h1" | "h2" | "h3";
  id?: string;
  className?: string;
  /** -1 makes the heading a programmatic focus target (e.g. after scrolling to the section). */
  headingTabIndex?: number;
};

/** Centered section header (DESIGN-SCHEMA.md 2.3): PillBadge → large white heading → short grey description. */
export function SectionHeader({ badge, title, lead, as: Tag = "h2", id, className, headingTabIndex }: SectionHeaderProps) {
  return (
    <div className={cn("mx-auto flex max-w-[760px] flex-col items-center text-center", className)}>
      <PillBadge>{badge}</PillBadge>
      <Tag
        id={id}
        tabIndex={headingTabIndex}
        className={cn(
          "mt-5 font-semibold focus:outline-none text-balance text-text-primary",
          Tag === "h1"
            ? "text-[34px] leading-[40px] tracking-[-0.02em] lg:text-[52px] lg:leading-[60px]"
            : Tag === "h2"
              ? "text-[28px] leading-[34px] tracking-[-0.015em] lg:text-[40px] lg:leading-[48px]"
              : "text-[22px] leading-[30px] tracking-[-0.012em] lg:text-[30px] lg:leading-[38px]",
        )}
      >
        {title}
      </Tag>
      {lead ? (
        <p className="mt-4 max-w-[680px] text-base leading-[26px] text-pretty text-text-secondary lg:text-[17px] lg:leading-7">
          {lead}
        </p>
      ) : null}
    </div>
  );
}
