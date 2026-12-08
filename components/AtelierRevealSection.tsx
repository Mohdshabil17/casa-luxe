// Side-by-side editorial section where a beige panel slides away on scroll to reveal the image.
"use client";

import { useEffect, useRef, useState } from "react";
import { FadeIn } from "@/components/FadeIn";
import { LuxuryImage } from "@/components/LuxuryImage";
import { useModals } from "@/components/ModalProvider";

export function AtelierRevealSection() {
  const imageRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);
  const { openQuoteModal } = useModals();

  useEffect(() => {
    const el = imageRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="atelier"
      aria-labelledby="atelier-heading"
      className="bg-white py-24 sm:py-36"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Image with sliding beige reveal panel */}
        <div ref={imageRef} className="lg:col-span-6 relative overflow-hidden">
          <LuxuryImage
            src="/images/curtains/curtain-coastal-white-sheer-02.webp"
            alt="Minimalist coastal residence with floor-to-ceiling white sheer curtains and modern lounge chair"
            label="Atelier Craftsmanship"
            dimensions="898 x 1024"
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="aspect-[4/5] w-full"
            imageClassName="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 bg-[#EBE5DB] transition-transform duration-1000 ease-out motion-reduce:hidden ${
              revealed ? "translate-x-full" : "translate-x-0"
            }`}
          />
        </div>

        {/* Text fades up slowly */}
        <div className="lg:col-span-6">
          <FadeIn>
            <p className="text-[11px] font-light uppercase tracking-[0.14em] text-[#9A7B4F]">
              Quiet Tailoring
            </p>
            <h2
              id="atelier-heading"
              className="mt-4 font-serif text-4xl sm:text-5xl uppercase leading-[1.08] tracking-[0.04em] text-[#0A0A0A]"
            >
              Architectural Fit.
              <br />
              Tactile Calm.
            </h2>
            <p className="mt-6 text-sm sm:text-base font-light leading-relaxed text-[#6A6A6A] max-w-lg">
              Every residence carries its own light and proportion. We visit
              your home across Dubai with physical fabric books, measure to the
              millimeter, and install each curtain and sofa with quiet
              precision.
            </p>
            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[#D6CDBF] pt-8 max-w-md">
              <div>
                <p className="text-[10px] font-light uppercase tracking-[0.14em] text-[#9A7B4F]">
                  Measurement
                </p>
                <p className="mt-2 text-xs font-light text-[#0A0A0A]">
                  Complimentary laser site visit anywhere in Dubai
                </p>
              </div>
              <div>
                <p className="text-[10px] font-light uppercase tracking-[0.14em] text-[#9A7B4F]">
                  Warranty
                </p>
                <p className="mt-2 text-xs font-light text-[#6A6A6A]">
                  [EDIT ME — Add warranty terms]
                </p>
              </div>
            </div>
            <div className="mt-10">
              <button
                type="button"
                onClick={() => openQuoteModal("Both")}
                className="bg-[#0A0A0A] text-white border border-[#0A0A0A] px-8 py-4 text-[11px] font-light uppercase tracking-[0.14em] transition-colors duration-300 hover:bg-transparent hover:text-[#0A0A0A] cursor-pointer rounded-none"
              >
                Book Home Measurement
              </button>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
