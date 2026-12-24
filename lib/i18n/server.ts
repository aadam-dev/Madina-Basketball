/**
 * Server-side locale resolution for Server Components.
 *
 * Usage in a Server Component:
 *   import { getMessages } from "@/lib/i18n/server";
 *   const { t, locale } = getMessages();
 *   ...<h1>{t.home.finalTitle}</h1>
 *
 * Reading the cookie opts the route into dynamic rendering, which is fine —
 * these pages already fetch live Supabase data.
 */

import { cookies } from "next/headers";
import { LOCALE_COOKIE, defaultLocale, isLocale, type Locale } from "./config";
import { dictionaries, type Messages } from "./dictionaries";

export function getLocale(): Locale {
  const value = cookies().get(LOCALE_COOKIE)?.value;
  return isLocale(value) ? value : defaultLocale;
}

export function getMessages(): { locale: Locale; t: Messages } {
  const locale = getLocale();
  return { locale, t: dictionaries[locale] };
}
