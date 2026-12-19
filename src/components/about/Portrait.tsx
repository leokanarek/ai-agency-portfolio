import Image from "next/image";
import { cn } from "@/lib/cn";

type PortraitProps = {
  photo?: string;
  alt: string;
  /** Rendered pixel width hint for next/image `sizes`. */
  sizes: string;
  className?: string;
};

/**
 * Black-and-white team portrait (DESIGN-SCHEMA.md 3, /o-nas Zespół).
 * Real photos are forced to grayscale; until one is provided a neutral inline SVG silhouette is shown (no network request).
 */
export function Portrait({ photo, alt, sizes, className }: PortraitProps) {
  if (photo) {
    return (
      <div className={cn("relative aspect-[4/5] overflow-hidden", className)}>
        <Image src={photo} alt={alt} fill sizes={sizes} className="object-cover grayscale" />
      </div>
    );
  }

  return (
    <svg
      viewBox="0 0 320 400"
      width="320"
      height="400"
      role="img"
      aria-label={alt}
      className={cn("block aspect-[4/5] h-auto w-full", className)}
    >
      {/* Solid fills only: several portraits share one page, so no gradient ids that could collide. */}
      <rect width="320" height="400" fill="#1C1C20" />
      <rect width="320" height="200" fill="#232327" />
      <circle cx="160" cy="160" r="62" fill="#56565C" />
      <path d="M40 400c0-78 54-132 120-132s120 54 120 132z" fill="#45454B" />
    </svg>
  );
}
