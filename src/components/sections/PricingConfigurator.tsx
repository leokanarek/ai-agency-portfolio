"use client";

import { ArrowLeft, ArrowRight, Check, CheckCircle2, Send } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import type { PricingSection } from "@/content/types";
import { BRIEF_FIELDS, briefFieldsSchema, HONEYPOT_FIELD, type BriefField, type BriefResponse } from "@/lib/brief";
import {
  DIAGNOSIS_EVENT,
  MODULES,
  parseHandoff,
  PROJECT_TYPES,
  readHandoffRaw,
  type DiagnosisId,
  type ProjectModule,
  type ProjectType,
} from "@/lib/diagnosis";
import { estimate, hasAutomation, TIMELINES, type Timeline } from "@/lib/pricing";
import { cn } from "@/lib/cn";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlowCard } from "@/components/ui/GlowCard";

type PricingConfiguratorProps = { pricing: PricingSection; sampleData: string; privacyHref: string };

type Fields = { name: string; company: string; contact: string; message: string; consent: boolean };
type Status = "idle" | "sending" | "success" | "error";
type Failure = keyof PricingSection["form"]["failure"];

const EMPTY_FIELDS: Fields = { name: "", company: "", contact: "", message: "", consent: false };
const LAST_STEP = 3;

const labelClass = "font-mono text-[11px] font-medium tracking-[0.08em] text-text-muted uppercase";
const inputClass =
  "w-full rounded-lg border bg-surface-2 px-4 text-base text-text-primary transition-[border-color,box-shadow] duration-150 " +
  "placeholder:text-text-subtle hover:border-[#3A3A46] focus:border-accent focus:shadow-[0_0_0_3px_rgba(168,85,247,0.25)] focus:outline-none";

function subscribe(onChange: () => void) {
  window.addEventListener(DIAGNOSIS_EVENT, onChange);
  return () => window.removeEventListener(DIAGNOSIS_EVENT, onChange);
}

const getServerSnapshot = () => null;

const number = new Intl.NumberFormat("pl-PL");

function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? (typeof values[key] === "number" ? number.format(values[key]) : String(values[key])) : match,
  );
}

/** 4-step pricing configurator (SPEC 2.D). Reads the diagnosis handoff from sessionStorage / custom event. */
export function PricingConfigurator({ pricing, sampleData, privacyHref }: PricingConfiguratorProps) {
  const [step, setStep] = useState(0);
  const [projectType, setProjectType] = useState<ProjectType | null>(null);
  const [modules, setModules] = useState<ProjectModule[]>([]);
  const [timeline, setTimeline] = useState<Timeline | null>(null);
  const [diagnosisIds, setDiagnosisIds] = useState<DiagnosisId[]>([]);
  const [prefilled, setPrefilled] = useState(false);
  const [showRequired, setShowRequired] = useState(false);

  const [fields, setFields] = useState<Fields>(EMPTY_FIELDS);
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<Partial<Record<BriefField, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [failure, setFailure] = useState<Failure>("generic");

  const stepHeadingRef = useRef<HTMLHeadingElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const focusStepRef = useRef(false);

  // Diagnosis handoff: apply each new payload once (state update during render, React's "previous value" pattern).
  const handoffRaw = useSyncExternalStore(subscribe, readHandoffRaw, getServerSnapshot);
  const [appliedRaw, setAppliedRaw] = useState<string | null>(null);
  if (handoffRaw !== appliedRaw) {
    setAppliedRaw(handoffRaw);
    const handoff = parseHandoff(handoffRaw);
    if (handoff) {
      setProjectType(handoff.projectType);
      setModules(handoff.modules);
      setDiagnosisIds(handoff.selectedIds);
      setPrefilled(true);
      setStep(0);
      setShowRequired(false);
    }
  }

  useEffect(() => {
    if (!focusStepRef.current) return;
    focusStepRef.current = false;
    stepHeadingRef.current?.focus();
  }, [step]);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  const result = estimate({ projectType, modules, timeline, diagnosisIds });
  const stepCopy = pricing.steps[step];
  const requiredMissing = (step === 0 && !projectType) || (step === 2 && !timeline);

  const goTo = (target: number) => {
    focusStepRef.current = true;
    setShowRequired(false);
    setStep(target);
  };

  const next = () => {
    if (requiredMissing) {
      setShowRequired(true);
      return;
    }
    goTo(Math.min(step + 1, LAST_STEP));
  };

  const toggleModule = (module: ProjectModule) =>
    setModules((current) =>
      current.includes(module) ? current.filter((m) => m !== module) : MODULES.filter((m) => m === module || current.includes(m)),
    );

  const setField = <K extends keyof Fields>(key: K, value: Fields[K]) => {
    setFields((current) => ({ ...current, [key]: value }));
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const focusFirstError = (invalid: readonly BriefField[]) => {
    const first = BRIEF_FIELDS.find((field) => invalid.includes(field));
    if (first) document.getElementById(`brief-${first}`)?.focus();
  };

  const showFieldErrors = (invalid: readonly BriefField[]) => {
    setErrors(Object.fromEntries(invalid.map((field) => [field, pricing.form.errors[field]])));
    focusFirstError(invalid);
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    const parsed = briefFieldsSchema.safeParse(fields);
    if (!parsed.success) {
      const invalid = [...new Set(parsed.error.issues.map((issue) => issue.path[0]))].filter((key): key is BriefField =>
        (BRIEF_FIELDS as readonly PropertyKey[]).includes(key as PropertyKey),
      );
      showFieldErrors(invalid);
      return;
    }
    if (!projectType || !timeline) {
      goTo(!projectType ? 0 : 2);
      setShowRequired(true);
      return;
    }

    setErrors({});
    setStatus("sending");
    try {
      const response = await fetch("/api/brief", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...parsed.data,
          [HONEYPOT_FIELD]: honeypot,
          config: { projectType, modules, timeline, diagnosisIds },
        }),
      });
      const data = (await response.json().catch(() => null)) as BriefResponse | null;
      if (response.ok && data?.ok) {
        setStatus("success");
        return;
      }
      if (data && !data.ok && data.error === "invalid" && data.fields?.length) {
        setStatus("idle");
        showFieldErrors(data.fields);
        return;
      }
      setFailure(data && !data.ok && data.error === "rate_limited" ? "rate_limited" : "generic");
      setStatus("error");
    } catch {
      setFailure("network");
      setStatus("error");
    }
  };

  const resetBrief = () => {
    setFields(EMPTY_FIELDS);
    setHoneypot("");
    setStatus("idle");
  };

  const fieldProps = (field: BriefField) => ({
    id: `brief-${field}`,
    name: field,
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `brief-${field}-error` : undefined,
  });

  const { form, summary } = pricing;

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
      <GlowCard className="p-5 sm:p-6 lg:col-span-7 lg:p-8">
        {/* Progress: 4 segments filled with transform: scaleX(). */}
        <div>
          <p className={labelClass}>{fill(pricing.progressLabel, { current: String(step + 1), total: String(pricing.steps.length) })}</p>
          <ol className="mt-3 grid grid-cols-4 gap-2">
            {pricing.steps.map((item, index) => (
              <li key={item.label} aria-current={index === step ? "step" : undefined}>
                <span aria-hidden="true" className="block h-1 overflow-hidden rounded-full bg-surface-3">
                  <span
                    className="block h-full origin-left bg-accent-gradient transition-transform duration-240 ease-[var(--ease-out)]"
                    style={{ transform: `scaleX(${index <= step ? 1 : 0})` }}
                  />
                </span>
                <span
                  className={cn(
                    "mt-2 block truncate font-mono text-[11px] tracking-[0.04em] uppercase",
                    index === step ? "text-text-primary" : "text-text-muted",
                  )}
                >
                  {item.label}
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-6 border-t border-border pt-6">
          <h3
            ref={stepHeadingRef}
            tabIndex={-1}
            className="text-xl leading-7 font-semibold tracking-[-0.012em] text-text-primary focus:outline-none lg:text-2xl lg:leading-8"
          >
            {stepCopy.title}
          </h3>
          <p className="mt-1 text-sm leading-[22px] text-text-muted">{stepCopy.hint}</p>
          {prefilled && step < 2 ? (
            <p className="mt-3 rounded-xl border border-glow-border bg-accent-tint/60 px-3.5 py-2.5 text-sm leading-5 text-text-secondary">
              {pricing.prefilledNote}
            </p>
          ) : null}

          <div className="mt-5">
            {step === 0 ? (
              <fieldset>
                <legend className="sr-only">{stepCopy.title}</legend>
                <div className="grid gap-3 sm:grid-cols-2">
                  {PROJECT_TYPES.map((type) => (
                    <ChoiceTile
                      key={type}
                      kind="radio"
                      name="projectType"
                      checked={projectType === type}
                      onChange={() => {
                        setProjectType(type);
                        setShowRequired(false);
                      }}
                      title={pricing.projectTypes[type]}
                      hint={pricing.projectTypeHints[type]}
                      className={type === "combined" ? "sm:col-span-2" : undefined}
                    />
                  ))}
                </div>
              </fieldset>
            ) : null}

            {step === 1 ? (
              <fieldset>
                <legend className="sr-only">{stepCopy.title}</legend>
                <div className="grid gap-3 sm:grid-cols-2">
                  {MODULES.map((module) => (
                    <ChoiceTile
                      key={module}
                      kind="checkbox"
                      name="modules"
                      checked={modules.includes(module)}
                      onChange={() => toggleModule(module)}
                      title={pricing.modules[module]}
                      hint={pricing.moduleHints[module]}
                    />
                  ))}
                </div>
              </fieldset>
            ) : null}

            {step === 2 ? (
              <fieldset>
                <legend className="sr-only">{stepCopy.title}</legend>
                <div className="grid gap-3">
                  {TIMELINES.map((value) => (
                    <ChoiceTile
                      key={value}
                      kind="radio"
                      name="timeline"
                      checked={timeline === value}
                      onChange={() => {
                        setTimeline(value);
                        setShowRequired(false);
                      }}
                      title={pricing.timelines[value].label}
                      hint={pricing.timelines[value].hint}
                    />
                  ))}
                </div>
              </fieldset>
            ) : null}

            {step === 3 ? (
              status === "success" ? (
                <div
                  ref={successRef}
                  tabIndex={-1}
                  role="status"
                  className="rounded-2xl border border-glow-border bg-accent-tint/60 p-5 focus:outline-none"
                >
                  <CheckCircle2 size={28} strokeWidth={1.75} aria-hidden="true" className="text-accent" />
                  <p className="mt-3 text-lg leading-6 font-semibold text-text-primary">{form.success.title}</p>
                  <p className="mt-1.5 text-sm leading-[22px] text-text-secondary">{form.success.text}</p>
                  <Button variant="secondary" className="mt-5" onClick={resetBrief}>
                    {form.success.again}
                  </Button>
                </div>
              ) : (
                <form noValidate onSubmit={submit} className="grid gap-4" aria-describedby="brief-lead">
                  <div>
                    <p className="text-base leading-6 font-semibold text-text-primary">{form.title}</p>
                    <p id="brief-lead" className="mt-1 text-sm leading-[22px] text-text-muted">
                      {form.lead}
                    </p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label={form.name.label} field="name" error={errors.name}>
                      <input
                        {...fieldProps("name")}
                        type="text"
                        autoComplete="given-name"
                        required
                        maxLength={80}
                        placeholder={form.name.placeholder}
                        value={fields.name}
                        onChange={(event) => setField("name", event.target.value)}
                        className={cn(inputClass, "h-12", errors.name ? "border-danger" : "border-border-strong")}
                      />
                    </Field>
                    <Field label={form.company.label} optional={form.optional} field="company" error={errors.company}>
                      <input
                        {...fieldProps("company")}
                        type="text"
                        autoComplete="organization"
                        maxLength={120}
                        placeholder={form.company.placeholder}
                        value={fields.company}
                        onChange={(event) => setField("company", event.target.value)}
                        className={cn(inputClass, "h-12", errors.company ? "border-danger" : "border-border-strong")}
                      />
                    </Field>
                  </div>

                  <Field label={form.contact.label} field="contact" error={errors.contact} hint={form.contact.hint}>
                    <input
                      {...fieldProps("contact")}
                      aria-describedby={errors.contact ? "brief-contact-error" : "brief-contact-hint"}
                      type="text"
                      inputMode="email"
                      autoComplete="email"
                      required
                      maxLength={120}
                      placeholder={form.contact.placeholder}
                      value={fields.contact}
                      onChange={(event) => setField("contact", event.target.value)}
                      className={cn(inputClass, "h-12", errors.contact ? "border-danger" : "border-border-strong")}
                    />
                  </Field>

                  <Field label={form.message.label} field="message" error={errors.message}>
                    <textarea
                      {...fieldProps("message")}
                      required
                      maxLength={2000}
                      rows={4}
                      placeholder={form.message.placeholder}
                      value={fields.message}
                      onChange={(event) => setField("message", event.target.value)}
                      className={cn(
                        inputClass,
                        "min-h-[120px] resize-y py-3",
                        errors.message ? "border-danger" : "border-border-strong",
                      )}
                    />
                  </Field>

                  {/* Honeypot: invisible to people and assistive tech, bots tend to fill it. */}
                  <div aria-hidden="true" className="pointer-events-none absolute size-px overflow-hidden opacity-0">
                    <label htmlFor="brief-website">{form.honeypotLabel}</label>
                    <input
                      id="brief-website"
                      name={HONEYPOT_FIELD}
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(event) => setHoneypot(event.target.value)}
                    />
                  </div>

                  <div>
                    <label className="flex cursor-pointer gap-3 text-sm leading-[22px] text-text-secondary">
                      <input
                        {...fieldProps("consent")}
                        type="checkbox"
                        required
                        checked={fields.consent}
                        onChange={(event) => setField("consent", event.target.checked)}
                        className="mt-px size-5 shrink-0 cursor-pointer accent-[var(--accent)]"
                      />
                      <span>
                        {form.consentText}{" "}
                        <Link href={privacyHref} className="text-text-primary underline underline-offset-2 hover:text-accent-hover">
                          {form.consentLink}
                        </Link>
                        .
                      </span>
                    </label>
                    {errors.consent ? (
                      <p id="brief-consent-error" className="mt-1.5 text-[13px] leading-5 text-danger">
                        {errors.consent}
                      </p>
                    ) : null}
                  </div>

                  <div aria-live="polite" className="empty:hidden">
                    {status === "error" ? (
                      <p className="rounded-xl border border-danger/40 bg-danger-tint px-3.5 py-2.5 text-sm leading-5 text-danger">
                        {form.failure[failure]}
                      </p>
                    ) : null}
                  </div>

                  <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <Button variant="ghost" onClick={() => goTo(2)} className="sm:-ml-3">
                      <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
                      {pricing.back}
                    </Button>
                    <Button type="submit" aria-disabled={status === "sending" ? "true" : undefined} className="w-full sm:w-auto">
                      {status === "sending" ? form.sending : form.submit}
                      <Send size={16} strokeWidth={2} aria-hidden="true" />
                    </Button>
                  </div>
                </form>
              )
            ) : null}
          </div>

          {step < LAST_STEP ? (
            <div className="mt-6">
              <p aria-live="polite" className="min-h-5 text-sm leading-5 text-danger">
                {showRequired && requiredMissing ? pricing.requiredHint : ""}
              </p>
              <div className="mt-3 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                {step > 0 ? (
                  <Button variant="ghost" onClick={() => goTo(step - 1)} className="sm:-ml-3">
                    <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
                    {pricing.back}
                  </Button>
                ) : (
                  <span aria-hidden="true" />
                )}
                <Button
                  onClick={next}
                  aria-disabled={requiredMissing ? "true" : undefined}
                  className="w-full sm:w-auto"
                >
                  {step === LAST_STEP - 1 ? pricing.showResult : pricing.next}
                  <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
                </Button>
              </div>
            </div>
          ) : null}
        </div>
      </GlowCard>

      <aside
        aria-labelledby="estimate-title"
        className={cn("lg:sticky lg:top-24 lg:col-span-5", step === LAST_STEP && "order-first lg:order-none")}
      >
        <GlowCard emphasis="strong" className="p-5 sm:p-6 lg:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 id="estimate-title" className="text-lg leading-6 font-semibold tracking-[-0.01em] text-text-primary">
              {summary.title}
            </h3>
            <Badge tone="warning">{sampleData}</Badge>
          </div>
          <p className="mt-1 text-xs leading-5 text-text-muted">{summary.liveLabel}</p>

          <div aria-live="polite" aria-atomic="true" className="mt-5">
            {result ? (
              <dl className="grid gap-4">
                <Metric label={summary.budgetLabel} value={fill(summary.budgetValue, result.budget)} />
                <Metric label={summary.timeLabel} value={fill(summary.weeksValue, result.weeks)} />
                {result.hoursSaved && hasAutomation(projectType) ? (
                  <Metric
                    label={summary.hoursLabel}
                    value={fill(summary.hoursValue, result.hoursSaved)}
                    note={summary.hoursNote}
                  />
                ) : null}
              </dl>
            ) : (
              <p className="text-sm leading-[22px] text-text-muted">{summary.emptyHint}</p>
            )}
          </div>

          <dl className="mt-6 grid gap-2.5 border-t border-border pt-5 text-sm leading-5">
            <SummaryRow label={summary.typeLabel} value={projectType ? pricing.projectTypes[projectType] : summary.notSelected} />
            <SummaryRow
              label={summary.modulesLabel}
              value={modules.length ? modules.map((m) => pricing.modules[m]).join(", ") : summary.noModules}
            />
            <SummaryRow
              label={summary.timelineLabel}
              value={timeline ? pricing.timelines[timeline].label : summary.notSelected}
            />
          </dl>

          {timeline === "longTerm" ? <p className="mt-4 text-sm leading-5 text-text-secondary">{summary.longTermNote}</p> : null}
          <p className="mt-4 text-xs leading-5 text-text-muted">{summary.disclaimer}</p>
        </GlowCard>
      </aside>
    </div>
  );
}

type ChoiceTileProps = {
  kind: "radio" | "checkbox";
  name: string;
  checked: boolean;
  onChange: () => void;
  title: string;
  hint: string;
  className?: string;
};

/** Native radio/checkbox inside a large clickable tile (arrow keys, Space, screen readers work out of the box). */
function ChoiceTile({ kind, name, checked, onChange, title, hint, className }: ChoiceTileProps) {
  return (
    <label
      className={cn(
        "flex min-h-14 cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-[background-color,border-color] duration-150",
        "has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent",
        checked ? "border-accent bg-accent-tint" : "border-border-strong bg-surface-2 hover:border-[#3A3A46]",
        className,
      )}
    >
      <input type={kind} name={name} checked={checked} onChange={onChange} className="peer sr-only" />
      <span
        aria-hidden="true"
        className={cn(
          "mt-0.5 flex size-5 shrink-0 items-center justify-center border transition-colors duration-150",
          kind === "radio" ? "rounded-full" : "rounded-md",
          checked ? "border-accent bg-accent" : "border-border-strong bg-surface",
        )}
      >
        {kind === "radio" ? (
          <span className={cn("size-2 rounded-full bg-on-accent transition-transform duration-150", checked ? "scale-100" : "scale-0")} />
        ) : (
          <Check
            size={13}
            strokeWidth={3}
            className={cn("text-on-accent transition-[opacity,transform] duration-150", checked ? "scale-100 opacity-100" : "scale-50 opacity-0")}
          />
        )}
      </span>
      <span className="min-w-0">
        <span className="block text-[15px] leading-[22px] font-semibold text-text-primary">{title}</span>
        <span className="mt-0.5 block text-sm leading-5 text-text-muted">{hint}</span>
      </span>
    </label>
  );
}

type FieldProps = {
  label: string;
  field: BriefField;
  error?: string;
  hint?: string;
  optional?: string;
  children: ReactNode;
};

function Field({ label, field, error, hint, optional, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={`brief-${field}`} className="mb-1.5 block text-sm leading-5 font-medium text-text-secondary">
        {label} {optional ? <span className="font-normal text-text-muted">{optional}</span> : null}
      </label>
      {children}
      {error ? (
        <p id={`brief-${field}-error`} className="mt-1.5 text-[13px] leading-5 text-danger">
          {error}
        </p>
      ) : hint ? (
        <p id={`brief-${field}-hint`} className="mt-1.5 text-[13px] leading-5 text-text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

function Metric({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div>
      <dt className={labelClass}>{label}</dt>
      <dd className="mt-1">
        <span className="block font-mono text-[26px] leading-8 font-medium tracking-[-0.03em] text-accent lg:text-[30px] lg:leading-9">
          {value}
        </span>
        {note ? <span className="mt-0.5 block text-xs leading-4 text-text-muted">{note}</span> : null}
      </dd>
    </div>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[110px_1fr] gap-3">
      <dt className="text-text-muted">{label}</dt>
      <dd className="text-text-secondary">{value}</dd>
    </div>
  );
}
