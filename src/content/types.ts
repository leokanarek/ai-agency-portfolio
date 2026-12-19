import type { DiagnosisId, Pillar, ProjectModule, ProjectType } from "@/lib/diagnosis";

export const LOCALES = ["pl", "en"] as const;
export type Locale = (typeof LOCALES)[number];

/** `planned`: route from DESIGN-SCHEMA.md that is not built yet (no prefetch, avoids 404 requests). */
export type NavLink = { href: string; label: string; planned?: boolean };

/** Polish plural forms as returned by Intl.PluralRules("pl"). */
export type PluralForms = { one: string; few: string; many: string };

export type HeadingPair = { strong: string; muted: string };

/** Icon keys for the "Oferta" mega-menu; mapped to Lucide icons in the component. */
export type OfferIcon = "globe" | "dashboard" | "smartphone" | "workflow" | "bot" | "graduation";

export type OfferMenuItem = {
  href: string;
  title: string;
  description: string;
  icon: OfferIcon;
  /** Shows the "Dostępne wkrótce" badge. */
  soon?: boolean;
  planned?: boolean;
};

export type OfferPillarId = "web" | "mobile" | "ai";

/** Icon keys for the /o-nas specialization bento; mapped to Lucide icons in the component. */
export type SpecializationIcon = "layout" | "smartphone" | "workflow" | "bot" | "plug" | "shield";

export type AboutStat = { value: string; label: string };

export type TeamMember = {
  id: string;
  name: string;
  role: string;
  bio: string;
  /** Path to a real portrait (rendered in B&W). Until provided, a neutral placeholder is shown. */
  photo?: string;
  photoAlt: string;
};

export type ExperienceCase = {
  id: string;
  pillar: OfferPillarId;
  client: string;
  title: string;
  points: string[];
  mockupLabel: string;
};

export type AboutPage = {
  metaTitle: string;
  metaDescription: string;
  hero: {
    badge: string;
    title: string;
    lead: string;
    cta: string;
    ctaHref: string;
    statsLabel: string;
    stats: AboutStat[];
    backgroundNote: string;
    press: {
      label: string;
      outlet: string;
      headline: string;
      excerpt: string;
      date: string;
      annotation: string;
    };
  };
  specializations: {
    badge: string;
    title: string;
    lead: string;
    items: { id: string; icon: SpecializationIcon; title: string; description: string }[];
  };
  team: {
    badge: string;
    title: string;
    lead: string;
    listLabel: string;
    draftNote: string;
    members: TeamMember[];
  };
  experience: {
    badge: string;
    title: string;
    lead: string;
    logosLabel: string;
    logoPlaceholder: string;
    logoCount: number;
    counterSeparator: string;
    cases: ExperienceCase[];
  };
  education: {
    badge: string;
    title: string;
    lead: string;
    photoNote: string;
    photoAlt: string;
    statsLabel: string;
    stats: AboutStat[];
    socialLabel: string;
    social: { id: string; label: string; handle: string; href?: string }[];
  };
  company: {
    badge: string;
    title: string;
    lead: string;
    items: { id: string; label: string; value: string; href?: string }[];
    cta: string;
    ctaHref: string;
  };
};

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
    offer: {
      label: string;
      menuTitle: string;
      soonBadge: string;
      items: OfferMenuItem[];
      allLabel: string;
      allHref: string;
    };
    links: NavLink[];
    cta: string;
    ctaHref: string;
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
  cookies: {
    triggerLabel: string;
    title: string;
    text: string;
    draftNote: string;
    privacyLabel: string;
    closeLabel: string;
  };
  offerPage: {
    metaTitle: string;
    metaDescription: string;
    badge: string;
    title: string;
    lead: string;
    moreLabel: string;
    cards: { id: OfferPillarId; title: string; description: string; href: string; illustrationLabel: string }[];
  };
  aboutPage: AboutPage;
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
