// Light quiet-luxury product detail view with image zoom, fabric/color swatches, and Quote/WhatsApp actions.
"use client";

import { useState } from "react";
import { LuxuryImage } from "@/components/LuxuryImage";
import { useModals } from "@/components/ModalProvider";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import type { Product } from "@/lib/products";

interface ProductDetailViewProps {
  product: Product;
}

export function ProductDetailView({ product }: ProductDetailViewProps) {
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [selectedFabric, setSelectedFabric] = useState(
    product.fabrics[0]?.name ?? ""
  );
  const [selectedColor, setSelectedColor] = useState(
    product.colors[0]?.name ?? ""
  );
  const { openQuoteModal } = useModals();

  const activeImage = product.images[selectedImageIdx] ?? product.images[0];
  const activeFabricObj = product.fabrics.find(
    (f) => f.name === selectedFabric
  );

  const whatsappHref = getWhatsAppUrl(
    `Hello Casa Luxe, I am interested in "${product.name}" (Fabric: ${selectedFabric}, Color: ${selectedColor}).`
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
      {/* Left: Image Gallery with Zoom */}
      <div className="lg:col-span-7">
        <div className="relative">
          <button
            type="button"
            onClick={() => setIsZoomed((prev) => !prev)}
            aria-label={isZoomed ? "Zoom out product image" : "Zoom in product image"}
            className="block w-full text-left overflow-hidden cursor-zoom-in focus:outline-none"
          >
            <LuxuryImage
              src={activeImage.src.replace(/\.jpg$/, ".webp")}
              alt={activeImage.alt}
              label={activeImage.label}
              dimensions="1400 x 1750"
              sizes="(max-width: 1024px) 100vw, 58vw"
              priority
              className="aspect-[4/5] w-full"
              imageClassName={`object-cover transition-transform duration-700 ease-out ${
                isZoomed ? "scale-150 cursor-zoom-out" : "scale-100"
              }`}
            />
          </button>

          <button
            type="button"
            onClick={() => setIsZoomed((prev) => !prev)}
            className="mt-3 border border-[#0A0A0A] px-4 py-2 text-[10px] font-light uppercase tracking-[0.14em] text-[#0A0A0A] transition-colors hover:bg-[#0A0A0A] hover:text-white cursor-pointer rounded-none"
          >
            {isZoomed ? "Reset Zoom" : "Tap Image to Zoom"}
          </button>
        </div>

        {product.images.length > 1 && (
          <div className="mt-5 grid grid-cols-3 sm:grid-cols-4 gap-3">
            {product.images.map((img, idx) => (
              <button
                key={img.src}
                type="button"
                onClick={() => {
                  setSelectedImageIdx(idx);
                  setIsZoomed(false);
                }}
                aria-label={`View ${img.label}`}
                className={`text-left transition-opacity cursor-pointer ${
                  idx === selectedImageIdx
                    ? "ring-1 ring-[#0A0A0A] opacity-100"
                    : "opacity-55 hover:opacity-90"
                }`}
              >
                <LuxuryImage
                  src={img.src.replace(/\.jpg$/, ".webp")}
                  alt={img.alt}
                  label={img.label}
                  dimensions="400 x 500"
                  sizes="150px"
                  className="aspect-[4/5] w-full"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Right: Specs, Fabric & Color Pickers, Sharp CTAs */}
      <div className="lg:col-span-5 flex flex-col justify-start">
        <p className="text-[10px] font-light uppercase tracking-[0.14em] text-[#9A7B4F]">
          {product.category} — {product.edition}
        </p>

        <h1 className="mt-3 font-serif text-4xl sm:text-5xl uppercase tracking-[0.04em] text-[#0A0A0A] leading-tight">
          {product.name}
        </h1>

        <p className="mt-5 text-base font-light tracking-wide text-[#9A7B4F]">
          {product.startingPriceLabel}
        </p>

        <div className="mt-6 h-px w-full bg-[#D6CDBF]" />

        <p className="mt-6 text-sm font-light leading-relaxed text-[#6A6A6A]">
          {product.description}
        </p>

        {/* Fabric Picker */}
        <div className="mt-8">
          <div className="flex items-baseline justify-between">
            <span className="text-[10px] font-light uppercase tracking-[0.14em] text-[#6A6A6A]">
              Fabric
            </span>
            <span className="text-xs font-light text-[#0A0A0A]">
              {selectedFabric}
            </span>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {product.fabrics.map((fabric) => {
              const active = fabric.name === selectedFabric;
              return (
                <button
                  key={fabric.name}
                  type="button"
                  onClick={() => setSelectedFabric(fabric.name)}
                  className={`px-4 py-2.5 text-[11px] font-light uppercase tracking-[0.14em] border transition-colors cursor-pointer rounded-none ${
                    active
                      ? "border-[#0A0A0A] bg-[#0A0A0A] text-white"
                      : "border-[#D6CDBF] bg-white text-[#0A0A0A] hover:border-[#0A0A0A]"
                  }`}
                >
                  {fabric.name}
                </button>
              );
            })}
          </div>
          {activeFabricObj && (
            <p className="mt-2.5 text-xs font-light text-[#6A6A6A]">
              {activeFabricObj.note}
            </p>
          )}
        </div>

        {/* Visual Color Swatches */}
        <div className="mt-8">
          <div className="flex items-baseline justify-between">
            <span className="text-[10px] font-light uppercase tracking-[0.14em] text-[#6A6A6A]">
              Color Swatch
            </span>
            <span className="text-xs font-light text-[#0A0A0A]">
              {selectedColor}
            </span>
          </div>
          <div className="mt-3 flex flex-wrap gap-3">
            {product.colors.map((color) => {
              const active = color.name === selectedColor;
              return (
                <button
                  key={color.name}
                  type="button"
                  onClick={() => setSelectedColor(color.name)}
                  aria-label={`Select color ${color.name}`}
                  title={color.name}
                  className={`p-1 border transition-colors cursor-pointer rounded-none ${
                    active
                      ? "border-[#0A0A0A]"
                      : "border-[#D6CDBF] hover:border-[#9A7B4F]"
                  }`}
                >
                  <span
                    className="block h-7 w-7 border border-[#0A0A0A]/15"
                    style={{ backgroundColor: color.hex }}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Sharp Corner CTAs */}
        <div className="mt-10 pt-8 border-t border-[#D6CDBF] flex flex-col gap-3.5">
          <button
            type="button"
            onClick={() =>
              openQuoteModal(
                product.category === "curtains" ? "Curtains" : "Sofas"
              )
            }
            className="w-full bg-[#0A0A0A] text-white border border-[#0A0A0A] py-4 text-[11px] font-light uppercase tracking-[0.14em] transition-colors duration-300 hover:bg-transparent hover:text-[#0A0A0A] cursor-pointer rounded-none"
          >
            Request a Quote
          </button>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-transparent text-[#0A0A0A] border border-[#0A0A0A] py-4 text-center text-[11px] font-light uppercase tracking-[0.14em] transition-colors duration-300 hover:bg-[#0A0A0A] hover:text-white rounded-none"
          >
            WhatsApp about this product
          </a>
        </div>
      </div>
    </div>
  );
}
