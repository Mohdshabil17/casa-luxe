// Light quiet-luxury Curtains collection page with 6-product grid.

import type { Metadata } from "next";
import Link from "next/link";
import { FadeIn } from "@/components/FadeIn";
import { ProductCard } from "@/components/ProductCard";
import { getProductsByCategory } from "@/lib/products";

export const metadata: Metadata = {
  title: "Custom & Ready-Made Curtains",
  description:
    "Explore Casa Luxe custom-made and ready-made curtains in Dubai. Wave-pleat sheers, blackout drapery, and motorized ceiling tracks.",
};

export default function CurtainsPage() {
  const curtains = getProductsByCategory("curtains");

  return (
    <div className="bg-white mx-auto max-w-6xl px-5 sm:px-8 pt-28 pb-20 sm:pt-36 sm:pb-28">
      <FadeIn>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#D6CDBF]">
          <div>
            <p className="text-[11px] font-light uppercase tracking-[0.14em] text-[#9A7B4F]">
              Collection 01
            </p>
            <h1 className="mt-3 font-serif text-4xl sm:text-6xl uppercase tracking-[0.04em] text-[#0A0A0A]">
              Curtains
            </h1>
          </div>
          <p className="text-sm font-light text-[#6A6A6A] max-w-md leading-relaxed">
            Tailored floor-to-ceiling drapery and ready-made editions crafted
            from European linens, sheers, and blackout weaves.
          </p>
        </div>
      </FadeIn>

      <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-8">
        {curtains.map((product, index) => (
          <FadeIn key={product.slug} delayMs={index * 50}>
            <ProductCard product={product} />
          </FadeIn>
        ))}
      </div>

      <FadeIn delayMs={100}>
        <div className="mt-20 border-t border-[#D6CDBF] pt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <p className="text-sm font-light text-[#6A6A6A] max-w-md">
            Need custom sizing or motorized tracks? Book a complimentary home
            measurement anywhere in Dubai.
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
