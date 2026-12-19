import { ArrowUpRight, Camera } from "lucide-react";
import type { AboutPage } from "@/content/types";
import { GlowCard } from "@/components/ui/GlowCard";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";

/** Education (DESIGN-SCHEMA.md 3.5): photo on the left, stats box and social links with arrows on the right. */
export function Education({ data }: { data: AboutPage["education"] }) {
  return (
    <Section id="edukacja" labelledBy="education-title">
      <SectionHeader id="education-title" badge={data.badge} title={data.title} lead={data.lead} />

      <div className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-2">
        {/* Photo placeholder, B&W like the team portraits */}
        <div
          role="img"
          aria-label={data.photoAlt}
          className="grid aspect-[4/3] place-items-center rounded-[20px] border border-border bg-[radial-gradient(70%_70%_at_50%_40%,#26262B,#111114)] lg:aspect-auto lg:min-h-full"
        >
          <span className="flex flex-col items-center gap-3 px-6 text-center text-text-muted">
            <Camera size={28} strokeWidth={1.5} aria-hidden="true" />
            <span className="font-mono text-xs">{data.photoNote}</span>
          </span>
        </div>

        <div className="flex flex-col gap-6">
          <GlowCard className="p-6 lg:p-8">
            <p className="sr-only">{data.statsLabel}</p>
            {/* Rows on narrow screens: long Polish labels do not fit three 90px columns. */}
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-3">
              {data.stats.map((stat) => (
                <div key={stat.label} className="flex min-w-0 items-baseline gap-3 sm:flex-col sm:items-start sm:gap-0">
                  <dt className="order-2 text-sm leading-5 text-text-secondary sm:mt-1 sm:text-[12px] sm:leading-4 lg:text-sm lg:leading-5">
                    {stat.label}
                  </dt>
                  <dd className="order-1 text-[26px] leading-8 font-semibold tracking-[-0.02em] text-accent-hover lg:text-[36px] lg:leading-[44px]">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </GlowCard>

          <div>
            <h3 className="font-mono text-xs tracking-[0.08em] text-text-muted uppercase">{data.socialLabel}</h3>
            <ul className="mt-3 flex flex-col divide-y divide-border rounded-[20px] border border-border bg-surface">
              {data.social.map((item) => {
                const content = (
                  <>
                    <span className="min-w-0">
                      <span className="block text-[15px] font-semibold text-text-primary">{item.label}</span>
                      <span className="block truncate font-mono text-xs text-text-muted">{item.handle}</span>
                    </span>
                    <ArrowUpRight
                      size={20}
                      strokeWidth={1.75}
                      aria-hidden="true"
                      className="shrink-0 text-accent transition-transform duration-150 ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </>
                );
                const rowClass = "group flex min-h-16 items-center justify-between gap-4 px-5 py-3";
                return (
                  <li key={item.id}>
                    {item.href ? (
                      <a href={item.href} target="_blank" rel="noopener noreferrer" className={`${rowClass} rounded-[20px] hover:bg-white/5`}>
                        {content}
                      </a>
                    ) : (
                      <div className={rowClass}>{content}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}
