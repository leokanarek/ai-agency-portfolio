import type { ReactNode } from "react";
import type { HeadingPair } from "@/content/types";
import { cn } from "@/lib/cn";

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-[1200px] px-6 lg:px-10", className)}>{children}</div>;
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "flex items-center gap-2 font-mono text-xs font-medium tracking-[0.08em] text-text-muted uppercase",
        className,
      )}
    >
      <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-accent" />
      {children}
    </p>
  );
}

type SectionHeadingProps = {
  id?: string;
  eyebrow: string;
  title: HeadingPair;
  lead?: string;
  as?: "h2" | "h3";
  className?: string;
  headingTabIndex?: number;
};

/** Two-part heading (BRAND.md 3): thesis in primary, expansion in muted, inside one element. */
export function SectionHeading({ id, eyebrow, title, lead, as: Tag = "h2", className, headingTabIndex }: SectionHeadingProps) {
  return (
    <div className={cn("max-w-[720px]", className)} data-reveal="">
      <Eyebrow>{eyebrow}</Eyebrow>
      <Tag
        id={id}
        tabIndex={headingTabIndex}
        className={cn(
          "mt-3 font-semibold text-balance text-text-primary focus:outline-none",
          Tag === "h2"
            ? "text-[26px] leading-8 tracking-[-0.015em] lg:text-4xl lg:leading-[44px]"
            : "text-xl leading-7 tracking-[-0.012em] lg:text-2xl lg:leading-8",
        )}
      >
        {title.strong} <span className="text-text-muted">{title.muted}</span>
      </Tag>
      {lead ? (
        <p className="mt-4 text-[17px] leading-7 text-text-secondary lg:text-[19px] lg:leading-[30px]">{lead}</p>
      ) : null}
    </div>
  );
}

type SectionProps = { id?: string; labelledBy?: string; className?: string; children: ReactNode };

export function Section({ id, labelledBy, className, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("py-16 lg:py-32", className)}>
      <Container>{children}</Container>
    </section>
  );
}
