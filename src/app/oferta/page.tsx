import type { Metadata } from "next";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { getDictionary } from "@/content";
import { pageMetadata } from "@/lib/seo";
import { OfferIllustration } from "@/components/illustrations/OfferIllustrations";
import { GlowCard } from "@/components/ui/GlowCard";
import { Container } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";

const { offerPage } = getDictionary("pl");

export const metadata: Metadata = pageMetadata({
  title: offerPage.metaTitle,
  description: offerPage.metaDescription,
  path: "/oferta",
});

/** /oferta (DESIGN-SCHEMA.md 3): centered section header + three tall cards with an SVG illustration on top. */
export default function OfferPage() {
  return (
    <section aria-labelledby="offer-title" className="pt-10 pb-20 lg:pt-16 lg:pb-32">
      <Container>
        <SectionHeader as="h1" id="offer-title" badge={offerPage.badge} title={offerPage.title} lead={offerPage.lead} />

        <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6">
          {offerPage.cards.map((card) => (
            <li key={card.id} id={card.id} className="flex">
              <GlowCard as="article" interactive aria-labelledby={`offer-${card.id}`} className="flex w-full flex-col p-6 lg:p-8">
                <div className="flex justify-center">
                  <OfferIllustration id={card.id} label={card.illustrationLabel} className="h-auto w-full max-w-[280px]" />
                </div>
                <h2
                  id={`offer-${card.id}`}
                  className="mt-6 text-xl leading-7 font-semibold tracking-[-0.012em] text-text-primary lg:text-[22px] lg:leading-8"
                >
                  {card.title}
                </h2>
                <p className="mt-3 flex-1 text-[15px] leading-[25px] text-text-secondary">{card.description}</p>
                <Link
                  href={card.href}
                  className="group mt-6 inline-flex min-h-11 items-center gap-1 self-start text-[15px] font-semibold text-text-primary transition-colors duration-150 hover:text-accent-hover"
                >
                  {offerPage.moreLabel}
                  <span className="sr-only">: {card.title}</span>
                  <ChevronRight
                    size={16}
                    strokeWidth={2.25}
                    aria-hidden="true"
                    className="transition-transform duration-150 ease-[var(--ease-out)] group-hover:translate-x-0.5"
                  />
                </Link>
              </GlowCard>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
