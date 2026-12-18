import type { Dictionary } from "@/content/types";
import { cn } from "@/lib/cn";

type LanguageSwitchProps = { language: Dictionary["nav"]["language"]; className?: string };

/** PL/EN switch. EN is shown as unavailable until the EN dictionary and routing exist. */
export function LanguageSwitch({ language, className }: LanguageSwitchProps) {
  return (
    <div role="group" aria-label={language.label} className={cn("flex items-center font-mono text-xs", className)}>
      {language.options.map((option, index) => (
        <span key={option.code} className="flex items-center">
          {index > 0 ? (
            <span aria-hidden="true" className="px-1 text-text-subtle">
              /
            </span>
          ) : null}
          {option.code === "pl" || option.available ? (
            <span
              lang={option.code}
              aria-current={option.label === language.current ? "true" : undefined}
              className={cn(
                "px-1 py-2 font-medium tracking-[0.04em]",
                option.label === language.current ? "text-text-primary" : "text-text-muted",
              )}
            >
              {option.label}
            </span>
          ) : (
            <span lang={option.code} aria-disabled="true" title={option.unavailableHint} className="px-1 py-2 text-text-subtle">
              {option.label}
              <span className="sr-only"> ({option.unavailableHint})</span>
            </span>
          )}
        </span>
      ))}
    </div>
  );
}
