// Soft cream CTA section with a slow drifting fabric-texture SVG background and dual sharp buttons.
"use client";

import { useModals } from "@/components/ModalProvider";

export function DriftCtaSection() {
  const { openQuoteModal, openWhatsAppModal } = useModals();

  return (
    <section
      aria-labelledby="cta-heading"
      className="relative overflow-hidden bg-[#EBE5DB] py-24 sm:py-36"
    >
      {/* Subtle drifting linen weave texture */}
      <div
        aria-hidden="true"
        className="fabric-drift pointer-events-none absolute -inset-12 opacity-30"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 23px, rgba(154,123,79,0.16) 24px), repeating-linear-gradient(90deg, transparent, transparent 23px, rgba(154,123,79,0.16) 24px)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl px-5 sm:px-8 text-center">
        <p className="text-[11px] font-light uppercase tracking-[0.14em] text-[#9A7B4F]">
          Private Consultation
        </p>
        <h2
          id="cta-heading"
          className="mt-4 font-serif text-4xl sm:text-6xl uppercase leading-[1.06] tracking-[0.04em] text-[#0A0A0A]"
        >
          Begin With a Home Measurement
        </h2>
        <p className="mt-6 text-sm sm:text-base font-light leading-relaxed text-[#6A6A6A] max-w-xl mx-auto">
          We bring our fabric library directly to your Dubai residence, with
          tailored recommendations and transparent pricing.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => openQuoteModal("Curtains")}
            className="bg-[#0A0A0A] text-white border border-[#0A0A0A] px-8 py-4 text-[11px] font-light uppercase tracking-[0.14em] transition-colors duration-300 hover:bg-transparent hover:text-[#0A0A0A] cursor-pointer rounded-none"
          >
            Get a Free Quote
          </button>
          <button
            type="button"
            onClick={() => openWhatsAppModal("Curtains")}
            className="bg-transparent text-[#0A0A0A] border border-[#0A0A0A] px-8 py-4 text-[11px] font-light uppercase tracking-[0.14em] transition-colors duration-300 hover:bg-[#0A0A0A] hover:text-white cursor-pointer rounded-none"
          >
            WhatsApp Us
          </button>
        </div>
      </div>
    </section>
  );
}
