// Full-screen lightbox modal for inspecting gallery images with keyboard navigation.
"use client";

import { useEffect } from "react";
import { LuxuryImage } from "@/components/LuxuryImage";
import type { GalleryItem } from "@/lib/content";

interface LightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function Lightbox({
  items,
  activeIndex,
  onClose,
  onSelectIndex,
}: LightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowRight") {
        onSelectIndex((activeIndex! + 1) % items.length);
      } else if (event.key === "ArrowLeft") {
        onSelectIndex((activeIndex! - 1 + items.length) % items.length);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, items.length, onClose, onSelectIndex]);

  if (activeIndex === null || !items[activeIndex]) {
    return null;
  }

  const current = items[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#0A0A0A]/92 flex flex-col justify-between p-4 sm:p-8 text-white"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="mx-auto w-full max-w-5xl flex items-center justify-between border-b border-white/15 pb-4"
      >
        <div>
          <p className="text-[10px] font-light uppercase tracking-[0.14em] text-[#9A7B4F]">
            {current.location}
          </p>
          <p className="mt-1 font-serif text-xl sm:text-2xl uppercase tracking-[0.04em] text-white">
            {current.title}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="border border-white/40 px-4 py-2 text-[11px] font-light uppercase tracking-[0.14em] text-white transition-colors hover:bg-white hover:text-[#0A0A0A] cursor-pointer rounded-none"
        >
          Close
        </button>
      </div>

      <div
        onClick={(e) => e.stopPropagation()}
        className="mx-auto my-auto w-full max-w-4xl py-6"
      >
        <LuxuryImage
          src={current.src.replace(/\.jpg$/, ".webp")}
          alt={current.title}
          label={current.title}
          dimensions={current.dimensions}
          sizes="90vw"
          priority
          className="aspect-[4/3] w-full max-h-[70vh]"
          imageClassName="object-contain"
        />
      </div>

      <div
        onClick={(e) => e.stopPropagation()}
        className="mx-auto w-full max-w-5xl flex items-center justify-between border-t border-white/15 pt-4"
      >
        <button
          type="button"
          onClick={() =>
            onSelectIndex((activeIndex - 1 + items.length) % items.length)
          }
          className="border border-white/40 px-5 py-2.5 text-[11px] font-light uppercase tracking-[0.14em] text-white transition-colors hover:bg-white hover:text-[#0A0A0A] cursor-pointer rounded-none"
        >
          Previous
        </button>
        <span className="text-xs font-light tracking-[0.14em] text-[#EBE5DB]">
          {activeIndex + 1} / {items.length}
        </span>
        <button
          type="button"
          onClick={() => onSelectIndex((activeIndex + 1) % items.length)}
          className="border border-white/40 px-5 py-2.5 text-[11px] font-light uppercase tracking-[0.14em] text-white transition-colors hover:bg-white hover:text-[#0A0A0A] cursor-pointer rounded-none"
        >
          Next
        </button>
      </div>
    </div>
  );
}
