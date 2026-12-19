import { z } from "zod";
import { DIAGNOSIS_IDS, MODULES, PROJECT_TYPES } from "./diagnosis";
import { TIMELINES } from "./pricing";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[\d\s()-]{9,20}$/;

/** E-mail or phone/WhatsApp number. */
export function contactKind(value: string): "email" | "phone" | null {
  const trimmed = value.trim();
  if (EMAIL.test(trimmed)) return "email";
  if (PHONE.test(trimmed) && trimmed.replace(/\D/g, "").length >= 9) return "phone";
  return null;
}

/** Fields the visitor fills in (step 4). Messages are mapped to the dictionary by field name in the UI. */
export const briefFieldsSchema = z.object({
  name: z.string().trim().min(2).max(80),
  company: z.string().trim().max(120),
  contact: z
    .string()
    .trim()
    .max(120)
    .refine((value) => contactKind(value) !== null),
  message: z.string().trim().min(10).max(2000),
  consent: z.literal(true),
});

export type BriefFields = z.input<typeof briefFieldsSchema>;
export type BriefField = keyof BriefFields;
export const BRIEF_FIELDS = ["name", "company", "contact", "message", "consent"] as const satisfies readonly BriefField[];

/** Configurator choices (steps 1–3) and diagnosis ids. No personal data. */
export const briefConfigSchema = z.object({
  projectType: z.enum(PROJECT_TYPES),
  modules: z.array(z.enum(MODULES)).max(MODULES.length),
  timeline: z.enum(TIMELINES),
  diagnosisIds: z.array(z.enum(DIAGNOSIS_IDS)).max(DIAGNOSIS_IDS.length),
});

/** Request body of POST /api/brief. `website` is the honeypot and must stay empty. */
export const briefRequestSchema = briefFieldsSchema.extend({
  config: briefConfigSchema,
  website: z.string().max(200).optional(),
});

export type BriefRequest = z.input<typeof briefRequestSchema>;

/** Name of the honeypot field (looks like a real field to bots). */
export const HONEYPOT_FIELD = "website";

/** Response body of POST /api/brief. */
export type BriefResponse = { ok: true } | { ok: false; error: "invalid" | "rate_limited" | "delivery_failed" | "bad_request"; fields?: BriefField[] };
