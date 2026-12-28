"use client";

/** Full-screen viewer for MediaGrid: plays clips with sound, shows photos whole. */

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { clipPoster, clipSrc } from "@/lib/media";
import { isClip, type MediaItem } from "./MediaGrid";

interface MediaViewerProps {
  items: MediaItem[];
  index: number;
  onIndex: (index: number) => void;
  onClose: () => void;
}

const CONTROL =
  "flex h-11 w-11 items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-[#ff6b35] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b35]";

export default function MediaViewer({ items, index, onIndex, onClose }: MediaViewerProps) {
  const { t, locale } = useI18n();
  const panel = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const item = items[index];
  const title = isClip(item) ? item.title[locale] : item.alt[locale];

  // Lock the page and hand focus back to the tile afterwards.
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      opener?.focus();
    };
  }, []);

  useEffect(() => {
    const step = (dir: number) => onIndex((index + dir + items.length) % items.length);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      // Arrow keys seek when the video itself has focus.
      const onVideo = (e.target as HTMLElement).tagName === "VIDEO";
      if (e.key === "ArrowLeft" && !onVideo) step(-1);
      if (e.key === "ArrowRight" && !onVideo) step(1);
      if (e.key === "Tab" && panel.current) {
        const stops = panel.current.querySelectorAll<HTMLElement>("button, video");
        const first = stops[0];
        const last = stops[stops.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, items.length, onIndex, onClose]);

  return createPortal(
    <div
      ref={panel}
      role="dialog"
      aria-modal="true"
      aria-label={title}
      data-lenis-prevent
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="fixed inset-0 z-[65] flex flex-col items-center justify-center gap-4 bg-black/95 px-4 py-16 sm:px-20"
    >
      <button ref={closeButton} type="button" onClick={onClose} aria-label={t.media.lbClose} className={`${CONTROL} absolute right-3 top-3 z-10`}>
        <X className="h-5 w-5" />
      </button>

      {isClip(item) ? (
        <video
          key={item.slug}
          src={clipSrc(item.slug)}
          poster={clipPoster(item.slug)}
          controls
          autoPlay
          playsInline
          className="min-h-0 max-w-full flex-initial rounded-xl bg-black"
          style={{ aspectRatio: item.wide ? "16 / 9" : "9 / 16", height: item.wide ? undefined : "100%", width: item.wide ? "min(100%, 1100px)" : undefined }}
        />
      ) : (
        <Image
          key={item.src}
          src={item.src}
          alt={title}
          width={item.width}
          height={item.height}
          sizes="100vw"
          className="h-auto max-h-full min-h-0 w-auto max-w-full rounded-xl object-contain"
        />
      )}

      <p className="flex-none text-center text-sm text-white/75">
        {title}
        <span className="ml-3 tabular-nums text-white/50">{index + 1} / {items.length}</span>
      </p>

      {items.length > 1 && (
        <>
          <button type="button" onClick={() => onIndex((index - 1 + items.length) % items.length)} aria-label={t.media.lbPrev} className={`${CONTROL} absolute bottom-3 left-3 sm:bottom-auto sm:left-4 sm:top-1/2 sm:-translate-y-1/2`}>
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button type="button" onClick={() => onIndex((index + 1) % items.length)} aria-label={t.media.lbNext} className={`${CONTROL} absolute bottom-3 right-3 sm:bottom-auto sm:right-4 sm:top-1/2 sm:-translate-y-1/2`}>
            <ChevronRight className="h-6 w-6" />
          </button>
        </>
      )}
    </div>,
    document.body,
  );
}
