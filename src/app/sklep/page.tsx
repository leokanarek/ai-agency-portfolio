import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";
import { getDictionary } from "@/content";
import { pageMetadata } from "@/lib/seo";
import { PackageMockup } from "@/components/shop/PackageMockup";
import { ButtonLink } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { GlowCard } from "@/components/ui/GlowCard";
import { Container } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";

const { shopPage } = getDictionary("pl");

export const metadata: Metadata = pageMetadata({
  title: shopPage.metaTitle,
  description: shopPage.metaDescription,
  path: "/sklep",
});

const labelClass = "font-mono text-[11px] font-medium tracking-[0.08em] text-text-muted uppercase";

/** /sklep (DESIGN-SCHEMA.md 3): stacked wide 2-column cards, package mockup left, copy + CTA right. */
export default function ShopPage() {
  return (
    <section aria-labelledby="shop-title" className="pt-10 pb-20 lg:pt-16 lg:pb-32">
      <Container>
        <div data-reveal="">
          <SectionHeader as="h1" id="shop-title" badge={shopPage.badge} title={shopPage.title} lead={shopPage.lead} />
          <p className="mt-3 text-center text-sm text-text-muted">{shopPage.draftNote}</p>
        </div>

        <ul className="mt-12 grid gap-6 lg:mt-16 lg:gap-8">
          {shopPage.products.map((product) => (
            <li key={product.id} id={product.id} className="scroll-mt-28">
              <GlowCard
                as="article"
                aria-labelledby={`${product.id}-title`}
                className="grid overflow-hidden lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]"
              >
                <div className="flex items-center justify-center border-b border-border bg-surface-2/60 bg-glow-bottom p-6 sm:p-10 lg:border-r lg:border-b-0">
                  <PackageMockup variant={product.mockup} label={product.mockupLabel} className="max-w-[420px]" />
                </div>

                <div className="flex min-w-0 flex-col p-6 sm:p-8 lg:p-10">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge mono tone="accent">
                      {product.badge}
                    </Badge>
                    {product.soon ? <Badge>{shopPage.soonBadge}</Badge> : null}
                  </div>
                  <h2
                    id={`${product.id}-title`}
                    className="mt-4 text-[22px] leading-[30px] font-semibold tracking-[-0.012em] text-balance text-text-primary lg:text-[28px] lg:leading-9"
                  >
                    {product.title}
                  </h2>
                  <p className="mt-3 text-[15px] leading-[25px] text-text-secondary lg:text-base lg:leading-[26px]">
                    {product.description}
                  </p>

                  <p className={`${labelClass} mt-6`}>{shopPage.includesLabel}</p>
                  <ul className="mt-3 grid gap-2.5">
                    {product.points.map((point) => (
                      <li key={point} className="flex gap-3 text-[15px] leading-[22px] text-text-secondary">
                        <span
                          aria-hidden="true"
                          className="mt-px flex size-5 shrink-0 items-center justify-center rounded-full bg-accent-tint text-accent"
                        >
                          <Check size={12} strokeWidth={2.5} />
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>

                  <dl className="mt-6 grid gap-3 border-t border-border pt-5 sm:grid-cols-3">
                    {product.meta.map((entry) => (
                      <div key={entry.label} className="min-w-0">
                        <dt className={labelClass}>{entry.label}</dt>
                        <dd className="mt-1 text-sm leading-5 font-medium text-text-primary">{entry.value}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-auto pt-7">
                    <ButtonLink href={product.href} className="w-full sm:w-auto">
                      {shopPage.cta}
                      <span className="sr-only">: {product.title}</span>
                      <ArrowRight size={16} strokeWidth={2.25} aria-hidden="true" />
                    </ButtonLink>
                  </div>
                </div>
              </GlowCard>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
