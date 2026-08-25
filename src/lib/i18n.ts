import cs from "../i18n/cs.json";
import en from "../i18n/en.json";

export type Locale = "cs" | "en";

export type Translation = typeof cs;

const translations: Record<Locale, Translation> = {
  cs,
  en,
};

export const defaultLocale: Locale = "cs";

export const locales: Locale[] = ["cs", "en"];

export function getLocaleFromUrl(url: URL): Locale {
  const [, segment] = url.pathname.split("/");
  if (segment === "en") return "en";
  return "cs";
}

function getByPath(obj: unknown, path: string): unknown {
  return path.split(".").reduce<unknown>((acc, key) => {
    if (acc && typeof acc === "object" && key in (acc as Record<string, unknown>)) {
      return (acc as Record<string, unknown>)[key];
    }
    return undefined;
  }, obj);
}

function interpolate(template: string, vars?: Record<string, string | number>): string {
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (_, key: string) => {
    if (Object.prototype.hasOwnProperty.call(vars, key)) {
      return String(vars[key]);
    }
    return `{${key}}`;
  });
}

/**
 * Pomocná funkce pro čtení pole stringů z i18n stromu.
 * Vrací pole, pokud je hodnota na dané cestě pole stringů.
 * V opačném případě fallbackne na defaultLocale, a nakonec vrátí `[]`.
 */
export function getTranslationArray(lang: Locale, key: string): string[] {
  const primary = translations[lang] ?? translations[defaultLocale];
  const value = getByPath(primary, key);
  if (Array.isArray(value) && value.every((v) => typeof v === "string")) {
    return value as string[];
  }
  if (lang !== defaultLocale) {
    const fallback = getByPath(translations[defaultLocale], key);
    if (
      Array.isArray(fallback) &&
      fallback.every((v) => typeof v === "string")
    ) {
      return fallback as string[];
    }
  }
  return [];
}

export function useTranslations(lang: Locale) {
  const primary = translations[lang] ?? translations[defaultLocale];

  return function t(key: string, vars?: Record<string, string | number>): string {
    const value = getByPath(primary, key);
    if (typeof value === "string") {
      return interpolate(value, vars);
    }
    if (lang !== defaultLocale) {
      const fallback = getByPath(translations[defaultLocale], key);
      if (typeof fallback === "string") {
        return interpolate(fallback, vars);
      }
    }
    return key;
  };
}
