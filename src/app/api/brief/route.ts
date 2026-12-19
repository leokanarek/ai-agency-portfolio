import { briefRequestSchema, contactKind, HONEYPOT_FIELD, type BriefField, type BriefResponse } from "@/lib/brief";
import { estimate } from "@/lib/pricing";

const MAX_BODY_BYTES = 16 * 1024;
const WEBHOOK_TIMEOUT_MS = 8000;

// Best-effort limiter per server instance (5 briefs / 10 min / IP). A shared store is needed on multi-instance hosting.
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT = 5;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > RATE_LIMIT;
}

function reply(body: BriefResponse, status: number) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

/** Rejects cross-site posts when the browser sends an Origin header. */
function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

/** Only https endpoints (http allowed for localhost while testing a local n8n). */
function webhookUrl(): URL | null {
  const raw = process.env.LEAD_WEBHOOK_URL?.trim();
  if (!raw) return null;
  try {
    const url = new URL(raw);
    const local = url.hostname === "localhost" || url.hostname === "127.0.0.1";
    if (url.protocol === "https:" || (url.protocol === "http:" && local)) return url;
  } catch {
    // fall through
  }
  throw new Error("LEAD_WEBHOOK_URL is not a valid https URL");
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return reply({ ok: false, error: "bad_request" }, 403);
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return reply({ ok: false, error: "bad_request" }, 415);
  }

  const declaredLength = Number(request.headers.get("content-length") ?? 0);
  if (declaredLength > MAX_BODY_BYTES) return reply({ ok: false, error: "bad_request" }, 413);

  const text = await request.text();
  if (text.length > MAX_BODY_BYTES) return reply({ ok: false, error: "bad_request" }, 413);

  let json: unknown;
  try {
    json = JSON.parse(text);
  } catch {
    return reply({ ok: false, error: "bad_request" }, 400);
  }

  // Honeypot: bots get the same success response, nothing is forwarded.
  if (typeof json === "object" && json !== null && HONEYPOT_FIELD in json) {
    const trap = (json as Record<string, unknown>)[HONEYPOT_FIELD];
    if (typeof trap === "string" && trap.trim() !== "") return reply({ ok: true }, 200);
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "local";
  if (isRateLimited(ip)) return reply({ ok: false, error: "rate_limited" }, 429);

  const parsed = briefRequestSchema.safeParse(json);
  if (!parsed.success) {
    const fields = [...new Set(parsed.error.issues.map((issue) => issue.path[0]))].filter(
      (key): key is BriefField => ["name", "company", "contact", "message", "consent"].includes(String(key)),
    );
    return reply({ ok: false, error: "invalid", fields }, 422);
  }

  const { name, company, contact, message, config } = parsed.data;
  const submittedAt = new Date().toISOString();
  // The estimate is recomputed on the server; client numbers are never trusted.
  const result = estimate(config);

  const payload = {
    event: "lead.brief",
    version: 1,
    source: "nexora-portfolio",
    submittedAt,
    lead: {
      name,
      company: company || null,
      contact,
      contactType: contactKind(contact),
      message,
    },
    project: {
      type: config.projectType,
      modules: config.modules,
      timeline: config.timeline,
      diagnosisIds: config.diagnosisIds,
    },
    estimate: result && {
      budgetPlnNet: { min: result.budget.min * 1000, max: result.budget.max * 1000 },
      weeks: result.weeks,
      hoursSavedPerMonth: result.hoursSaved,
    },
    consent: { contact: true, acceptedAt: submittedAt },
  };

  let target: URL | null;
  try {
    target = webhookUrl();
  } catch (error) {
    console.error("[api/brief]", (error as Error).message);
    return reply({ ok: false, error: "delivery_failed" }, 500);
  }

  if (!target) {
    console.info(
      [
        "",
        "──────── [api/brief] Nowy brief (tryb lokalny, brak LEAD_WEBHOOK_URL) ────────",
        JSON.stringify(payload, null, 2),
        "──────────────────────────────────────────────────────────────────────────────",
        "",
      ].join("\n"),
    );
    return reply({ ok: true }, 200);
  }

  try {
    const response = await fetch(target, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(WEBHOOK_TIMEOUT_MS),
      cache: "no-store",
      redirect: "error",
    });
    if (!response.ok) {
      console.error(`[api/brief] Webhook responded with ${response.status}`);
      return reply({ ok: false, error: "delivery_failed" }, 502);
    }
  } catch (error) {
    console.error("[api/brief] Webhook request failed:", (error as Error).name);
    return reply({ ok: false, error: "delivery_failed" }, 502);
  }

  return reply({ ok: true }, 200);
}
