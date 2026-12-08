// Single-quote text-only review carousel with slow fade, arrows, and thin line indicators.
"use client";

import { useState } from "react";
import { REVIEW_SLOTS } from "@/lib/content";

export function ReviewsCarousel() {
  const [index, setIndex] = useState(0);
  const current = REVIEW_SLOTS[index];

  function prev() {
    setIndex((i) => (i - 1 + REVIEW_SLOTS.length) % REVIEW_SLOTS.length);
  }

  function next() {
    setIndex((i) => (i + 1) % REVIEW_SLOTS.length);
  }

  return (
    <section
      aria-labelledby="reviews-heading"
      className="bg-white py-24 sm:py-36 border-t border-[#D6CDBF]"
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-8 text-center">
        <p className="text-[11px] font-light uppercase tracking-[0.14em] text-[#9A7B4F]">
          Client Notes
        </p>
        <h2
          id="reviews-heading"
          className="mt-3 font-serif text-3xl sm:text-5xl uppercase tracking-[0.04em] text-[#0A0A0A]"
        >
          Verified Reviews
        </h2>

        <div className="mt-14 min-h-[170px] flex flex-col items-center justify-center">
          <blockquote
            key={current.id}
            className="transition-opacity duration-700 ease-out"
          >
            <p className="font-serif text-2xl sm:text-3xl leading-snug text-[#0A0A0A]">
              &ldquo;{current.quotePlaceholder}&rdquo;
            </p>
            <footer className="mt-8">
              <p className="text-[11px] font-light uppercase tracking-[0.14em] text-[#0A0A0A]">
                {current.clientLabel}
              </p>
              <p className="mt-1 text-[10px] font-light uppercase tracking-[0.14em] text-[#6A6A6A]">
                {current.residenceLabel}
              </p>
            </footer>
          </blockquote>
        </div>

        {/* Arrows and Thin Line Dots */}
        <div className="mt-12 flex items-center justify-center gap-8">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous review"
            className="text-[11px] font-light uppercase tracking-[0.14em] text-[#0A0A0A] px-3 py-2 transition-opacity hover:opacity-60 cursor-pointer"
          >
            &larr; Prev
          </button>

          <div className="flex items-center gap-3" role="tablist" aria-label="Review indicators">
            {REVIEW_SLOTS.map((slot, i) => (
              <button
                key={slot.id}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Show review ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-px transition-all duration-500 cursor-pointer ${
                  i === index
                    ? "w-10 bg-[#0A0A0A]"
                    : "w-5 bg-[#D6CDBF] hover:bg-[#9A7B4F]"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next review"
            className="text-[11px] font-light uppercase tracking-[0.14em] text-[#0A0A0A] px-3 py-2 transition-opacity hover:opacity-60 cursor-pointer"
          >
            Next &rarr;
          </button>
        </div>
      </div>
    </section>
  );
}
