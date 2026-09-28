"use client";

import { Link } from "next-view-transitions";
import {
  POST_ACCENTS,
  formatPostDate,
  type PostData,
} from "@/lib/posts";

/** Public path with the deploy basePath (e.g. /aboutme on Pages). */
function withBase(href: string): string {
  const bp = process.env.NEXT_PUBLIC_BASE_PATH || "";
  if (!href.startsWith("/") || !bp || href.startsWith(bp)) return href;
  return `${bp}${href}`;
}

/** Manual-PDF action. Rendered OUTSIDE the post link (see below) so there
 * is no nested interactive element — valid HTML, clean keyboard order. */
function CardPdfLink({ slug }: { slug: string }) {
  return (
    <a
      href={withBase(`/blog/${slug}/STM32F1-Technical-Manual.pdf`)}
      download
      className="font-mono text-[11px] text-ink-3 underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent"
    >
      Technical Manual (PDF)
    </a>
  );
}

interface PostCardProps {
  post: PostData;
  /** Position in the index — drives the accent colour cycle. */
  index: number;
  /** Newest post renders as a full-width hero card. */
  featured?: boolean;
}

export default function PostCard({ post, index, featured = false }: PostCardProps) {
  const accent = POST_ACCENTS[index % POST_ACCENTS.length];

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_55px_-20px_rgba(124,58,237,0.5)] motion-reduce:hover:translate-y-0">
      <Link
        href={`/blog/${post.slug}`}
        className="block flex-1 p-7 sm:p-9"
        aria-label={`Read: ${post.title}`}
      >
        <span
          className="h-1.5 w-full rounded-full"
          style={{ background: accent.grad }}
          aria-hidden
        />
        <span className="mt-5 flex items-center gap-3">
          <span
            className={`flex shrink-0 items-center justify-center rounded-xl font-mono font-semibold text-white shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3 motion-reduce:transform-none ${
              featured ? "h-12 w-12 text-[14px]" : "h-10 w-10 text-[12px]"
            }`}
            style={{ background: accent.grad }}
            aria-hidden
          >
            {post.glyph}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-3">
            <time dateTime={post.date}>{formatPostDate(post.date)}</time>
            <span className="mx-2" aria-hidden>
              ·
            </span>
            {post.readingTime} read
          </span>
        </span>

        <span
          style={{ viewTransitionName: `post-title-${post.slug}` }}
          className={`mt-4 block font-semibold tracking-tightest text-ink transition-colors group-hover:text-accent ${
            featured ? "text-[26px] leading-snug sm:text-[32px]" : "text-[19px] leading-snug"
          }`}
        >
          {post.title}
        </span>

        <span
          className={`mt-3 block leading-relaxed text-ink-2 ${
            featured ? "max-w-2xl text-[16px]" : "text-[14px]"
          }`}
        >
          {post.excerpt}
        </span>

        <span className="mt-5 flex flex-wrap items-center gap-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-lg px-2.5 py-1 font-mono text-[11px] font-medium"
              style={{ background: accent.wash, color: accent.color }}
            >
              {tag}
            </span>
          ))}
          <span className="inline-flex items-center gap-1 font-mono text-[12px] text-ink-3 transition-colors group-hover:text-accent">
            Read
            <span
              aria-hidden
              className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transform-none"
            >
              →
            </span>
          </span>
        </span>
      </Link>
      <div className="mx-7 mb-7 border-t border-line pt-4 sm:mx-9 sm:mb-9">
        <CardPdfLink slug={post.slug} />
      </div>
    </article>
  );
}
