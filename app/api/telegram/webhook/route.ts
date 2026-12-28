import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";
import {
  escapeHtml,
  helpMessageHtml,
  isAllowedTelegramChat,
  sendTelegramMessage,
} from "@/lib/telegram";

export const runtime = "nodejs";

/** Answers commands sent to Madina's own Telegram bot. Setup: TELEGRAM.md */

type TelegramUpdate = {
  update_id?: number;
  message?: {
    message_id: number;
    text?: string;
    chat: { id: number; type: string; title?: string; username?: string };
    from?: { id: number; username?: string; first_name?: string };
  };
};

function siteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL || "https://madinabball.vercel.app";
}

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

function parseCommand(text: string) {
  const trimmed = text.trim();
  if (!trimmed.startsWith("/")) return null;
  const [raw] = trimmed.split(/\s+/);
  const command = raw.split("@")[0].slice(1).toLowerCase();
  return command || null;
}

function authorized(request: NextRequest) {
  const secret = process.env.TELEGRAM_WEBHOOK_SECRET?.trim();
  if (!secret) return false;
  return request.headers.get("x-telegram-bot-api-secret-token") === secret;
}

async function reply(chatId: number, html: string) {
  await sendTelegramMessage(html, { chatId, parseMode: "HTML" });
}

async function handleQueue(chatId: number) {
  const [regs, kids, bookings, messages, join, support] = await Promise.all([
    supabaseAdmin.from("player_registrations").select("id", { count: "exact", head: true }).eq("status", "new"),
    supabaseAdmin.from("kids_enrollments").select("id", { count: "exact", head: true }).eq("status", "new"),
    supabaseAdmin.from("court_bookings").select("id", { count: "exact", head: true }).eq("status", "requested"),
    supabaseAdmin.from("contact_messages").select("id", { count: "exact", head: true }).eq("status", "open"),
    supabaseAdmin.from("role_applications").select("id", { count: "exact", head: true }).eq("status", "new"),
    supabaseAdmin.from("support_offers").select("id", { count: "exact", head: true }).eq("status", "new"),
  ]);

  const lines = [
    "<b>Madina admin queue</b>",
    `Registrations: <b>${regs.count ?? 0}</b>`,
    `Kids training: <b>${kids.count ?? 0}</b>`,
    `Bookings: <b>${bookings.count ?? 0}</b>`,
    `Messages: <b>${messages.count ?? 0}</b>`,
    `Join apps: <b>${join.count ?? 0}</b>`,
    `Support: <b>${support.count ?? 0}</b>`,
    "",
    `<a href="${escapeHtml(siteUrl())}/admin">Open admin</a>`,
  ];
  await reply(chatId, lines.join("\n"));
}

async function handleVisits(chatId: number) {
  const today = todayIso();
  const { count } = await supabaseAdmin
    .from("site_visits")
    .select("id", { count: "exact", head: true })
    .gte("created_at", `${today}T00:00:00.000Z`);

  const { data: rows } = await supabaseAdmin
    .from("site_visits")
    .select("path")
    .gte("created_at", `${today}T00:00:00.000Z`)
    .limit(500);

  const tallies = new Map<string, number>();
  for (const row of rows || []) {
    const path = row.path || "/";
    tallies.set(path, (tallies.get(path) || 0) + 1);
  }
  const top = [...tallies.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([path, n]) => `• <code>${escapeHtml(path)}</code> — ${n}`)
    .join("\n");

  await reply(
    chatId,
    [
      `<b>Madina visits today</b> · ${count ?? 0}`,
      top || "No pages yet.",
      "",
      `<a href="${escapeHtml(siteUrl())}/admin/visits">Open visits</a>`,
    ].join("\n")
  );
}

async function handleHelp(chatId: number) {
  const linked = isAllowedTelegramChat(chatId);
  await reply(
    chatId,
    linked
      ? helpMessageHtml()
      : `<b>Madina Court</b>\nThis is the staff bot for the court. Visit the site: ${escapeHtml(siteUrl())}`
  );
}

async function sendLink(chatId: number, title: string, path: string, note: string) {
  const url = escapeHtml(`${siteUrl()}${path}`);
  await reply(chatId, [`<b>${title}</b>`, url, note].join("\n"));
}

export async function POST(request: NextRequest) {
  if (!authorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let update: TelegramUpdate;
  try {
    update = (await request.json()) as TelegramUpdate;
  } catch {
    return NextResponse.json({ ok: true });
  }

  const message = update.message;
  const text = message?.text?.trim();
  const chatId = message?.chat?.id;
  if (!message || !text || chatId == null) {
    return NextResponse.json({ ok: true });
  }

  const command = parseCommand(text);
  if (!command) return NextResponse.json({ ok: true });

  try {
    if (command === "start" || command === "help") {
      await handleHelp(chatId);
      return NextResponse.json({ ok: true });
    }
    // Everything else is for the staff chat only.
    if (!isAllowedTelegramChat(chatId)) return NextResponse.json({ ok: true });

    switch (command) {
      case "ping":
        await reply(chatId, "Madina Court bot is online.");
        break;
      case "queue":
        await handleQueue(chatId);
        break;
      case "visits":
        await handleVisits(chatId);
        break;
      case "kids":
        await sendLink(chatId, "Kids training", "/kids", "Share this with parents and guardians.");
        break;
      case "register":
        await sendLink(chatId, "Player registration", "/register", "Share this with players.");
        break;
      default:
        await reply(chatId, "I don't know that one. Try /help");
    }
  } catch (error) {
    const detail = error instanceof Error ? error.message : "Command failed";
    console.error("telegram webhook command failed", detail);
    try {
      if (isAllowedTelegramChat(chatId)) await reply(chatId, `Could not run that command.\n<code>${escapeHtml(detail.slice(0, 180))}</code>`);
    } catch {
      /* ignore */
    }
  }

  return NextResponse.json({ ok: true });
}
