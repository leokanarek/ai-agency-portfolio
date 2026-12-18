import type { DiagnosisId, Pillar, ProjectModule, ProjectType } from "@/lib/diagnosis";

export const LOCALES = ["pl", "en"] as const;
export type Locale = (typeof LOCALES)[number];

export type NavLink = { href: string; label: string };

/** Polish plural forms as returned by Intl.PluralRules("pl"). */
export type PluralForms = { one: string; few: string; many: string };

export type HeadingPair = { strong: string; muted: string };

export type Dictionary = {
  meta: {
    siteName: string;
    title: string;
    description: string;
  };
  common: {
    skipToContent: string;
    sampleData: string;
    toFill: string;
  };
  nav: {
    homeLabel: string;
    primaryLabel: string;
    links: NavLink[];
    cta: string;
    menuOpen: string;
    menuClose: string;
    mobileMenuLabel: string;
    language: {
      label: string;
      current: string;
      options: { code: Locale; label: string; available: boolean; unavailableHint: string }[];
    };
  };
  hero: {
    eyebrow: string;
    title: HeadingPair;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    metricsLabel: string;
    metrics: { value: string; label: string }[];
    stackLabel: string;
    stack: string[];
    poster: {
      ariaLabel: string;
      url: string;
      webLabel: string;
      webCta: string;
      conversionLabel: string;
      mobileLabel: string;
      mobileRows: string[];
      aiLabel: string;
      aiRows: string[];
      hubLabel: string;
    };
  };
  diagnosis: {
    eyebrow: string;
    title: HeadingPair;
    lead: string;
    draftNote: string;
    groupLabel: string;
    solutionLabel: string;
    pillarBadges: Record<Pillar, string>;
    pillarNames: Record<Pillar, string>;
    items: Record<DiagnosisId, { pain: string; solution: string }>;
    result: {
      emptyTitle: string;
      emptyHint: string;
      countLabel: PluralForms;
      recommendationLabel: string;
      recommendations: Record<Pillar | "combined", { title: string; text: string }>;
      /** "{pillar}" is replaced with the dominant pillar name. */
      dominantHint: string;
      cta: string;
      ctaDisabledHint: string;
      privacyNote: string;
    };
  };
  services: {
    eyebrow: string;
    title: HeadingPair;
    lead: string;
    outcomesLabel: string;
    makesSenseLabel: string;
    stackLabel: string;
    pillars: {
      id: Pillar;
      title: string;
      description: string;
      outcomes: string[];
      makesSense: string;
      stack: string[];
    }[];
    aiTypes: {
      eyebrow: string;
      title: HeadingPair;
      whenLabel: string;
      whenNotLabel: string;
      items: { id: string; name: string; badge: string; description: string; when: string; whenNot: string }[];
    };
    dual: {
      eyebrow: string;
      title: HeadingPair;
      connector: string;
      columns: { id: "business" | "technology"; badge: string; title: string; points: string[] }[];
    };
  };
  placeholders: {
    badge: string;
    cases: { eyebrow: string; title: HeadingPair; text: string };
    process: { eyebrow: string; title: HeadingPair; text: string };
    pricing: {
      eyebrow: string;
      title: HeadingPair;
      text: string;
      handoffTitle: string;
      handoffEmpty: string;
      projectTypeLabel: string;
      modulesLabel: string;
      noModules: string;
    };
  };
  pricing: {
    projectTypes: Record<ProjectType, string>;
    modules: Record<ProjectModule, string>;
  };
  footer: {
    tagline: string;
    nameNote: string;
    contactTitle: string;
    email: string;
    emailHref: string;
    phone: string;
    domain: string;
    navTitle: string;
    legalTitle: string;
    privacyLabel: string;
    copyright: string;
  };
  privacy: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    draftNote: string;
    updated: string;
    backLabel: string;
    sections: { heading: string; paragraphs: string[] }[];
  };
};
