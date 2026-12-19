import type { DiagnosisId, ProjectModule, ProjectType } from "./diagnosis";

/** Configurator step 3 options (SPEC 2.D). */
export const TIMELINES = ["express", "standard", "longTerm"] as const;
export type Timeline = (typeof TIMELINES)[number];

type Range = readonly [min: number, max: number];

/**
 * Indicative pricing model. Budget in thousands of PLN (net), duration in weeks.
 * Sample values ([XX] in SPEC) to calibrate against real projects before launch.
 */
const BASE: Record<ProjectType, { budget: Range; weeks: Range }> = {
  website: { budget: [8, 15], weeks: [2, 4] },
  webPlatform: { budget: [25, 50], weeks: [6, 10] },
  mobileApp: { budget: [35, 70], weeks: [8, 14] },
  aiAutomation: { budget: [10, 25], weeks: [3, 6] },
  combined: { budget: [50, 100], weeks: [10, 16] },
};

const MODULE_COST: Record<ProjectModule, { budget: Range; weeks: number }> = {
  clientPanel: { budget: [6, 12], weeks: 2 },
  payments: { budget: [4, 8], weeks: 1 },
  crmIntegration: { budget: [4, 10], weeks: 1 },
  aiAgent: { budget: [8, 18], weeks: 2 },
  multilingual: { budget: [3, 6], weeks: 1 },
  adminPanel: { budget: [6, 12], weeks: 2 },
};

const TIMELINE_FACTOR: Record<Timeline, { budget: number; weeks: number }> = {
  express: { budget: 1.25, weeks: 0.6 },
  standard: { budget: 1, weeks: 1 },
  longTerm: { budget: 1, weeks: 1.3 },
};

/** Monthly hours a process typically eats before automation (per diagnosis situation). */
const DIAGNOSIS_HOURS: Partial<Record<DiagnosisId, Range>> = {
  "ai-slow-lead-response": [15, 30],
  "ai-repeated-questions": [20, 40],
  "ai-manual-copy-paste": [10, 25],
  "web-manual-orders": [8, 16],
  "web-status-calls": [6, 12],
  "mobile-paper-reports": [10, 20],
};

const MODULE_HOURS: Partial<Record<ProjectModule, Range>> = {
  aiAgent: [15, 30],
  crmIntegration: [8, 16],
};

/** Baseline when the client picked an AI type but gave no further signals. */
const DEFAULT_HOURS: Range = [10, 20];

/** Project types for which time savings are shown (SPEC 2.D: only automation/AI). */
const AUTOMATION_TYPES: readonly ProjectType[] = ["aiAutomation", "combined"];

export type PricingInput = {
  projectType: ProjectType | null;
  modules: readonly ProjectModule[];
  timeline: Timeline | null;
  diagnosisIds: readonly DiagnosisId[];
};

export type Estimate = {
  /** Thousands of PLN, net. */
  budget: { min: number; max: number };
  weeks: { min: number; max: number };
  /** Hours per month, null when the project type has no automation. */
  hoursSaved: { min: number; max: number } | null;
};

export function hasAutomation(projectType: ProjectType | null): boolean {
  return projectType !== null && AUTOMATION_TYPES.includes(projectType);
}

export function estimate({ projectType, modules, timeline, diagnosisIds }: PricingInput): Estimate | null {
  if (!projectType) return null;

  const base = BASE[projectType];
  const factor = TIMELINE_FACTOR[timeline ?? "standard"];
  const unique = [...new Set(modules)];

  let budgetMin = base.budget[0];
  let budgetMax = base.budget[1];
  let extraWeeks = 0;
  for (const item of unique) {
    budgetMin += MODULE_COST[item].budget[0];
    budgetMax += MODULE_COST[item].budget[1];
    extraWeeks += MODULE_COST[item].weeks;
  }

  // Modules run partly in parallel, so only half of their weeks add to the schedule.
  const weeksMin = Math.max(2, Math.round((base.weeks[0] + extraWeeks / 2) * factor.weeks));
  const weeksMax = Math.max(weeksMin + 1, Math.round((base.weeks[1] + extraWeeks / 2) * factor.weeks));

  let hoursSaved: Estimate["hoursSaved"] = null;
  if (hasAutomation(projectType)) {
    let min = 0;
    let max = 0;
    for (const id of new Set(diagnosisIds)) {
      const hours = DIAGNOSIS_HOURS[id];
      if (hours) {
        min += hours[0];
        max += hours[1];
      }
    }
    for (const item of unique) {
      const hours = MODULE_HOURS[item];
      if (hours) {
        min += hours[0];
        max += hours[1];
      }
    }
    if (max === 0) [min, max] = DEFAULT_HOURS;
    hoursSaved = { min: roundTo(min, 5), max: roundTo(max, 5) };
  }

  return {
    budget: { min: Math.round(budgetMin * factor.budget), max: Math.round(budgetMax * factor.budget) },
    weeks: { min: weeksMin, max: weeksMax },
    hoursSaved,
  };
}

function roundTo(value: number, step: number): number {
  return Math.max(step, Math.round(value / step) * step);
}
