// Light quiet-luxury Gallery page with masonry grid, filter, before/after slider, and lightbox.

import type { Metadata } from "next";
import Link from "next/link";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { FadeIn } from "@/components/FadeIn";
import { GalleryGrid } from "@/components/GalleryGrid";
import { GALLERY_ITEMS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Project Gallery",
  description:
    "View Casa Luxe completed curtain and sofa installations across Dubai residences, including before and after transformations.",
};

export default function GalleryPage() {
  return (
    <div className="bg-white mx-auto max-w-6xl px-5 sm:px-8 pt-28 pb-20 sm:pt-36 sm:pb-28">
      <FadeIn>
        <p className="text-[11px] font-light uppercase tracking-[0.14em] text-[#9A7B4F]">
          Selected Works
        </p>
        <h1 className="mt-3 font-serif text-4xl sm:text-6xl uppercase tracking-[0.04em] text-[#0A0A0A]">
          Dubai Residence Gallery
        </h1>
        <p className="mt-6 text-sm sm:text-base font-light text-[#6A6A6A] max-w-2xl leading-relaxed">
          A curated look at our custom drapery and upholstery installations.
          Tap any photograph to inspect it in full screen.
        </p>
      </FadeIn>

      <div className="mt-14">
        <GalleryGrid items={GALLERY_ITEMS} />
      </div>

      <FadeIn delayMs={80}>
        <div className="mt-20">
          <BeforeAfterSlider
            beforeSrc="/images/before-after/before-curtains-dark-living-room.webp"
            afterSrc="/images/before-after/after-curtains-sheer-living-room.webp"
            beforeAlt="Living room before: closed dark curtains blocking natural daylight"
            afterAlt="Living room after: layered white sheer curtains and tailored dark side drapes"
            title="Living Room Drapery Transformation"
          />
        </div>
      </FadeIn>

      <FadeIn delayMs={100}>
        <div className="mt-20 border-t border-[#D6CDBF] pt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <p className="text-sm font-light text-[#6A6A6A] max-w-md">
            Ready to transform your space? Book a complimentary home measurement
            anywhere in Dubai.
          </p>
          <Link
            href="/quote"
            className="bg-[#0A0A0A] text-white border border-[#0A0A0A] px-8 py-4 text-[11px] font-light uppercase tracking-[0.14em] transition-colors duration-300 hover:bg-transparent hover:text-[#0A0A0A] rounded-none"
          >
            Get a Free Quote
          </Link>
        </div>
      </FadeIn>
    </div>
  );
}
