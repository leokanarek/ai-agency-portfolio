import type { AboutPage } from "@/content/types";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";
import { PillBadge } from "@/components/ui/PillBadge";

/**
 * /o-nas hero (DESIGN-SCHEMA.md 3.1): darkened background photo, content on the right,
 * purple box with 3 stats and a tilted press clipping with a paper clip on the left.
 */
export function AboutHero({ hero }: { hero: AboutPage["hero"] }) {
  return (
    <section aria-labelledby="about-title" className="relative isolate overflow-hidden pt-10 pb-16 lg:pt-16 lg:pb-28">
      {/* Background photo placeholder: static gradients, darkened. Replace with next/image + overlay once a photo exists. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_80%_at_70%_20%,rgba(255,255,255,0.07),transparent_70%),radial-gradient(50%_60%_at_10%_90%,rgba(168,85,247,0.14),transparent_70%),linear-gradient(180deg,#0E0E14_0%,#050508_100%)]"
      />
      <p className="absolute right-4 bottom-3 font-mono text-[11px] text-text-subtle">{hero.backgroundNote}</p>

      <Container className="grid items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        {/* Content (right on desktop, first on mobile) */}
        <div className="lg:order-2">
          <PillBadge>{hero.badge}</PillBadge>
          <h1
            id="about-title"
            className="mt-5 text-[34px] leading-[40px] font-semibold tracking-[-0.02em] text-balance text-text-primary lg:text-[52px] lg:leading-[60px]"
          >
            {hero.title}
          </h1>
          <p className="mt-4 max-w-[600px] text-base leading-[26px] text-pretty text-text-secondary lg:text-[17px] lg:leading-7">
            {hero.lead}
          </p>

          <div className="mt-8 rounded-[20px] bg-accent-gradient p-4 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.16)] sm:p-5 lg:p-6">
            <p className="sr-only">{hero.statsLabel}</p>
            <dl className="grid grid-cols-3 gap-2 sm:gap-3 lg:gap-6">
              {hero.stats.map((stat) => (
                <div key={stat.label} className="flex min-w-0 flex-col">
                  <dt className="order-2 mt-1 text-[12px] leading-4 text-white/80 lg:text-sm lg:leading-5">{stat.label}</dt>
                  <dd className="order-1 text-[26px] leading-8 font-semibold tracking-[-0.02em] text-white lg:text-[40px] lg:leading-[48px]">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <ButtonLink href={hero.ctaHref} className="mt-8 w-full sm:w-auto">
            {hero.cta}
          </ButtonLink>
        </div>

        {/* Press clipping (left on desktop) */}
        <figure className="mx-auto w-full max-w-[340px] pt-6 lg:order-1 lg:max-w-[380px]">
          <div className="relative -rotate-3 rounded-[4px] bg-[#ECE8DF] p-5 text-[#1B1B1F] shadow-[0_24px_48px_-20px_rgba(0,0,0,0.8)]">
            <PaperClip />
            <p className="font-mono text-[10px] tracking-[0.08em] text-[#5A5A60] uppercase">
              {hero.press.label} · {hero.press.date}
            </p>
            <p className="mt-2 border-b border-[#1B1B1F]/15 pb-2 text-xs font-semibold tracking-[0.04em] uppercase">
              {hero.press.outlet}
            </p>
            <p className="mt-3 text-lg leading-6 font-semibold tracking-[-0.01em]">{hero.press.headline}</p>
            <blockquote className="mt-3 text-[13px] leading-5 text-[#3A3A40]">{hero.press.excerpt}</blockquote>
          </div>
          <figcaption className="mt-5 rotate-[-2deg] text-center font-hand text-[26px] leading-7 text-accent-hover">
            {hero.press.annotation}
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}

function PaperClip() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 64"
      width="24"
      height="64"
      className="absolute -top-7 left-8 rotate-[8deg]"
      fill="none"
      stroke="#B4B4BC"
      strokeWidth="2.5"
      strokeLinecap="round"
    >
      <path d="M17 22v28a7 7 0 0 1-14 0V12a5 5 0 0 1 10 0v34a2.5 2.5 0 0 1-5 0V20" />
    </svg>
  );
}
