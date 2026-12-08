// Quiet-luxury product card (14px radius) with subtle hover effect linking to /products/[slug].

import Link from "next/link";
import { LuxuryImage } from "@/components/LuxuryImage";
import type { Product } from "@/lib/products";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const primaryImage = product.images[0];

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group bg-[#EBE5DB] border border-[#D6CDBF] rounded-[14px] p-4 sm:p-5 flex flex-col h-full transition-all duration-500 hover:border-[#9A7B4F] hover:-translate-y-1"
    >
      <div className="overflow-hidden rounded-[14px]">
        <LuxuryImage
          src={primaryImage.src}
          alt={primaryImage.alt}
          label={primaryImage.label}
          dimensions="1200 x 1500"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="aspect-[4/5] w-full rounded-[14px] border-0 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>

      <div className="pt-6 pb-2 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-[10px] font-light uppercase tracking-[0.14em] text-[#9A7B4F]">
            {product.edition}
          </p>
          <h2 className="mt-2 font-serif text-2xl uppercase tracking-[0.04em] text-[#0A0A0A]">
            {product.name}
          </h2>
          <p className="mt-3 text-xs font-light leading-relaxed text-[#6A6A6A] line-clamp-2">
            {product.description}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-[#D6CDBF] flex items-center justify-between">
          <span className="text-xs font-light text-[#9A7B4F]">
            {product.startingPriceLabel}
          </span>
          <span className="text-[11px] font-light uppercase tracking-[0.14em] text-[#0A0A0A] transition-transform duration-300 group-hover:translate-x-1">
            View &rarr;
          </span>
        </div>
      </div>
    </Link>
  );
}
