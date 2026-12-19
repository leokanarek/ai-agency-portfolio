import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { getDictionary } from "@/content";
import { pageMetadata } from "@/lib/seo";
import { Container, Eyebrow } from "@/components/ui/Section";

const { privacy } = getDictionary("pl");

export const metadata: Metadata = pageMetadata({
  title: privacy.metaTitle,
  description: privacy.metaDescription,
  path: "/polityka-prywatnosci",
});

export default function PrivacyPolicyPage() {
  return (
    <article className="py-16 lg:py-24">
      <Container className="max-w-[760px]">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2 text-sm text-text-muted transition-colors duration-150 hover:text-text-primary"
        >
          <ArrowLeft size={16} strokeWidth={1.75} aria-hidden="true" />
          {privacy.backLabel}
        </Link>
        <Eyebrow className="mt-8">{privacy.eyebrow}</Eyebrow>
        <h1 className="mt-3 text-[34px] leading-[38px] font-semibold tracking-[-0.02em] text-text-primary lg:text-5xl lg:leading-[56px]">
          {privacy.title}
        </h1>
        <p className="mt-4 text-sm text-text-muted">{privacy.updated}</p>
        <p className="mt-6 rounded-xl bg-[rgba(245,196,81,0.12)] p-4 text-sm leading-[22px] text-warning">
          {privacy.draftNote}
        </p>
        <div className="mt-10 space-y-10">
          {privacy.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-xl leading-7 font-semibold tracking-[-0.012em] text-text-primary">{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-3 text-base leading-[26px] text-text-secondary">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>
      </Container>
    </article>
  );
}
