// Casa Luxe light, warm quiet-luxury homepage assembling all editorial sections.

import { HeroSection } from "@/components/HeroSection";
import { AtelierRevealSection } from "@/components/AtelierRevealSection";
import { CategoryShowcase } from "@/components/CategoryShowcase";
import { ReviewsCarousel } from "@/components/ReviewsCarousel";
import { DriftCtaSection } from "@/components/DriftCtaSection";
import { FadeIn } from "@/components/FadeIn";
import { PROCESS_STEPS } from "@/lib/content";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AtelierRevealSection />
      <CategoryShowcase />

      {/* 4-Step Quiet Process */}
      <section
        id="process"
        aria-labelledby="process-heading"
        className="bg-[#EBE5DB] py-24 sm:py-32"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <FadeIn>
            <p className="text-[11px] font-light uppercase tracking-[0.14em] text-[#9A7B4F]">
              How It Works
            </p>
            <h2
              id="process-heading"
              className="mt-3 font-serif text-3xl sm:text-5xl uppercase tracking-[0.04em] text-[#0A0A0A]"
            >
              Measure. Choose. Make. Install.
            </h2>
          </FadeIn>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-8">
            {PROCESS_STEPS.map((item, index) => (
              <FadeIn key={item.step} delayMs={index * 70}>
                <div className="border-t border-[#0A0A0A]/25 pt-6">
                  <p className="text-[10px] font-light uppercase tracking-[0.14em] text-[#9A7B4F]">
                    Step {item.step}
                  </p>
                  <h3 className="mt-3 font-serif text-2xl uppercase tracking-[0.04em] text-[#0A0A0A]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-xs font-light leading-relaxed text-[#6A6A6A]">
                    {item.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <ReviewsCarousel />
      <DriftCtaSection />
    </>
  );
}
