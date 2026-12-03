"use client";

import { IMAGES, type ImageKey } from "@/content/media";
import { useImageOverrides } from "@/components/layout/ImageOverrides";
import { useLocale } from "@/components/layout/LocaleProvider";
import type { Locale } from "@/lib/i18n";

/** Unsplash stand-ins are requested at the right width and cropped server-side; other files are served as they are. */
function sized(src: string, width: number): string {
  if (!src.startsWith("https://images.unsplash.com/")) return src;
  try {
    const u = new URL(src);
    u.searchParams.set("auto", "format");
    u.searchParams.set("fit", "crop");
    u.searchParams.set("w", String(width));
    u.searchParams.set("q", "75");
    return u.toString();
  } catch {
    return src;
  }
}

/**
 * A photo from `content/media.ts`; a photo set for that key in /admin wins
 * over the default. The parent decides the box — the image always covers it.
 * With no photo at all (a slot the clinic has not filled yet) it shows a
 * neutral "Fotografie în curând" frame in theme colours.
 */
export function Photo({
  image,
  locale,
  width = 1200,
  className = "",
  priority = false,
}: {
  image: ImageKey;
  locale: Locale;
  width?: number;
  className?: string;
  priority?: boolean;
}) {
  const overrides = useImageOverrides();
  const { dict } = useLocale();
  const { alt } = IMAGES[image];
  const src = overrides[image] || IMAGES[image].src;

  if (!src) return <PhotoSoon label={dict.common.photoSoon} alt={alt[locale]} />;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={sized(src, width)}
      alt={alt[locale]}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      className={`photo-grade h-full w-full object-cover ${className}`}
    />
  );
}

/** Fills the parent box: soft token-coloured ground, a camera mark and one quiet line. */
function PhotoSoon({ label, alt }: { label: string; alt: string }) {
  return (
    <div role="img" aria-label={alt ? `${alt} — ${label}` : label} className="flex h-full min-h-48 w-full flex-col items-center justify-center gap-3 bg-bg-alt text-ink-soft">
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="opacity-50">
        <rect x="3" y="6" width="18" height="13" rx="2.5" stroke="currentColor" strokeWidth="1.3" />
        <circle cx="12" cy="12.5" r="3.4" stroke="currentColor" strokeWidth="1.3" />
        <path d="M8.5 6l1.4-2h4.2l1.4 2" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
      </svg>
      <span aria-hidden="true" className="px-4 text-center text-[0.95rem] font-semibold">
        {label}
      </span>
    </div>
  );
}
