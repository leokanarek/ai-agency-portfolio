import { ArrowRight } from "lucide-react";
import type { Dictionary } from "@/content/types";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Container, Eyebrow } from "@/components/ui/Section";
import { HeroPoster } from "./HeroPoster";

type HeroProps = { hero: Dictionary["hero"]; sampleData: string };

/** Server-rendered hero (Poster-First): heading, lead and CTAs are in the initial HTML. */
export function Hero({ hero, sampleData }: HeroProps) {
  return (
    <section aria-labelledby="hero-title" className="pt-10 pb-12 lg:pt-20 lg:pb-16">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <Eyebrow>{hero.eyebrow}</Eyebrow>
            <h1
              id="hero-title"
              className="mt-4 text-[34px] leading-[38px] font-semibold tracking-[-0.02em] text-balance text-text-primary lg:text-[56px] lg:leading-[60px]"
            >
              {hero.title.strong} <span className="text-text-muted">{hero.title.muted}</span>
            </h1>
            <p className="mt-5 text-[17px] leading-7 text-text-secondary lg:text-[19px] lg:leading-[30px]">{hero.lead}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="#wycena" className="w-full sm:w-auto">
                {hero.primaryCta}
                <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="#realizacje" variant="secondary" className="w-full sm:w-auto">
                {hero.secondaryCta}
              </ButtonLink>
            </div>
          </div>

          <div className="lg:col-span-6">
            <HeroPoster poster={hero.poster} />
          </div>
        </div>

        <div className="mt-12 grid gap-8 border-t border-border pt-8 lg:mt-16 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="font-mono text-xs font-medium tracking-[0.08em] text-text-muted uppercase">{hero.metricsLabel}</h2>
              <Badge tone="warning">{sampleData}</Badge>
            </div>
            <dl className="mt-4 grid gap-4 sm:grid-cols-3">
              {hero.metrics.map((metric) => (
                <div key={metric.label} className="flex flex-col gap-1">
                  <dt className="order-2 text-sm leading-5 text-text-muted">{metric.label}</dt>
                  <dd className="order-1 font-mono text-[28px] leading-9 font-medium tracking-[-0.03em] text-accent">
                    {metric.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="lg:col-span-4">
            <h2 className="font-mono text-xs font-medium tracking-[0.08em] text-text-muted uppercase">{hero.stackLabel}</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {hero.stack.map((tech) => (
                <li key={tech}>
                  <Badge mono>{tech}</Badge>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
