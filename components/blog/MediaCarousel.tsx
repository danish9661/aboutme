"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export interface MediaItem {
  /** "video" renders <video controls preload="metadata">, "image" renders <img>. */
  type: "video" | "image";
  /** Public path, e.g. "/blog/stm32f1-emulator-done/demo.mp4". */
  src: string;
  /** Short caption shown under the slide. */
  caption: string;
  /** Optional poster for video slides. */
  poster?: string;
}

/** Prefix public paths with the deploy basePath (e.g. /aboutme on Pages). */
function withBase(href: string): string {
  const bp = process.env.NEXT_PUBLIC_BASE_PATH || "";
  if (!href.startsWith("/") || !bp || href.startsWith(bp)) return href;
  return `${bp}${href}`;
}

/**
 * Blog media carousel — one slide at a time with prev/next arrows.
 *
 * Drop files into `public/blog/<slug>/` and pass them as `items`:
 * videos as .mp4 (H.264 + AAC plays everywhere), images as .png/.jpg.
 * Missing files render a labeled empty frame instead of breaking the post,
 * so the layout can land before the media does.
 */
export default function MediaCarousel({ items }: { items: MediaItem[] }) {
  const [index, setIndex] = useState(0);
  const [missing, setMissing] = useState<Record<number, boolean>>({});
  const regionRef = useRef<HTMLDivElement>(null);

  const total = items.length;
  const go = useCallback(
    (dir: 1 | -1) => setIndex((i) => (i + dir + total) % total),
    [total],
  );

  // Arrow keys work when focus is inside the carousel.
  useEffect(() => {
    const root = regionRef.current;
    if (!root || total < 2) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "ArrowRight") go(1);
    };
    root.addEventListener("keydown", onKey);
    return () => root.removeEventListener("keydown", onKey);
  }, [go, total]);

  // Touch swipe: left/right drag moves slides (mobile-friendly).
  const touchX = useRef<number | null>(null);
  const onTouchStart = (e: React.TouchEvent) => {
    touchX.current = e.touches[0]?.clientX ?? null;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current === null) return;
    const dx = (e.changedTouches[0]?.clientX ?? touchX.current) - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) < 40 || total < 2) return;
    go(dx < 0 ? 1 : -1);
  };

  if (total === 0) return null;
  const item = items[index];

  return (
    <figure
      ref={regionRef}
      tabIndex={total > 1 ? 0 : undefined}
      aria-roledescription="carousel"
      aria-label={`Post media, slide ${index + 1} of ${total}`}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      className="not-prose my-9 overflow-hidden rounded-2xl border border-line bg-surface"
    >
      <div className="h-1.5 w-full bg-accent" aria-hidden />
      <div className="relative bg-term">
        {missing[index] ? (
          <div className="flex aspect-video w-full flex-col items-center justify-center gap-2 p-8 text-center">
            <p className="font-mono text-[12px] text-white/70">
              {item.type === "video" ? "video" : "image"} slot reserved
            </p>
            <p className="max-w-md font-mono text-[12px] leading-relaxed text-white/40">
              Drop <code className="text-white/70">{item.src}</code> into{" "}
              <code className="text-white/70">public/</code> and it appears
              here — no code change needed.
            </p>
          </div>
        ) : item.type === "video" ? (
          <video
            key={item.src}
            src={withBase(item.src)}
            poster={item.poster ? withBase(item.poster) : undefined}
            controls
            playsInline
            preload="metadata"
            className="max-h-[70vh] w-full bg-black object-contain"
            style={{ aspectRatio: "16 / 9" }}
            onError={() =>
              setMissing((m) => ({ ...m, [index]: true }))
            }
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={item.src}
            src={withBase(item.src)}
            alt={item.caption}
            loading="lazy"
            className="max-h-[70vh] w-full bg-black object-contain"
            style={{ aspectRatio: "16 / 9" }}
            onError={() =>
              setMissing((m) => ({ ...m, [index]: true }))
            }
          />
        )}

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label={`Previous slide (${((index - 1 + total) % total) + 1} of ${total})`}
              className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/55 font-mono text-[18px] text-white backdrop-blur transition-colors hover:bg-black/80 sm:left-4"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label={`Next slide (${((index + 1) % total) + 1} of ${total})`}
              className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/55 font-mono text-[18px] text-white backdrop-blur transition-colors hover:bg-black/80 sm:right-4"
            >
              →
            </button>
          </>
        )}
      </div>

      <figcaption className="flex flex-wrap items-center justify-between gap-2 px-5 py-4">
        <span className="text-[14px] leading-relaxed text-ink-2">
          {item.caption}
        </span>
        {total > 1 && (
          <span className="flex items-center gap-2">
            <span
              className="font-mono text-[11px] text-ink-3"
              aria-live="polite"
            >
              {index + 1} / {total}
            </span>
            <span className="flex gap-1.5" aria-hidden>
              {items.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  tabIndex={-1}
                  onClick={() => setIndex(i)}
                  aria-hidden
                  className={`h-1.5 rounded-full transition-colors ${
                    i === index ? "w-5 bg-accent" : "w-1.5 bg-line-strong"
                  }`}
                />
              ))}
            </span>
          </span>
        )}
      </figcaption>
    </figure>
  );
}
