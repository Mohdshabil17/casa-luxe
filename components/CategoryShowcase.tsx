// Three rising category cards (Curtains, Sofas, Both) over a dimmed, blurred background that shifts on hover.
"use client";

import { useState } from "react";
import Link from "next/link";
import { FadeIn } from "@/components/FadeIn";
import { LuxuryImage } from "@/components/LuxuryImage";
import { useModals } from "@/components/ModalProvider";

type CategoryKey = "curtains" | "sofas" | "both";

const CATEGORIES: {
  key: CategoryKey;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  alt: string;
  href?: string;
}[] = [
  {
    key: "curtains",
    title: "Curtains",
    subtitle: "Custom & Ready-Made",
    description:
      "Wave-pleat sheers, 100% blackout drapery, and motorized ceiling tracks.",
    image: "/images/curtains/curtain-bedroom-sheer-taupe-01.webp",
    alt: "White sheer and taupe blackout curtains in a bright bedroom",
    href: "/curtains",
  },
  {
    key: "sofas",
    title: "Sofas",
    subtitle: "Custom & Ready-Made",
    description:
      "Architectural sectionals and lounge silhouettes in European weaves.",
    image: "/images/hero/hero-double-height-curtains-sofa-mobile.webp",
    alt: "Beige modular sectional sofa in a double-height Dubai living room",
    href: "/sofas",
  },
  {
    key: "both",
    title: "Both",
    subtitle: "Complete Room",
    description:
      "Harmonized drapery and upholstery tailored together in one home visit.",
    image: "/images/hero/hero-living-room-ocean-curtains.webp",
    alt: "Oceanfront living room with both white sheer curtains and curved ivory sofa",
  },
];

export function CategoryShowcase() {
  const [hovered, setHovered] = useState<CategoryKey>("curtains");
  const { openQuoteModal } = useModals();

  const activeCategory =
    CATEGORIES.find((c) => c.key === hovered) ?? CATEGORIES[0];

  return (
    <section
      aria-labelledby="categories-heading"
      className="relative overflow-hidden bg-[#0A0A0A] py-24 sm:py-36"
    >
      {/* Dimmed, blurred dynamic background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute inset-0 scale-110 blur-xl opacity-35 transition-all duration-700">
          <LuxuryImage
            key={activeCategory.image}
            src={activeCategory.image}
            alt=""
            label={activeCategory.title}
            sizes="100vw"
            className="h-full w-full border-0"
          />
        </div>
        <div className="absolute inset-0 bg-[#0A0A0A]/55" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <FadeIn>
          <p className="text-[11px] font-light uppercase tracking-[0.14em] text-[#9A7B4F]">
            Collections
          </p>
          <h2
            id="categories-heading"
            className="mt-3 font-serif text-4xl sm:text-5xl uppercase tracking-[0.04em] text-white"
          >
            Select Your Focus
          </h2>
        </FadeIn>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {CATEGORIES.map((item, idx) => {
            const cardContent = (
              <div
                onMouseEnter={() => setHovered(item.key)}
                className="group bg-[#EBE5DB] text-[#0A0A0A] rounded-[14px] p-5 sm:p-6 h-full flex flex-col justify-between transition-transform duration-500 hover:-translate-y-1.5"
              >
                <div>
                  <LuxuryImage
                    src={item.image}
                    alt={item.alt}
                    label={item.title}
                    dimensions="1000 x 1200"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="aspect-[5/6] w-full rounded-[14px]"
                  />
                  <p className="mt-6 text-[10px] font-light uppercase tracking-[0.14em] text-[#9A7B4F]">
                    {item.subtitle}
                  </p>
                  <h3 className="mt-2 font-serif text-3xl uppercase tracking-[0.04em] text-[#0A0A0A]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-xs font-light leading-relaxed text-[#6A6A6A]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-[#D6CDBF] flex items-center justify-between">
                  <span className="text-[11px] font-light uppercase tracking-[0.14em] text-[#0A0A0A]">
                    {item.href ? `Explore ${item.title}` : "Request Combined Quote"}
                  </span>
                  <span className="text-xs text-[#9A7B4F] transition-transform duration-300 group-hover:translate-x-1">
                    &rarr;
                  </span>
                </div>
              </div>
            );

            return (
              <FadeIn key={item.key} delayMs={idx * 90}>
                {item.href ? (
                  <Link href={item.href} className="block h-full">
                    {cardContent}
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => openQuoteModal("Both")}
                    className="block w-full h-full text-left cursor-pointer"
                  >
                    {cardContent}
                  </button>
                )}
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
