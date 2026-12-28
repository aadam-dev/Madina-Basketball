"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { useI18n } from "@/lib/i18n/client";
import { locales, localeNames, LOCALE_COOKIE, LOCALE_COOKIE_MAX_AGE, type Locale } from "@/lib/i18n/config";

/**
 * EN / FR language switch. Persists the choice in a cookie and refreshes the
 * route so Server and Client Components re-render in the new language. URLs
 * are unchanged. `data-cursor` opts into the site's custom-cursor hover state.
 */
export default function LanguageToggle({ className = "" }: { className?: string }) {
  const { locale } = useI18n();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const choose = (next: Locale) => {
    if (next === locale) return;
    document.cookie = `${LOCALE_COOKIE}=${next};path=/;max-age=${LOCALE_COOKIE_MAX_AGE};samesite=lax`;
    startTransition(() => router.refresh());
  };

  return (
    <div
      role="group"
      aria-label={locale === "fr" ? "Langue" : "Language"}
      className={`inline-flex items-center rounded-lg border border-white/15 bg-white/5 p-0.5 ${
        isPending ? "opacity-60" : ""
      } ${className}`}
    >
      {locales.map((l) => {
        const active = l === locale;
        return (
          <button
            key={l}
            type="button"
            data-cursor
            onClick={() => choose(l)}
            aria-pressed={active}
            aria-label={localeNames[l]}
            className={`px-2.5 py-1 text-[0.7rem] font-bold uppercase tracking-wider rounded-md transition-colors ${
              active
                ? "bg-[#ff6b35] text-white"
                : "text-white/55 hover:text-white hover:bg-white/8"
            }`}
          >
            {l}
          </button>
        );
      })}
    </div>
  );
}
