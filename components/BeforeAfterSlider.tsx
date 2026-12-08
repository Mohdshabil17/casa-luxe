// Interactive Before/After comparison slider styled in light warm beige & ink.
"use client";

import { useRef, useState } from "react";
import { LuxuryImage } from "@/components/LuxuryImage";

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
  title: string;
}

export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeAlt,
  afterAlt,
  title,
}: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);

  function updatePosition(clientX: number) {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(95, Math.max(5, next)));
  }

  return (
    <div className="bg-[#EBE5DB] border border-[#D6CDBF] p-5 sm:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
        <div>
          <p className="text-[10px] font-light uppercase tracking-[0.14em] text-[#9A7B4F]">
            Before &amp; After
          </p>
          <h2 className="mt-1 font-serif text-2xl sm:text-3xl uppercase tracking-[0.04em] text-[#0A0A0A]">
            {title}
          </h2>
        </div>
        <p className="text-xs font-light text-[#6A6A6A]">
          Drag slider to compare
        </p>
      </div>

      <div
        ref={containerRef}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          updatePosition(e.clientX);
        }}
        onPointerMove={(e) => {
          if (e.buttons === 1 || e.pointerType === "touch") {
            updatePosition(e.clientX);
          }
        }}
        className="relative aspect-[16/10] w-full overflow-hidden select-none touch-none cursor-ew-resize"
      >
        <LuxuryImage
          src={afterSrc.replace(/\.jpg$/, ".webp")}
          alt={afterAlt}
          label="After Installation — Casa Luxe"
          dimensions="1600 x 1000"
          sizes="(max-width: 1024px) 100vw, 80vw"
          className="absolute inset-0 h-full w-full"
        />

        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <LuxuryImage
            src={beforeSrc.replace(/\.jpg$/, ".webp")}
            alt={beforeAlt}
            label="Before Installation — Bare Room"
            dimensions="1600 x 1000"
            sizes="(max-width: 1024px) 100vw, 80vw"
            className="absolute inset-0 h-full w-full"
          />
        </div>

        <span className="pointer-events-none absolute top-4 left-4 z-10 bg-white/90 px-3 py-1 text-[10px] font-light uppercase tracking-[0.14em] text-[#0A0A0A]">
          Before
        </span>
        <span className="pointer-events-none absolute top-4 right-4 z-10 bg-[#0A0A0A] px-3 py-1 text-[10px] font-light uppercase tracking-[0.14em] text-white">
          After
        </span>

        <div
          aria-hidden="true"
          style={{ left: `${position}%` }}
          className="pointer-events-none absolute inset-y-0 z-20 -translate-x-1/2 flex flex-col items-center justify-center"
        >
          <div className="h-full w-px bg-[#0A0A0A]" />
          <div className="absolute h-10 w-10 bg-[#0A0A0A] text-white flex items-center justify-center text-[10px] tracking-widest">
            &harr;
          </div>
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="before-after-range" className="sr-only">
          Before and after comparison position
        </label>
        <input
          id="before-after-range"
          type="range"
          min={5}
          max={95}
          value={Math.round(position)}
          onChange={(e) => setPosition(Number(e.target.value))}
          className="w-full accent-[#0A0A0A] cursor-pointer"
        />
      </div>
    </div>
  );
}
