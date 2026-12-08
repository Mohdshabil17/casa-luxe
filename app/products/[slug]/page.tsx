// Dynamic product detail page styled in light warm quiet-luxury.

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductDetailView } from "@/components/ProductDetailView";
import { PRODUCTS, getProductBySlug } from "@/lib/products";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return { title: "Product Not Found" };
  }

  return {
    title: `${product.name} | ${
      product.category === "curtains" ? "Curtains" : "Sofas"
    }`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const backHref = product.category === "curtains" ? "/curtains" : "/sofas";
  const backLabel =
    product.category === "curtains" ? "Back to Curtains" : "Back to Sofas";

  return (
    <div className="bg-white mx-auto max-w-6xl px-5 sm:px-8 pt-28 pb-20 sm:pt-32 sm:pb-28">
      <div className="mb-8">
        <Link
          href={backHref}
          className="text-[11px] font-light uppercase tracking-[0.14em] text-[#9A7B4F] transition-colors hover:text-[#0A0A0A]"
        >
          &larr; {backLabel}
        </Link>
      </div>

      <ProductDetailView product={product} />
    </div>
  );
}
