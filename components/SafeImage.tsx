/**
 * SafeImage
 *
 * next/image wrapper that fails gracefully. It catches two failure modes:
 *  - a request error (404 etc.) via onError, and
 *  - a file that returns 200 but can't decode (e.g. a truncated upload),
 *    which it detects by a decoded naturalWidth of 0 on load.
 * In either case it shows a branded dark placeholder instead of a broken
 * image, and it self-heals once a valid file is in place.
 *
 * @component
 */

"use client";

import { useState } from "react";
import Image from "next/image";
import { ImageOff } from "lucide-react";

interface SafeImageProps {
  src: string | null | undefined;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
  priority?: boolean;
  className?: string;
  /** Extra classes for the fallback wrapper (e.g. rounding to match the slot). */
  fallbackClassName?: string;
  placeholderSize?: "sm" | "md" | "lg";
}

const iconSize = { sm: "w-6 h-6", md: "w-8 h-8", lg: "w-10 h-10" } as const;

export default function SafeImage({
  src,
  alt,
  fill = false,
  width,
  height,
  sizes,
  priority,
  className = "",
  fallbackClassName = "",
  placeholderSize = "md",
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex items-center justify-center bg-[#141414] ${fill ? "absolute inset-0" : "h-full w-full"} ${fallbackClassName}`}
        aria-label={alt}
        role="img"
      >
        <ImageOff className={`${iconSize[placeholderSize]} text-white/20`} />
      </div>
    );
  }

  const common = {
    src,
    alt,
    className,
    onError: () => setHasError(true),
    onLoad: (e: React.SyntheticEvent<HTMLImageElement>) => {
      if (e.currentTarget.naturalWidth === 0) setHasError(true);
    },
  };

  if (fill) return <Image {...common} fill sizes={sizes} priority={priority} />;
  return <Image {...common} width={width} height={height} sizes={sizes} priority={priority} />;
}
