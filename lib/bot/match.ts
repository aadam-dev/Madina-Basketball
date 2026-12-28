import { BOT_INTENTS, type BotIntent, type BotLocale } from "./knowledge";

/** Lowercase, strip accents and punctuation, collapse whitespace. */
export function normalize(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // combining accents
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Whole-word (or phrase) presence of `needle` within already-normalized `haystack`. */
function containsPhrase(haystack: string, needle: string): boolean {
  if (!needle) return false;
  const h = ` ${haystack} `;
  return h.includes(` ${needle} `);
}

export interface MatchResult {
  intent: BotIntent;
  score: number;
}

/**
 * Score every intent against the query and return the best, or null when no
 * intent clears the confidence threshold (the caller then escalates).
 * A keyword match is weighted by how many words it has, so a specific phrase
 * ("sign up", "where is the court") outranks a single generic word.
 */
export function matchIntent(rawQuery: string, locale: BotLocale): MatchResult | null {
  const query = normalize(rawQuery);
  if (query.length < 2) return null;

  let best: MatchResult | null = null;

  for (const intent of BOT_INTENTS) {
    const keywords = intent.keywords[locale] ?? [];
    // Match against the active locale first; fall back to the other locale's
    // keywords too, so an English word typed on the French site still lands.
    const otherLocale: BotLocale = locale === "en" ? "fr" : "en";
    const allKeywords = [...keywords, ...(intent.keywords[otherLocale] ?? [])];

    let score = 0;
    for (const kw of allKeywords) {
      const nk = normalize(kw);
      if (!nk) continue;
      if (containsPhrase(query, nk)) {
        const words = nk.split(" ").length;
        score += words * words; // phrases weigh more than single words
      }
    }

    if (score > 0 && (!best || score > best.score)) {
      best = { intent, score };
    }
  }

  // A single generic single-word hit (score 1) is weak but still useful;
  // keep the threshold at 1 so we answer when we plausibly can, and only
  // escalate when nothing matches at all.
  return best;
}

const GREETING_RE = /\b(hi|hello|hey|yo|good (morning|afternoon|evening)|salut|bonjour|bonsoir|coucou|hola)\b/i;
const THANKS_RE = /\b(thanks|thank you|thx|cheers|merci|thank u)\b/i;
const BYE_RE = /\b(bye|goodbye|see you|au revoir|a bientot|ciao)\b/i;

export type SmallTalk = "greeting" | "thanks" | "bye" | null;

export function detectSmallTalk(rawQuery: string): SmallTalk {
  const q = normalize(rawQuery);
  if (THANKS_RE.test(q)) return "thanks";
  if (BYE_RE.test(q)) return "bye";
  if (GREETING_RE.test(q)) return "greeting";
  return null;
}
