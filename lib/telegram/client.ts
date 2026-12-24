/**
 * Low-level Telegram Bot API client for Madina ops.
 *
 * Used by form/visit alerts today. Safe to extend for other bot features
 * (webhooks, commands, scheduled digests) without touching notify wiring.
 *
 * Env:
 *   TELEGRAM_BOT_TOKEN  — from @BotFather
 *   TELEGRAM_CHAT_ID    — your user or staff group (comma-separated for several)
 */

const API_TIMEOUT_MS = 5000;

export type TelegramSendResult = {
  ok: boolean;
  skipped?: boolean;
  reason?: string;
  messageId?: number;
};

function token() {
  return process.env.TELEGRAM_BOT_TOKEN?.trim() || "";
}

export function telegramConfigured() {
  return Boolean(token() && telegramChatIds().length);
}

export function telegramChatIds(): string[] {
  const raw = process.env.TELEGRAM_CHAT_ID?.trim() || "";
  if (!raw) return [];
  return raw
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean);
}

export function isAllowedTelegramChat(chatId: string | number) {
  const allowed = telegramChatIds();
  if (!allowed.length) return false;
  return allowed.includes(String(chatId));
}

async function withTimeout<T>(work: Promise<T>, ms = API_TIMEOUT_MS): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error("Telegram request timed out")), ms);
  });
  try {
    return await Promise.race([work, timeout]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

export async function telegramApi<T = unknown>(
  method: string,
  body?: Record<string, unknown>
): Promise<T> {
  const botToken = token();
  if (!botToken) throw new Error("TELEGRAM_BOT_TOKEN is not set");

  const response = await withTimeout(
    fetch(`https://api.telegram.org/bot${botToken}/${method}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body ?? {}),
    })
  );

  const data = (await response.json()) as { ok: boolean; description?: string; result?: T };
  if (!response.ok || !data.ok) {
    throw new Error(data.description || `Telegram ${method} failed (${response.status})`);
  }
  return data.result as T;
}

/** Escape text for Telegram HTML parse_mode. */
export function escapeHtml(text: string) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function sendTelegramMessage(
  text: string,
  options?: {
    chatId?: string | number;
    parseMode?: "HTML" | "MarkdownV2";
    disablePreview?: boolean;
    /** Deliver without a sound. */
    silent?: boolean;
  }
): Promise<TelegramSendResult> {
  const botToken = token();
  if (!botToken) return { ok: false, skipped: true, reason: "TELEGRAM_BOT_TOKEN is not set" };

  const targets = options?.chatId != null ? [String(options.chatId)] : telegramChatIds();
  if (!targets.length) {
    return { ok: false, skipped: true, reason: "TELEGRAM_CHAT_ID is not set" };
  }

  let lastId: number | undefined;
  for (const chatId of targets) {
    const result = await telegramApi<{ message_id: number }>("sendMessage", {
      chat_id: chatId,
      text,
      parse_mode: options?.parseMode ?? "HTML",
      disable_web_page_preview: options?.disablePreview ?? true,
      disable_notification: options?.silent ?? false,
    });
    lastId = result.message_id;
  }

  return { ok: true, messageId: lastId };
}
