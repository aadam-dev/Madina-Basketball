/**
 * Set up Madina's Telegram bot. Run from the project folder.
 *
 *   node scripts/telegram-setup.mjs setup
 *       Paste the BotFather token once (hidden). Finds your chat, saves the
 *       values to .env.local and Vercel production, sets the command menu and
 *       sends a test message.
 *   node --env-file=.env.local scripts/telegram-setup.mjs webhook
 *       After the site is deployed: lets the bot answer commands.
 *   node --env-file=.env.local scripts/telegram-setup.mjs test
 *       Sends a test alert.
 *
 * The token is never printed or passed as a command-line argument.
 */

import { spawnSync } from "node:child_process";
import { randomBytes } from "node:crypto";
import { chmodSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import { createInterface } from "node:readline";
import { Writable } from "node:stream";

const ENV_FILE = ".env.local";
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://madinabball.vercel.app").replace(/\/$/, "");
// The Scout bot belongs to another project; never change its webhook or menu from here.
const OTHER_BOTS = ["makosascout_bot"];

// Keep in step with lib/telegram/commands.ts.
const COMMANDS = [
  { command: "queue", description: "New sign-ups, bookings and messages waiting" },
  { command: "kids", description: "Kids training form link to send parents" },
  { command: "register", description: "Player sign-up link" },
  { command: "visits", description: "Site visits today" },
  { command: "ping", description: "Check the bot is online" },
  { command: "help", description: "Show what this bot can do" },
];

async function api(token, method, body = {}) {
  let data;
  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    data = await response.json();
  } catch {
    // Do not surface the raw error: it can contain the URL, which holds the token.
    throw new Error("Could not reach Telegram. Check your internet connection and try again.");
  }
  if (!data.ok) throw new Error(`Telegram ${method}: ${data.description || "failed"}`);
  return data.result;
}

function ask(question, { hidden = false } = {}) {
  return new Promise((resolve) => {
    process.stdout.write(question);
    const output = hidden ? new Writable({ write: (_chunk, _encoding, done) => done() }) : process.stdout;
    const rl = createInterface({ input: process.stdin, output, terminal: hidden });
    let answered = false;
    rl.on("SIGINT", () => {
      process.stdout.write("\nCancelled.\n");
      process.exit(130);
    });
    rl.on("close", () => {
      if (!answered) {
        process.stdout.write("\nCancelled.\n");
        process.exit(130);
      }
    });
    rl.question("", (answer) => {
      answered = true;
      rl.close();
      if (hidden) process.stdout.write("\n");
      resolve(answer.trim());
    });
  });
}

async function madinaBot(token) {
  const bot = await api(token, "getMe");
  if (OTHER_BOTS.includes(bot.username.toLowerCase())) {
    throw new Error(`That token is for @${bot.username} (Scout). Use the token of the new Madina bot.`);
  }
  return bot;
}

function saveLocal(values) {
  let text = existsSync(ENV_FILE) ? readFileSync(ENV_FILE, "utf8") : "";
  for (const [name, value] of Object.entries(values)) {
    const others = text.split("\n").filter((line) => !line.startsWith(`${name}=`));
    while (others.length && others[others.length - 1] === "") others.pop();
    text = `${[...others, `${name}=${value}`].join("\n")}\n`;
  }
  writeFileSync(ENV_FILE, text, { mode: 0o600 });
  chmodSync(ENV_FILE, 0o600);
}

/** The value goes in on stdin, so it never shows in the process list. */
function saveVercel(name, value) {
  const result = spawnSync("vercel", ["env", "add", name, "production", "--force"], {
    input: value,
    encoding: "utf8",
    timeout: 90_000,
  });
  return result.status === 0;
}

async function findChat(token, username) {
  console.log(`\nIn Telegram, open https://t.me/${username} and press Start.`);
  console.log("For a staff group instead: add the bot to the group, then send /help there.");
  console.log("Waiting for up to 5 minutes...");
  const declined = new Set();
  const deadline = Date.now() + 5 * 60_000;
  let offset = 0;
  while (Date.now() < deadline) {
    const updates = await api(token, "getUpdates", { offset, timeout: 20, allowed_updates: ["message", "my_chat_member"] });
    for (const update of updates) {
      offset = update.update_id + 1;
      const chat = update.message?.chat || update.my_chat_member?.chat;
      if (!chat || declined.has(chat.id)) continue;
      const label = chat.title || [chat.first_name, chat.last_name].filter(Boolean).join(" ") || chat.username || "unnamed";
      const answer = await ask(`Send alerts to "${label}" (${chat.type})? [y/n] `);
      if (/^y/i.test(answer)) {
        await api(token, "getUpdates", { offset, timeout: 0 });
        return String(chat.id);
      }
      declined.add(chat.id);
      console.log("Skipped. Still waiting...");
    }
  }
  throw new Error("No chat chosen. Run setup again when you are ready.");
}

async function setup() {
  if (!process.stdin.isTTY) throw new Error("Run this in a terminal so the token can be typed privately.");
  if (!existsSync("package.json")) throw new Error("Run this from the project folder.");

  const token = await ask("Paste the token from BotFather (it stays hidden), then press Enter: ", { hidden: true });
  if (!/^\d+:[\w-]{30,}$/.test(token)) throw new Error("That does not look like a bot token. Copy the whole line from BotFather.");
  const bot = await madinaBot(token);
  console.log(`Connected to @${bot.username}`);

  await api(token, "deleteWebhook");
  const chatId = await findChat(token, bot.username);

  await api(token, "setMyCommands", { commands: COMMANDS });
  await sendTest(token, [chatId]);

  const values = {
    TELEGRAM_BOT_TOKEN: token,
    TELEGRAM_CHAT_ID: chatId,
    TELEGRAM_WEBHOOK_SECRET: randomBytes(32).toString("hex"),
  };
  saveLocal(values);
  console.log(`Saved to ${ENV_FILE}`);

  const failed = Object.entries(values).filter(([name, value]) => {
    process.stdout.write(`Saving ${name} to Vercel... `);
    const ok = saveVercel(name, value);
    console.log(ok ? "done" : "failed");
    return !ok;
  });
  if (failed.length) {
    console.log(`\nAdd these in Vercel by hand (Settings > Environment Variables > Production), copying from ${ENV_FILE}:`);
    for (const [name] of failed) console.log(`  ${name}`);
    process.exitCode = 1;
    return;
  }
  console.log("\nAll set. Next: deploy the site, then run the webhook step so the bot answers commands.");
}

async function sendTest(token, chatIds) {
  for (const chat_id of chatIds) {
    await api(token, "sendMessage", {
      chat_id,
      text: "<b>Madina Court is connected</b>\nNew sign-ups, bookings and messages will show up here.",
      parse_mode: "HTML",
    });
  }
  console.log("Test message sent. Check Telegram.");
}

async function webhook(token) {
  const bot = await madinaBot(token);
  const secret = process.env.TELEGRAM_WEBHOOK_SECRET?.trim();
  if (!secret) throw new Error("TELEGRAM_WEBHOOK_SECRET is missing. Run setup first.");
  const url = `${SITE_URL}/api/telegram/webhook`;
  // Confirms the deployed site has the route and the same secret before pointing the bot at it.
  const probe = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-telegram-bot-api-secret-token": secret },
    body: "{}",
  });
  if (!probe.ok) throw new Error(`The live site is not ready (status ${probe.status}). Deploy it, then try again.`);
  await api(token, "setWebhook", { url, secret_token: secret, allowed_updates: ["message"] });
  console.log(`@${bot.username} now answers commands through ${url}`);
}

function envToken() {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  if (!token) throw new Error("TELEGRAM_BOT_TOKEN is missing. Run setup first.");
  return token;
}

async function main() {
  const command = process.argv[2];
  if (command === "setup") return setup();
  if (command === "webhook") return webhook(envToken());
  if (command === "test") {
    const ids = (process.env.TELEGRAM_CHAT_ID || "").split(",").map((id) => id.trim()).filter(Boolean);
    if (!ids.length) throw new Error("TELEGRAM_CHAT_ID is missing. Run setup first.");
    return sendTest(envToken(), ids);
  }
  console.log("Usage: node scripts/telegram-setup.mjs setup | webhook | test");
  process.exitCode = 1;
}

main().catch((error) => {
  console.error(`\n${error.message}`);
  process.exit(1);
});
