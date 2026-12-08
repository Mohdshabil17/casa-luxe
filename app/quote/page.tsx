// Light quiet-luxury Quote booking page.

import type { Metadata } from "next";
import { FadeIn } from "@/components/FadeIn";
import { QuoteForm } from "@/components/QuoteForm";

export const metadata: Metadata = {
  title: "Get a Free Quote",
  description:
    "Book a complimentary home measurement in Dubai for custom-made or ready-made curtains and sofas with Casa Luxe.",
};

export default function QuotePage() {
  return (
    <div className="bg-white mx-auto max-w-4xl px-5 sm:px-8 pt-28 pb-20 sm:pt-36 sm:pb-28">
      <FadeIn>
        <p className="text-[11px] font-light uppercase tracking-[0.14em] text-[#9A7B4F]">
          Private Consultation
        </p>
        <h1 className="mt-3 font-serif text-4xl sm:text-6xl uppercase tracking-[0.04em] text-[#0A0A0A]">
          Get a Free Quote
        </h1>
        <p className="mt-6 text-sm sm:text-base font-light text-[#6A6A6A] max-w-xl leading-relaxed">
          Select your preferences below to schedule your complimentary home
          measurement anywhere in Dubai.
        </p>
      </FadeIn>

      <FadeIn delayMs={80}>
        <div className="mt-12">
          <QuoteForm />
        </div>
      </FadeIn>
    </div>
  );
}
