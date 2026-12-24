/**
 * i18n configuration — cookie-based locale toggle (no URL change).
 *
 * The site supports English and French. The chosen locale is stored in a
 * cookie so both Server Components (via next/headers cookies()) and Client
 * Components (via the I18nProvider context) resolve the same language.
 */

export const locales = ["en", "fr"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

/** Cookie that persists the visitor's language choice (1 year). */
export const LOCALE_COOKIE = "madina_locale";
export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export const localeNames: Record<Locale, string> = {
  en: "English",
  fr: "Français",
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (locales as readonly string[]).includes(value);
}
