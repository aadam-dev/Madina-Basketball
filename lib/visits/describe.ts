const BOT_UA = /bot|crawl|spider|slurp|headless|lighthouse|preview|facebookexternalhit|monitor|curl|wget/i;

export function isBot(userAgent: string | null | undefined) {
  return !userAgent || BOT_UA.test(userAgent);
}

const SOURCES: [RegExp, string][] = [
  [/whatsapp|wa\.me/i, "WhatsApp"],
  [/instagram/i, "Instagram"],
  [/facebook|fb\.(com|me)|fbclid|messenger/i, "Facebook"],
  [/tiktok/i, "TikTok"],
  [/t\.me|telegram/i, "Telegram"],
  [/(^|\.)t\.co$|twitter|(^|\.)x\.com$/i, "X"],
  [/youtu/i, "YouTube"],
  [/linkedin|lnkd/i, "LinkedIn"],
  [/google/i, "Google"],
  [/bing/i, "Bing"],
];

function nameSource(value: string) {
  return SOURCES.find(([pattern]) => pattern.test(value))?.[1];
}

/** Where the visitor came from: a campaign tag, the linking site, or the app they opened the link in. */
export function describeSource(
  path: string,
  referrer: string | null,
  userAgent: string | null,
  ownHost: string | null
): string {
  const query = new URLSearchParams(path.split("?")[1] || "");
  const tag = query.get("utm_source");
  if (tag) return nameSource(tag) || tag.slice(0, 60);
  if (query.has("fbclid")) return "Facebook";
  if (query.has("gclid")) return "Google ad";

  if (referrer) {
    try {
      const host = new URL(referrer).hostname.replace(/^www\./, "");
      if (host && host !== ownHost?.split(":")[0].replace(/^www\./, "")) return nameSource(host) || host.slice(0, 80);
    } catch {
      /* not a URL */
    }
  }
  const app = /Instagram|FBAN|FBAV|TikTok|WhatsApp/i.exec(userAgent || "")?.[0];
  if (app) return /^FB/i.test(app) ? "Facebook" : nameSource(app) || app;
  return "Direct, or a shared link";
}

function named(type: "region" | "language", code: string | null) {
  if (!code) return null;
  try {
    return new Intl.DisplayNames(["en"], { type }).of(code) || code;
  } catch {
    return code;
  }
}

export const countryName = (code: string | null) => named("region", code);
export const languageName = (code: string | null) => named("language", code);

/** Vercel sends city names URL-encoded. */
export function decodeHeader(value: string | null, max = 80) {
  if (!value) return null;
  try {
    return decodeURIComponent(value).slice(0, max);
  } catch {
    return value.slice(0, max);
  }
}
