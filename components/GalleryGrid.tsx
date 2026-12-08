// Light quiet-luxury masonry gallery grid with category filter and lightbox trigger.
"use client";

import { useState } from "react";
import { LuxuryImage } from "@/components/LuxuryImage";
import { Lightbox } from "@/components/Lightbox";
import type { GalleryFilterCategory, GalleryItem } from "@/lib/content";

interface GalleryGridProps {
  items: GalleryItem[];
}

const FILTERS: { value: GalleryFilterCategory; label: string }[] = [
  { value: "all", label: "All" },
  { value: "curtains", label: "Curtains" },
  { value: "sofas", label: "Sofas" },
  { value: "before-after", label: "Before & After" },
];

export function GalleryGrid({ items }: GalleryGridProps) {
  const [activeFilter, setActiveFilter] = useState<GalleryFilterCategory>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    activeFilter === "all"
      ? items
      : items.filter((item) => item.category === activeFilter);

  return (
    <div>
      {/* Sharp Filter Buttons */}
      <div
        role="tablist"
        aria-label="Gallery Category Filter"
        className="flex flex-wrap gap-3 pb-10 border-b border-[#D6CDBF]"
      >
        {FILTERS.map((filter) => {
          const isActive = activeFilter === filter.value;
          return (
            <button
              key={filter.value}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setActiveFilter(filter.value);
                setLightboxIndex(null);
              }}
              className={`px-5 py-2.5 text-[11px] font-light uppercase tracking-[0.14em] border transition-colors cursor-pointer rounded-none ${
                isActive
                  ? "border-[#0A0A0A] bg-[#0A0A0A] text-white"
                  : "border-[#D6CDBF] bg-white text-[#0A0A0A] hover:border-[#0A0A0A]"
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      {/* Masonry Grid */}
      <div className="mt-12 columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
        {filteredItems.map((item, idx) => (
          <figure
            key={item.id}
            className="break-inside-avoid bg-[#EBE5DB] border border-[#D6CDBF] p-4 transition-colors hover:border-[#9A7B4F]"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(idx)}
              aria-label={`Open ${item.title} in lightbox`}
              className="block w-full text-left overflow-hidden cursor-zoom-in focus:outline-none group"
            >
              <LuxuryImage
                src={item.src.replace(/\.jpg$/, ".webp")}
                alt={`${item.title} — ${item.location}`}
                label={item.title}
                dimensions={item.dimensions}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className={`${item.aspectClass} w-full border-0 transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
              />
            </button>
            <figcaption className="mt-4 px-1">
              <p className="font-serif text-xl uppercase tracking-[0.04em] text-[#0A0A0A]">
                {item.title}
              </p>
              <p className="mt-1 text-[10px] font-light uppercase tracking-[0.14em] text-[#9A7B4F]">
                {item.location}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>

      <Lightbox
        items={filteredItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={(idx) => setLightboxIndex(idx)}
      />
    </div>
  );
}
