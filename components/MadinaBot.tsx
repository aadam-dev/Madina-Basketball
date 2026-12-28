"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import { MessageCircle, X, Send, RotateCcw, ArrowUpRight } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import {
  BOT_SUGGESTIONS,
  WHATSAPP_NUMBER,
  intentById,
  type BotLink,
  type BotLocale,
} from "@/lib/bot/knowledge";
import { matchIntent, detectSmallTalk } from "@/lib/bot/match";

type Msg = {
  id: number;
  role: "bot" | "user";
  text: string;
  links?: BotLink[];
  escalate?: boolean;
  escalateQuery?: string;
};

const CHIP_LABELS: Record<string, { en: string; fr: string }> = {
  register: { en: "How do I register?", fr: "Comment m'inscrire ?" },
  training: { en: "Training sessions", fr: "Les entraînements" },
  book: { en: "Book the court", fr: "Réserver le terrain" },
  location: { en: "Where is the court?", fr: "Où est le terrain ?" },
  kids: { en: "Kids program", fr: "Programme enfants" },
  transparency: { en: "Where did funds go?", fr: "Où sont passés les fonds ?" },
};

function waUrl(prefill: string, query: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(prefill + query)}`;
}

export default function MadinaBot() {
  const { t, locale } = useI18n();
  const tb = t.bot;
  const loc = (locale as BotLocale) ?? "en";

  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);

  const idRef = useRef(1);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const typingTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const nextId = () => idRef.current++;

  const seedGreeting = useCallback(() => {
    setMessages([{ id: nextId(), role: "bot", text: tb.greeting }]);
  }, [tb.greeting]);

  // Seed the greeting the first time the panel opens.
  useEffect(() => {
    if (open && messages.length === 0) seedGreeting();
  }, [open, messages.length, seedGreeting]);

  // Auto-scroll to the newest message.
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  // Focus the input when opening; Escape closes.
  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => inputRef.current?.focus(), 250);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => () => { if (typingTimer.current) clearTimeout(typingTimer.current); }, []);

  const pushBot = useCallback((msg: Omit<Msg, "id" | "role">) => {
    setTyping(true);
    typingTimer.current = setTimeout(() => {
      setTyping(false);
      setMessages((prev) => [...prev, { id: nextId(), role: "bot", ...msg }]);
    }, 480);
  }, []);

  const answer = useCallback(
    (userText: string) => {
      const small = detectSmallTalk(userText);
      if (small === "greeting") return pushBot({ text: tb.greetingReply });
      if (small === "thanks") return pushBot({ text: tb.thanksReply });
      if (small === "bye") return pushBot({ text: tb.byeReply });

      const match = matchIntent(userText, loc);
      if (match) {
        pushBot({ text: match.intent.answer[loc], links: match.intent.links });
      } else {
        pushBot({ text: tb.escalate, escalate: true, escalateQuery: userText });
      }
    },
    [loc, pushBot, tb.greetingReply, tb.thanksReply, tb.byeReply, tb.escalate],
  );

  const send = useCallback(
    (text: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;
      setMessages((prev) => [...prev, { id: nextId(), role: "user", text: trimmed }]);
      setInput("");
      answer(trimmed);
    },
    [answer],
  );

  const sendChip = useCallback(
    (intentId: string) => {
      const intent = intentById(intentId);
      const label = CHIP_LABELS[intentId]?.[loc] ?? intentId;
      setMessages((prev) => [...prev, { id: nextId(), role: "user", text: label }]);
      if (intent) pushBot({ text: intent.answer[loc], links: intent.links });
      else answer(label);
    },
    [loc, pushBot, answer],
  );

  const restart = () => {
    if (typingTimer.current) clearTimeout(typingTimer.current);
    setTyping(false);
    seedGreeting();
  };

  const showChips = messages.length <= 1 && !typing;

  return (
    <>
      {/* Launcher */}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={tb.launcher}
        aria-expanded={open}
        className={`fixed bottom-6 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#ff6b35] text-white shadow-lg shadow-[#ff6b35]/30 transition-transform duration-300 hover:scale-110 active:scale-95 motion-reduce:transition-none ${
          open ? "scale-0 opacity-0 pointer-events-none" : "scale-100 opacity-100"
        }`}
      >
        <MessageCircle className="h-6 w-6" fill="currentColor" />
        <span className="absolute right-0 top-0 h-3 w-3 rounded-full bg-emerald-400 ring-2 ring-[#0a0a0a]" />
      </button>

      {/* Panel */}
      <div
        role="dialog"
        aria-label={tb.title}
        aria-hidden={!open}
        className={`fixed z-50 flex flex-col overflow-hidden border border-white/10 bg-[#0c0c0c] text-white shadow-2xl transition-all duration-300 motion-reduce:transition-none
          inset-x-0 bottom-0 h-[86vh] rounded-t-3xl
          sm:inset-x-auto sm:bottom-6 sm:right-5 sm:h-[560px] sm:max-h-[calc(100vh-3rem)] sm:w-[380px] sm:rounded-3xl
          ${open ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}
      >
        {/* Header */}
        <div className="relative flex items-center gap-3 border-b border-white/8 bg-gradient-to-br from-[#ff6b35] to-[#e5551f] px-4 py-3.5">
          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm">
            <MessageCircle className="h-5 w-5 text-white" fill="currentColor" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-black uppercase tracking-tight leading-none">{tb.title}</p>
            <p className="mt-1 flex items-center gap-1.5 text-[0.7rem] text-white/85">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
              {tb.online} · {tb.subtitle}
            </p>
          </div>
          <button
            onClick={restart}
            aria-label={tb.restart}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-white/80 transition-colors hover:bg-white/15 hover:text-white"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
          <button
            onClick={() => setOpen(false)}
            aria-label="Close"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-white/80 transition-colors hover:bg-white/15 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Messages */}
        <div ref={scrollRef} data-lenis-prevent className="flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-4">
          {messages.map((m) => (
            <div key={m.id} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
              <div
                className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                  m.role === "user"
                    ? "rounded-br-md bg-[#ff6b35] text-white"
                    : "rounded-bl-md border border-white/8 bg-white/[0.04] text-white/85"
                }`}
              >
                <p className="whitespace-pre-wrap">{m.text}</p>

                {m.links && m.links.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {m.links.map((l) =>
                      l.external ? (
                        <a
                          key={l.href}
                          href={l.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg border border-[#ff6b35]/40 bg-[#ff6b35]/10 px-2.5 py-1 text-xs font-bold text-[#ff6b35] transition-colors hover:bg-[#ff6b35]/20"
                        >
                          {l.label[loc]} <ArrowUpRight className="h-3 w-3" />
                        </a>
                      ) : (
                        <Link
                          key={l.href}
                          href={l.href}
                          onClick={() => setOpen(false)}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#ff6b35]/40 bg-[#ff6b35]/10 px-2.5 py-1 text-xs font-bold text-[#ff6b35] transition-colors hover:bg-[#ff6b35]/20"
                        >
                          {l.label[loc]} <ArrowUpRight className="h-3 w-3" />
                        </Link>
                      ),
                    )}
                  </div>
                )}

                {m.escalate && (
                  <a
                    href={waUrl(tb.whatsappPrefill, m.escalateQuery ?? "")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg bg-[#25d366] px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#20bd5a]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" fill="currentColor" /> {tb.whatsappCta}
                  </a>
                )}
              </div>
            </div>
          ))}

          {typing && (
            <div className="flex justify-start">
              <div className="flex items-center gap-1 rounded-2xl rounded-bl-md border border-white/8 bg-white/[0.04] px-3.5 py-3">
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/50 [animation-delay:-0.3s]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/50 [animation-delay:-0.15s]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/50" />
              </div>
            </div>
          )}

          {/* Quick-reply chips */}
          {showChips && (
            <div className="pt-1">
              <p className="mb-2 px-1 text-[0.68rem] font-bold uppercase tracking-widest text-white/35">
                {tb.suggestionsLabel}
              </p>
              <div className="flex flex-wrap gap-2">
                {BOT_SUGGESTIONS.map((id) => (
                  <button
                    key={id}
                    onClick={() => sendChip(id)}
                    className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-white/75 transition-colors hover:border-[#ff6b35]/50 hover:bg-[#ff6b35]/10 hover:text-white"
                  >
                    {CHIP_LABELS[id]?.[loc] ?? id}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="flex items-center gap-2 border-t border-white/8 bg-[#0c0c0c] px-3 py-3"
        >
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={tb.placeholder}
            aria-label={tb.placeholder}
            enterKeyHint="send"
            className="min-w-0 flex-1 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#ff6b35]/50 focus:outline-none focus:ring-1 focus:ring-[#ff6b35]/40"
          />
          <button
            type="submit"
            aria-label={tb.send}
            disabled={!input.trim()}
            className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-[#ff6b35] text-white transition-all hover:bg-[#e5551f] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </>
  );
}
