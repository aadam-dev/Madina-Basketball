/** Commands for Madina's own Telegram bot. Keep in step with scripts/telegram-setup.mjs. */

export type TelegramCommand = {
  command: string;
  description: string;
};

export const TELEGRAM_COMMANDS: TelegramCommand[] = [
  { command: "queue", description: "New sign-ups, bookings and messages waiting" },
  { command: "kids", description: "Kids training form link to send parents" },
  { command: "register", description: "Player sign-up link" },
  { command: "visits", description: "Site visits today" },
  { command: "ping", description: "Check the bot is online" },
  { command: "help", description: "Show what this bot can do" },
];

export function helpMessageHtml() {
  return [
    "<b>Madina Court</b>",
    "Alerts arrive here when someone signs up, books the court or sends a message.",
    "",
    ...TELEGRAM_COMMANDS.map((item) => `/${item.command} — ${item.description}`),
  ].join("\n");
}
