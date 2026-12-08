// Renders next/image with per-image base64 blur placeholder, lazy loading, and warm beige fallback.
"use client";

import { useState } from "react";
import Image from "next/image";
import { BLUR_PLACEHOLDERS } from "@/lib/blur-placeholders";

// 1x1 solid #EBE5DB PNG fallback if a path has no generated blur placeholder.
const DEFAULT_BEIGE_BLUR =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP89x8AAwMB/5x8q1gAAAAASUVORK5CYII=";

interface LuxuryImageProps {
  src: string;
  alt: string;
  label: string;
  dimensions?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
}

export function LuxuryImage({
  src,
  alt,
  label,
  dimensions = "1200 x 1500",
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  className = "",
  imageClassName = "object-cover",
}: LuxuryImageProps) {
  const [hasError, setHasError] = useState(false);
  const blurDataURL = BLUR_PLACEHOLDERS[src] ?? DEFAULT_BEIGE_BLUR;

  return (
    <div
      className={`relative overflow-hidden bg-[#EBE5DB] border border-[#D6CDBF] ${className}`}
    >
      {!hasError ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          loading={priority ? undefined : "lazy"}
          placeholder="blur"
          blurDataURL={blurDataURL}
          onError={() => setHasError(true)}
          className={imageClassName}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 py-8 bg-[#EBE5DB]"
        >
          <p className="text-[10px] uppercase tracking-[0.14em] text-[#9A7B4F] mb-2">
            Media Placeholder
          </p>
          <p className="font-serif text-lg sm:text-xl uppercase tracking-[0.06em] text-[#0A0A0A] max-w-xs leading-snug">
            {label}
          </p>
          <div className="mt-3 h-px w-8 bg-[#9A7B4F]/50" aria-hidden="true" />
          <p className="mt-3 text-[11px] font-light text-[#6A6A6A] break-all max-w-full">
            /public{src}
          </p>
          <p className="mt-1 text-[10px] font-extralight text-[#6A6A6A]">
            {dimensions} px (.webp)
          </p>
        </div>
      )}
    </div>
  );
}
