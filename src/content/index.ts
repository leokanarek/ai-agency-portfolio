import { pl } from "./pl";
import type { Dictionary, Locale, PluralForms } from "./types";

export type { Dictionary, Locale } from "./types";

export const DEFAULT_LOCALE: Locale = "pl";

// EN dictionary will be added in a later stage; until then every locale falls back to PL.
const dictionaries: Partial<Record<Locale, Dictionary>> = { pl };

export function getDictionary(locale: Locale = DEFAULT_LOCALE): Dictionary {
  return dictionaries[locale] ?? pl;
}

export function pluralize(count: number, forms: PluralForms, locale: Locale = DEFAULT_LOCALE): string {
  const rule = new Intl.PluralRules(locale).select(count);
  if (rule === "one") return forms.one;
  if (rule === "few") return forms.few;
  return forms.many;
}
