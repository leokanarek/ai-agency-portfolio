import type { DiagnosisId, Pillar, ProjectModule, ProjectType } from "@/lib/diagnosis";
import type { Timeline } from "@/lib/pricing";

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

/** Visual variant of the static package mockup on /sklep. */
export type ShopMockup = "workshop" | "course" | "kit";

export type ShopProduct = {
  id: string;
  mockup: ShopMockup;
  badge: string;
  title: string;
  description: string;
  points: string[];
  meta: { label: string; value: string }[];
  mockupLabel: string;
  href: string;
  soon?: boolean;
};

export type ShopPage = {
  metaTitle: string;
  metaDescription: string;
  badge: string;
  title: string;
  lead: string;
  draftNote: string;
  soonBadge: string;
  includesLabel: string;
  cta: string;
  products: ShopProduct[];
};

export type CaseStudiesPage = {
  metaTitle: string;
  metaDescription: string;
  badge: string;
  title: string;
  lead: string;
  draftNote: string;
  domainLabel: string;
  cta: string;
  /** `caseId` points at an entry in `cases.items` (single source for details and Before/After). */
  items: { caseId: string; domain: string; summary: string }[];
  nextCard: { badge: string; title: string; text: string; cta: string; href: string };
};

export type CaseMetric = { label: string; before: string; after: string };

export type CaseStudy = {
  id: string;
  category: Pillar;
  client: string;
  title: string;
  problem: string;
  architecture: string;
  result: string;
  resultMetric: { value: string; label: string };
  stack: string[];
  details: string[];
  mockupLabel: string;
  comparison: { metrics: CaseMetric[]; before: string[]; after: string[] };
};

export type CasesSection = {
  badge: string;
  title: string;
  lead: string;
  draftNote: string;
  filterLabel: string;
  filters: Record<"all" | Pillar, string>;
  categoryBadges: Record<Pillar, string>;
  problemLabel: string;
  architectureLabel: string;
  resultLabel: string;
  openLabel: string;
  modal: {
    closeLabel: string;
    detailsLabel: string;
    stackLabel: string;
    comparisonTitle: string;
    comparisonHint: string;
  };
  slider: {
    beforeLabel: string;
    afterLabel: string;
    inputLabel: string;
    /** "{after}" and "{before}" are replaced with percentages. */
    valueText: string;
  };
  items: CaseStudy[];
};

/** Icon keys for process steps; mapped to Lucide icons in the component. */
export type ProcessIcon = "search" | "layout" | "code" | "rocket";

export type ProcessSection = {
  badge: string;
  title: string;
  lead: string;
  afterBrief: {
    title: string;
    lead: string;
    items: { id: string; label: string; title: string; text: string }[];
  };
  stepsLabel: string;
  durationLabel: string;
  deliverableLabel: string;
  steps: { id: string; icon: ProcessIcon; title: string; text: string; duration: string; deliverable: string }[];
};

export type PricingSection = {
  badge: string;
  title: string;
  lead: string;
  projectTypes: Record<ProjectType, string>;
  projectTypeHints: Record<ProjectType, string>;
  modules: Record<ProjectModule, string>;
  moduleHints: Record<ProjectModule, string>;
  timelines: Record<Timeline, { label: string; hint: string }>;
  steps: { label: string; title: string; hint: string }[];
  /** "{current}" / "{total}". */
  progressLabel: string;
  prefilledNote: string;
  requiredHint: string;
  back: string;
  next: string;
  showResult: string;
  summary: {
    title: string;
    liveLabel: string;
    emptyHint: string;
    budgetLabel: string;
    timeLabel: string;
    hoursLabel: string;
    hoursNote: string;
    /** "{min}" / "{max}". */
    budgetValue: string;
    weeksValue: string;
    hoursValue: string;
    longTermNote: string;
    disclaimer: string;
    typeLabel: string;
    modulesLabel: string;
    timelineLabel: string;
    noModules: string;
    notSelected: string;
  };
  form: {
    title: string;
    lead: string;
    optional: string;
    name: { label: string; placeholder: string };
    company: { label: string; placeholder: string };
    contact: { label: string; placeholder: string; hint: string };
    message: { label: string; placeholder: string };
    consentText: string;
    consentLink: string;
    honeypotLabel: string;
    submit: string;
    sending: string;
    errors: Record<"name" | "company" | "contact" | "message" | "consent", string>;
    errorSummary: string;
    success: { title: string; text: string; again: string };
    failure: Record<"generic" | "rate_limited" | "network", string>;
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
      /** Secondary links under the mega-menu grid (e.g. case studies, shop). */
      moreLinks: NavLink[];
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
    badge: string;
    title: string;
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
    badge: string;
    title: string;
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
      badge: string;
      title: string;
      lead: string;
      whenLabel: string;
      whenNotLabel: string;
      items: { id: string; name: string; badge: string; description: string; when: string; whenNot: string }[];
    };
    dual: {
      badge: string;
      title: string;
      lead: string;
      connector: string;
      columns: { id: "business" | "technology"; badge: string; title: string; points: string[] }[];
    };
  };
  cases: CasesSection;
  process: ProcessSection;
  pricing: PricingSection;
  faq: {
    badge: string;
    title: string;
    lead: string;
    items: { id: string; question: string; answer: string }[];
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
  shopPage: ShopPage;
  caseStudiesPage: CaseStudiesPage;
  aboutPage: AboutPage;
  seo: {
    /** Fallback base URL; the SITE_URL env variable takes precedence on the server. */
    siteUrl: string;
    locale: string;
    language: string;
    ogImage: { alt: string; eyebrow: string; title: string; footer: string };
    organization: {
      legalName: string;
      email: string;
      telephone: string;
      areaServed: string;
      priceRange: string;
      knowsAbout: string[];
      catalogName: string;
    };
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
