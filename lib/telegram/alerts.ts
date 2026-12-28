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
  /** Pages in this visit, oldest first. The last one was just opened. */
  pages: string[];
  source: string;
  ip: string | null;
  city: string | null;
  country: string | null;
  device: string;
  os: string;
  browser: string;
  screen: string | null;
  language: string | null;
  lastSeen: string | null;
};

/** Full details for a visitor's first page, then one short line for each page after it. */
export function formatVisitAlertHtml(visit: VisitAlertInput) {
  const page = visit.pages[visit.pages.length - 1] || "/";
  const place = [visit.city, visit.country].filter(Boolean).join(", ") || "Unknown place";
  const ip = visit.ip ? `<code>${escapeHtml(visit.ip)}</code>` : "unknown";

  if (visit.pages.length > 1) {
    const trail = visit.pages.slice(-8).map(escapeHtml).join(" → ");
    return [
      `Opened <b>${escapeHtml(page)}</b> · page ${visit.pages.length}`,
      `${escapeHtml(place)} · ${escapeHtml(visit.os)} · ${ip}`,
      visit.pages.length > 8 ? `… → ${trail}` : trail,
    ].join("\n");
  }

  const time = new Date().toLocaleString("en-GB", { timeZone: "Africa/Accra", dateStyle: "medium", timeStyle: "short" });
  const seen = visit.lastSeen
    ? `Returning, last here ${new Date(visit.lastSeen).toLocaleDateString("en-GB", { timeZone: "Africa/Accra", dateStyle: "medium" })}`
    : "First visit from this device";
  const row = (label: string, value: string | null) => (value ? `${label}: ${escapeHtml(value)}` : null);
  return [
    `<b>${visit.lastSeen ? "Returning visitor" : "New visitor"}</b>`,
    `Page: <b>${escapeHtml(page)}</b>`,
    row("Came from", visit.source),
    row("Location", place),
    `IP: ${ip}`,
    row("Device", [visit.device, visit.os, visit.browser, visit.screen].filter(Boolean).join(" · ")),
    row("Language", visit.language),
    row("History", seen),
    row("Time", `${time} (Accra)`),
    `<a href="${escapeHtml(SITE_URL)}/admin/visits">All visits</a>`,
  ]
    .filter(Boolean)
    .join("\n");
}

export async function sendFormTelegramAlert(alert: FormAlertInput): Promise<TelegramSendResult> {
  return sendTelegramMessage(formatFormAlertHtml(alert));
}

/** Only a visitor's first page makes a sound. */
export async function sendVisitTelegramAlert(visit: VisitAlertInput): Promise<TelegramSendResult> {
  return sendTelegramMessage(formatVisitAlertHtml(visit), { silent: visit.pages.length > 1 });
}
