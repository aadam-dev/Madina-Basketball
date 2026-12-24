import { escapeHtml, sendTelegramMessage, type TelegramSendResult } from "./client";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://madinabball.vercel.app";

export type FormAlertInput = {
  type: string;
  title: string;
  message: string;
  link: string;
};

/** Short form/signup alert — no medical, guardian, or full payloads. */
export function formatFormAlertHtml(alert: FormAlertInput) {
  const adminPath = alert.link.startsWith("http") ? alert.link : `${SITE_URL}${alert.link}`;
  return [
    `<b>${escapeHtml(alert.title)}</b>`,
    escapeHtml(alert.message),
    "",
    `Type: <code>${escapeHtml(alert.type)}</code>`,
    `<a href="${escapeHtml(adminPath)}">Open in admin</a>`,
  ].join("\n");
}

export type VisitAlertInput = {
  path: string;
  ip?: string | null;
  device?: string | null;
  browser?: string | null;
  os?: string | null;
  country?: string | null;
  city?: string | null;
  referrer?: string | null;
};

/** Key-page visit ping (register/book/etc). Keep compact for chat. */
export function formatVisitAlertHtml(visit: VisitAlertInput) {
  const where = [visit.city, visit.country].filter(Boolean).join(", ") || "unknown place";
  const deviceLine = [visit.device, visit.os, visit.browser].filter(Boolean).join(" · ") || "unknown device";
  const lines = [
    `<b>Site visit</b>`,
    `<code>${escapeHtml(visit.path)}</code>`,
    `${escapeHtml(deviceLine)}`,
    `${escapeHtml(where)}${visit.ip ? ` · <code>${escapeHtml(visit.ip)}</code>` : ""}`,
  ];
  if (visit.referrer) {
    lines.push(`From: ${escapeHtml(visit.referrer.slice(0, 120))}`);
  }
  return lines.join("\n");
}

export async function sendFormTelegramAlert(alert: FormAlertInput): Promise<TelegramSendResult> {
  return sendTelegramMessage(formatFormAlertHtml(alert));
}

export async function sendVisitTelegramAlert(visit: VisitAlertInput): Promise<TelegramSendResult> {
  return sendTelegramMessage(formatVisitAlertHtml(visit));
}

/** Paths that are worth a live Telegram ping (not every pageview). */
export const TELEGRAM_VISIT_PATHS = [
  "/register",
  "/book",
  "/booking",
  "/join",
  "/contact",
  "/support",
  "/play",
] as const;

export function shouldTelegramVisit(path: string) {
  const clean = path.split("?")[0] || path;
  return TELEGRAM_VISIT_PATHS.some((p) => clean === p || clean.startsWith(`${p}/`));
}
