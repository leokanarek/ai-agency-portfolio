import { z } from "zod";

/** Offer pillars (SPEC 2.B). */
export const PILLARS = ["web", "mobile", "ai"] as const;
export type Pillar = (typeof PILLARS)[number];

/** Configurator step 1 options (SPEC 2.D). */
export const PROJECT_TYPES = ["website", "webPlatform", "mobileApp", "aiAutomation", "combined"] as const;
export type ProjectType = (typeof PROJECT_TYPES)[number];

/** Configurator step 2 options (SPEC 2.D). */
export const MODULES = [
  "clientPanel",
  "payments",
  "crmIntegration",
  "aiAgent",
  "multilingual",
  "adminPanel",
] as const;
export type ProjectModule = (typeof MODULES)[number];

export const DIAGNOSIS_IDS = [
  "web-no-leads",
  "web-manual-orders",
  "web-status-calls",
  "mobile-paper-reports",
  "mobile-returning-clients",
  "ai-slow-lead-response",
  "ai-repeated-questions",
  "ai-manual-copy-paste",
] as const;
export type DiagnosisId = (typeof DIAGNOSIS_IDS)[number];

type DiagnosisItemConfig = {
  id: DiagnosisId;
  pillar: Pillar;
  modules: readonly ProjectModule[];
};

/** Non-text configuration of diagnosis cards. Copy lives in src/content/<locale>.ts. */
export const DIAGNOSIS_ITEMS: readonly DiagnosisItemConfig[] = [
  { id: "web-no-leads", pillar: "web", modules: [] },
  { id: "web-manual-orders", pillar: "web", modules: ["payments", "adminPanel"] },
  { id: "web-status-calls", pillar: "web", modules: ["clientPanel"] },
  { id: "mobile-paper-reports", pillar: "mobile", modules: ["adminPanel"] },
  { id: "mobile-returning-clients", pillar: "mobile", modules: ["clientPanel"] },
  { id: "ai-slow-lead-response", pillar: "ai", modules: ["crmIntegration", "aiAgent"] },
  { id: "ai-repeated-questions", pillar: "ai", modules: ["aiAgent"] },
  { id: "ai-manual-copy-paste", pillar: "ai", modules: ["crmIntegration"] },
];

const ITEMS_BY_ID = new Map(DIAGNOSIS_ITEMS.map((item) => [item.id, item]));

export function getPillar(id: DiagnosisId): Pillar {
  return ITEMS_BY_ID.get(id)?.pillar ?? "web";
}

export type DiagnosisRecommendation = {
  /** Pillar or "combined" when more than one pillar is selected. */
  kind: Pillar | "combined";
  /** Pillar with the strictly highest number of selections, if any. */
  dominant: Pillar | null;
  counts: Record<Pillar, number>;
};

export function getRecommendation(selected: readonly DiagnosisId[]): DiagnosisRecommendation | null {
  if (selected.length === 0) return null;

  const counts: Record<Pillar, number> = { web: 0, mobile: 0, ai: 0 };
  for (const id of selected) counts[getPillar(id)] += 1;

  const active = PILLARS.filter((pillar) => counts[pillar] > 0);
  const max = Math.max(...active.map((pillar) => counts[pillar]));
  const leaders = active.filter((pillar) => counts[pillar] === max);
  const dominant = leaders.length === 1 ? leaders[0] : null;

  return { kind: active.length === 1 ? active[0] : "combined", dominant, counts };
}

function toProjectType(recommendation: DiagnosisRecommendation, modules: readonly ProjectModule[]): ProjectType {
  switch (recommendation.kind) {
    case "combined":
      return "combined";
    case "mobile":
      return "mobileApp";
    case "ai":
      return "aiAutomation";
    case "web":
      return modules.some((m) => m === "clientPanel" || m === "payments" || m === "adminPanel")
        ? "webPlatform"
        : "website";
  }
}

/** Client-side handoff from diagnosis to the configurator. Contains no personal data. */
export const diagnosisHandoffSchema = z.object({
  version: z.literal(1),
  projectType: z.enum(PROJECT_TYPES),
  modules: z.array(z.enum(MODULES)),
  selectedIds: z.array(z.enum(DIAGNOSIS_IDS)),
  counts: z.object({ web: z.number().int(), mobile: z.number().int(), ai: z.number().int() }),
});
export type DiagnosisHandoff = z.infer<typeof diagnosisHandoffSchema>;

export const DIAGNOSIS_STORAGE_KEY = "nexora:diagnosis";
export const DIAGNOSIS_EVENT = "nexora:diagnosis-apply";

export function buildHandoff(selected: readonly DiagnosisId[]): DiagnosisHandoff | null {
  const recommendation = getRecommendation(selected);
  if (!recommendation) return null;

  const modules = MODULES.filter((module) =>
    selected.some((id) => ITEMS_BY_ID.get(id)?.modules.includes(module)),
  );

  return {
    version: 1,
    projectType: toProjectType(recommendation, modules),
    modules,
    selectedIds: [...selected],
    counts: recommendation.counts,
  };
}

export function saveHandoff(handoff: DiagnosisHandoff): void {
  try {
    window.sessionStorage.setItem(DIAGNOSIS_STORAGE_KEY, JSON.stringify(handoff));
  } catch {
    // Storage can be unavailable (private mode, quota). The event below still carries the data.
  }
  window.dispatchEvent(new CustomEvent<DiagnosisHandoff>(DIAGNOSIS_EVENT, { detail: handoff }));
}

export function parseHandoff(raw: string | null): DiagnosisHandoff | null {
  if (!raw) return null;
  try {
    const result = diagnosisHandoffSchema.safeParse(JSON.parse(raw));
    return result.success ? result.data : null;
  } catch {
    return null;
  }
}

export function readHandoffRaw(): string | null {
  try {
    return window.sessionStorage.getItem(DIAGNOSIS_STORAGE_KEY);
  } catch {
    return null;
  }
}
