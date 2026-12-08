// Full-screen hero with looping muted MP4 video, mobile/desktop WebP fallbacks, and Watch Film modal.
"use client";

import { useEffect, useState } from "react";
import { LuxuryImage } from "@/components/LuxuryImage";
import { useModals } from "@/components/ModalProvider";

export function HeroSection() {
  const [filmOpen, setFilmOpen] = useState(false);
  const { openQuoteModal, openWhatsAppModal } = useModals();

  useEffect(() => {
    if (!filmOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setFilmOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [filmOpen]);

  return (
    <section
      aria-label="Hero"
      className="relative min-h-[100svh] flex items-end pb-16 pt-32 sm:items-center sm:py-28 bg-[#0A0A0A] text-white overflow-hidden"
    >
      {/* Mobile Fallback Hero Image */}
      <div className="absolute inset-0 md:hidden">
        <LuxuryImage
          src="/images/hero/hero-double-height-curtains-sofa-mobile.webp"
          alt="Double-height Dubai living room with floor-to-ceiling sheer curtains and beige modular sofa"
          label="Hero Mobile"
          dimensions="850 x 1024"
          sizes="100vw"
          priority
          className="h-full w-full border-0"
        />
      </div>

      {/* Desktop Fallback Hero Image */}
      <div className="absolute inset-0 hidden md:block">
        <LuxuryImage
          src="/images/hero/hero-living-room-ocean-curtains.webp"
          alt="Oceanfront Dubai living room with white sheer floor-to-ceiling curtains and curved ivory sofa"
          label="Hero Desktop"
          dimensions="1024 x 754"
          sizes="100vw"
          priority
          className="h-full w-full border-0"
        />
      </div>

      {/* Looping Muted Hero Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        poster="/images/hero/hero-living-room-ocean-curtains.webp"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover motion-reduce:hidden"
      >
        <source src="/videos/hero-atelier.mp4" type="video/mp4" />
      </video>

      {/* Quiet scrim for crisp white typography */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#0A0A0A]/45 pointer-events-none"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-[11px] font-light uppercase tracking-[0.14em] text-[#EBE5DB]">
            Dubai Atelier — Custom &amp; Ready-Made
          </p>
          <h1 className="mt-4 font-serif text-5xl sm:text-7xl uppercase leading-[1.02] tracking-[0.04em] text-white">
            Made to Measure.
            <br />
            Made to Last.
          </h1>
          <p className="mt-6 text-sm sm:text-base font-extralight leading-relaxed text-white/90 max-w-lg">
            Bespoke and ready-made curtains and sofas tailored for Dubai
            residences. Complimentary home measurement and European fabrics.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-4">
            <button
              type="button"
              onClick={() => openQuoteModal("Curtains")}
              className="bg-[#0A0A0A] text-white border border-[#0A0A0A] px-8 py-4 text-[11px] font-light uppercase tracking-[0.14em] transition-colors duration-300 hover:bg-transparent hover:border-white cursor-pointer rounded-none"
            >
              Get a Free Quote
            </button>
            <button
              type="button"
              onClick={() => openWhatsAppModal("Curtains")}
              className="bg-white text-[#0A0A0A] border border-white px-8 py-4 text-[11px] font-light uppercase tracking-[0.14em] transition-colors duration-300 hover:bg-transparent hover:text-white cursor-pointer rounded-none"
            >
              WhatsApp Us
            </button>
            <button
              type="button"
              onClick={() => setFilmOpen(true)}
              className="px-4 py-4 text-[11px] font-light uppercase tracking-[0.14em] text-white/90 underline underline-offset-8 decoration-[#9A7B4F] transition-opacity hover:opacity-75 cursor-pointer text-left sm:text-center"
            >
              Watch Film
            </button>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {filmOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Casa Luxe Atelier Film"
          onClick={() => setFilmOpen(false)}
          className="fixed inset-0 z-50 bg-[#0A0A0A]/90 flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl bg-[#EBE5DB] text-[#0A0A0A] p-6 sm:p-10"
          >
            <div className="flex items-center justify-between border-b border-[#D6CDBF] pb-4">
              <p className="text-[11px] font-light uppercase tracking-[0.14em] text-[#9A7B4F]">
                Casa Luxe Atelier Film
              </p>
              <button
                type="button"
                onClick={() => setFilmOpen(false)}
                className="text-[11px] font-light uppercase tracking-[0.14em] text-[#0A0A0A] cursor-pointer"
              >
                Close
              </button>
            </div>
            <div className="mt-6 aspect-video w-full bg-[#0A0A0A]">
              <video
                src="/videos/hero-atelier.mp4"
                controls
                autoPlay
                muted
                playsInline
                className="h-full w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
