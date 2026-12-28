"use client";

/**
 * Client-side i18n context. The root layout (a Server Component) reads the
 * locale cookie and passes the resolved locale to <I18nProvider>, so Client
 * Components stay in sync with Server Components. When the language toggle
 * flips the cookie and calls router.refresh(), the layout re-renders with the
 * new locale and the context updates everywhere.
 *
 * Usage in a Client Component:
 *   const { t, locale } = useI18n();
 */

import { createContext, useContext } from "react";
import { defaultLocale, type Locale } from "./config";
import { dictionaries, type Messages } from "./dictionaries";

const LocaleContext = createContext<Locale>(defaultLocale);

export function I18nProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

export function useI18n(): { locale: Locale; t: Messages } {
  const locale = useContext(LocaleContext);
  return { locale, t: dictionaries[locale] };
}
