"use client";

/**
 * MediaGrid: the site's one gallery. Takes clips and photos in any mix, lays
 * them out in rows that keep each item's real shape (most footage is portrait
 * phone video), and opens them in a shared full-screen viewer.
 *
 * Clips only cost a poster image until someone hovers, scrolls to an
 * `autoPreview` grid, or presses play.
 */

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { clipPoster, clipPreview, type Clip, type Photo } from "@/lib/media";
import MediaViewer from "./MediaViewer";

export type MediaItem = Clip | Photo;

export const isClip = (item: MediaItem): item is Clip => "slug" in item;

const ratioOf = (item: MediaItem) =>
  isClip(item) ? (item.wide ? 16 / 9 : 9 / 16) : item.width / item.height;

interface MediaGridProps {
  items: MediaItem[];
  /** Equal columns instead of justified rows. For same-shape sets of six. */
  even?: boolean;
  /** Loop silent previews while on screen, rather than only on hover. */
  autoPreview?: boolean;
}

export default function MediaGrid({ items, even = false, autoPreview = false }: MediaGridProps) {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);

  return (
    <>
      <div
        className={
          even
            ? "grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-6"
            : "flex flex-wrap gap-2 [--row:230px] sm:gap-3 sm:[--row:300px] lg:[--row:340px]"
        }
      >
        {items.map((item, i) => {
          const ratio = ratioOf(item);
          return (
            <Tile
              key={isClip(item) ? item.slug : item.src}
              item={item}
              autoPreview={autoPreview}
              onOpen={() => setOpen(i)}
              style={
                // Grow is scaled up because a row whose total is under 1 never fills.
                even
                  ? { aspectRatio: ratio }
                  : { aspectRatio: ratio, flex: `${ratio * 100} 1 calc(var(--row) * ${ratio})` }
              }
            />
          );
        })}
        {/* Soaks up the last row's slack so its items keep their size. */}
        {!even && <span aria-hidden className="h-0 grow-[1000]" />}
      </div>
      {open !== null && <MediaViewer items={items} index={open} onIndex={setOpen} onClose={close} />}
    </>
  );
}

function Tile({
  item,
  autoPreview,
  onOpen,
  style,
}: {
  item: MediaItem;
  autoPreview: boolean;
  onOpen: () => void;
  style: React.CSSProperties;
}) {
  const { t, locale } = useI18n();
  const ref = useRef<HTMLButtonElement>(null);
  const [preview, setPreview] = useState(false);
  const clip = isClip(item);
  const title = clip ? item.title[locale] : item.alt[locale];

  useEffect(() => {
    if (!clip || !autoPreview || !ref.current || !previewsAllowed()) return;
    const observer = new IntersectionObserver(([entry]) => setPreview(entry.isIntersecting), {
      threshold: 0.4,
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [clip, autoPreview]);

  const hover = (on: boolean) => (e: React.PointerEvent) => {
    if (clip && !autoPreview && e.pointerType === "mouse" && previewsAllowed()) setPreview(on);
  };

  return (
    <button
      ref={ref}
      type="button"
      onClick={onOpen}
      onPointerEnter={hover(true)}
      onPointerLeave={hover(false)}
      aria-label={(clip ? t.media.openClip : t.media.openPhoto).replace("{title}", title)}
      style={style}
      className="group relative min-w-0 max-w-full overflow-hidden rounded-xl bg-[#141414] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff6b35]"
    >
      <Image
        src={clip ? clipPoster(item.slug) : item.src}
        alt=""
        fill
        // Posters are already small files; only photos need resizing.
        unoptimized={clip}
        sizes={ratioOf(item) < 1 ? "(max-width: 640px) 50vw, 300px" : "(max-width: 640px) 100vw, 560px"}
        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
      />
      {clip && preview && (
        <video
          src={clipPreview(item.slug)}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      {clip && (
        <>
          <span className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/85 to-transparent" />
          <span className="absolute inset-x-0 bottom-0 flex items-end gap-2.5 p-3 sm:p-4">
            <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-[#ff6b35] text-white">
              <Play className="ml-0.5 h-3.5 w-3.5" fill="currentColor" />
            </span>
            <span className="min-w-0 text-sm font-bold leading-tight text-white">{title}</span>
          </span>
        </>
      )}
    </button>
  );
}

/** Previews are decoration: skip them for reduced motion and data saver. */
function previewsAllowed() {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return !connection?.saveData && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
