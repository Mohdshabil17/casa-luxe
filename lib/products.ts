// Product catalog using real uploaded Casa Luxe WebP files with EDIT ME placeholders for names and prices.

export type ProductCategory = "curtains" | "sofas";

export interface FabricOption {
  name: string;
  note: string;
}

export interface ColorOption {
  name: string;
  hex: string;
}

export interface ProductImage {
  src: string;
  alt: string;
  label: string;
}

export interface Product {
  name: string;
  category: ProductCategory;
  slug: string;
  edition: "Custom-Made" | "Ready-Made" | "Custom & Ready-Made";
  startingPriceLabel: string;
  description: string;
  fabrics: FabricOption[];
  colors: ColorOption[];
  images: ProductImage[];
}

export const PRODUCTS: Product[] = [
  // --- CURTAINS (6 PRODUCTS USING REAL UPLOADED PHOTOS) ---
  {
    name: "EDIT ME — Double-Height Sheer & Taupe",
    category: "curtains",
    slug: "curtain-double-height-sheer",
    edition: "Custom-Made",
    startingPriceLabel: "Starting from AED [EDIT ME]",
    description:
      "EDIT ME: Floor-to-ceiling sheer drapery tailored for double-height Dubai living rooms, paired with soft natural daylight filtering.",
    fabrics: [
      { name: "Textured Sheer Linen", note: "Airy open weave (EDIT ME)" },
      { name: "Neutral Weave", note: "See attached fabric swatch photo" },
    ],
    colors: [
      { name: "Warm Ivory", hex: "#EBE5DB" },
      { name: "Taupe", hex: "#9E9284" },
      { name: "Charcoal", hex: "#383633" },
    ],
    images: [
      {
        src: "/images/hero/hero-double-height-curtains-sofa-mobile.webp",
        alt: "Double-height living room with tall sheer curtains and beige modular sofa",
        label: "Double-Height Sheer Installation",
      },
      {
        src: "/images/fabrics/fabric-swatches-textured-neutrals-01.webp",
        alt: "Woven neutral, grey, emerald, and terracotta fabric swatch samples",
        label: "Fabric Swatch Options",
      },
    ],
  },
  {
    name: "EDIT ME — Bedroom Sheer & Blackout",
    category: "curtains",
    slug: "curtain-bedroom-sheer-taupe",
    edition: "Custom & Ready-Made",
    startingPriceLabel: "Starting from AED [EDIT ME]",
    description:
      "EDIT ME: Layered white sheer voile and taupe blackout side panels for serene bedroom light control.",
    fabrics: [
      { name: "Sheer Voile + Blackout", note: "Dual-track bedroom pairing" },
      { name: "Woven Neutral Swatch", note: "Available in matte earth tones" },
    ],
    colors: [
      { name: "Pure White", hex: "#F7F5F0" },
      { name: "Taupe", hex: "#8E8070" },
      { name: "Deep Bronze", hex: "#6E5A44" },
    ],
    images: [
      {
        src: "/images/curtains/curtain-bedroom-sheer-taupe-01.webp",
        alt: "Luxury bedroom with full-height white sheer curtains and taupe blackout drapery",
        label: "Bedroom Sheer & Blackout",
      },
      {
        src: "/images/fabrics/fabric-swatches-textured-neutrals-01.webp",
        alt: "Clipped woven curtain and upholstery fabric swatches",
        label: "Fabric Swatch Options",
      },
    ],
  },
  {
    name: "EDIT ME — Coastal White Sheer",
    category: "curtains",
    slug: "curtain-coastal-white-sheer",
    edition: "Custom & Ready-Made",
    startingPriceLabel: "Starting from AED [EDIT ME]",
    description:
      "EDIT ME: Crisp white sheer curtains framing balcony and sea-view glass doors with soft movement.",
    fabrics: [
      { name: "Breezy Sheer Voile", note: "Lightweight coastal drape" },
      { name: "Linen-Blend Sheer", note: "Subtle natural slub" },
    ],
    colors: [
      { name: "White", hex: "#FFFFFF" },
      { name: "Warm Cream", hex: "#EBE5DB" },
    ],
    images: [
      {
        src: "/images/curtains/curtain-coastal-white-sheer-02.webp",
        alt: "Minimalist coastal suite with white sheer curtains opening to ocean balcony",
        label: "Coastal White Sheer",
      },
      {
        src: "/images/fabrics/fabric-swatches-textured-neutrals-01.webp",
        alt: "Textured neutral fabric swatch collection",
        label: "Fabric Swatch Options",
      },
    ],
  },
  {
    name: "EDIT ME — Arched Window Classic Drape",
    category: "curtains",
    slug: "curtain-arched-bedroom-beige",
    edition: "Custom-Made",
    startingPriceLabel: "Starting from AED [EDIT ME]",
    description:
      "EDIT ME: Tailored beige and sand drapery designed for arched windows and classic suite proportions.",
    fabrics: [
      { name: "Woven Beige Drape", note: "Warm matte finish" },
      { name: "Sheer Inner Layer", note: "Filtered daylight privacy" },
    ],
    colors: [
      { name: "Beige", hex: "#D6CDBF" },
      { name: "Bronze", hex: "#9A7B4F" },
      { name: "Ivory", hex: "#F4EFE6" },
    ],
    images: [
      {
        src: "/images/curtains/curtain-arched-bedroom-beige-03.webp",
        alt: "Classic bedroom with arched windows dressed in layered beige sheer and blackout curtains",
        label: "Arched Window Drapery",
      },
      {
        src: "/images/fabrics/fabric-swatches-textured-neutrals-01.webp",
        alt: "Woven curtain fabric swatches on dark table",
        label: "Fabric Swatch Options",
      },
    ],
  },
  {
    name: "EDIT ME — Oceanfront Full-Height Sheer",
    category: "curtains",
    slug: "curtain-oceanfront-full-height",
    edition: "Custom-Made",
    startingPriceLabel: "Starting from AED [EDIT ME]",
    description:
      "EDIT ME: Tall white sheer panels tailored for double-height coastal villas and panoramic terrace glass.",
    fabrics: [
      { name: "Fine Sheer Linen", note: "Soft vertical fall" },
      { name: "Acoustic Dimout", note: "Optional secondary track" },
    ],
    colors: [
      { name: "Pure Ivory", hex: "#F7F4EE" },
      { name: "Sand", hex: "#D6CDBF" },
    ],
    images: [
      {
        src: "/images/hero/hero-living-room-ocean-curtains.webp",
        alt: "Oceanfront villa living room with double-height white sheer curtains",
        label: "Oceanfront Full-Height Sheer",
      },
      {
        src: "/images/fabrics/fabric-swatches-textured-neutrals-01.webp",
        alt: "Neutral and dark woven fabric swatches",
        label: "Fabric Swatch Options",
      },
    ],
  },
  {
    name: "EDIT ME — Track vs Bronze Rod Drapery",
    category: "curtains",
    slug: "curtain-track-or-rod-style",
    edition: "Custom & Ready-Made",
    startingPriceLabel: "Starting from AED [EDIT ME]",
    description:
      "EDIT ME: Available with concealed ceiling tracks for crisp wave pleats or classic bronze rods for warm metallic accents.",
    fabrics: [
      { name: "Wave-Pleat Sheer", note: "Minimalist ceiling track" },
      { name: "Bronze Jacquard", note: "Rich warm rod-mounted drape" },
    ],
    colors: [
      { name: "Ivory", hex: "#EBE5DB" },
      { name: "Bronze", hex: "#9A7B4F" },
    ],
    images: [
      {
        src: "/images/gallery/gallery-curtains-sofa-comparison-01.webp",
        alt: "Side-by-side comparison of white ceiling-track sheer curtains and bronze rod-mounted curtains",
        label: "Track vs Bronze Rod Comparison",
      },
      {
        src: "/images/fabrics/fabric-swatches-textured-neutrals-01.webp",
        alt: "Woven fabric swatch samples",
        label: "Fabric Swatch Options",
      },
    ],
  },

  // --- SOFAS & UPHOLSTERY (6 PRODUCTS USING REAL UPLOADED PHOTOS) ---
  {
    name: "EDIT ME — Curved Oceanfront Sectional",
    category: "sofas",
    slug: "sofa-curved-ivory-sectional",
    edition: "Custom & Ready-Made",
    startingPriceLabel: "Starting from AED [EDIT ME]",
    description:
      "EDIT ME: Sculptural curved ivory sectional sofa tailored for open-plan oceanfront villas and sunlit reception rooms.",
    fabrics: [
      { name: "Ivory Textured Weave", note: "Soft neutral upholstery" },
      { name: "Woven Neutral Swatch", note: "Available in 6 earth tones" },
    ],
    colors: [
      { name: "Ivory", hex: "#F4EFE6" },
      { name: "Beige", hex: "#D6CDBF" },
      { name: "Warm Grey", hex: "#8B8680" },
    ],
    images: [
      {
        src: "/images/hero/hero-living-room-ocean-curtains.webp",
        alt: "Curved ivory sectional sofa in a bright oceanfront Dubai living room",
        label: "Curved Ivory Sectional",
      },
      {
        src: "/images/fabrics/fabric-swatches-textured-neutrals-01.webp",
        alt: "Woven sofa upholstery fabric swatches",
        label: "Upholstery Swatches",
      },
    ],
  },
  {
    name: "EDIT ME — Modular Beige Living Sofa",
    category: "sofas",
    slug: "sofa-modular-beige-living",
    edition: "Custom-Made",
    startingPriceLabel: "Starting from AED [EDIT ME]",
    description:
      "EDIT ME: Low-profile L-shaped modular sofa with integrated dark timber side shelf and deep lounge cushions.",
    fabrics: [
      { name: "Brushed Beige Weave", note: "Soft tactile finish" },
      { name: "Performance Linen", note: "Durable family upholstery" },
    ],
    colors: [
      { name: "Beige", hex: "#D6CDBF" },
      { name: "Warm Taupe", hex: "#9E9284" },
      { name: "Charcoal", hex: "#383633" },
    ],
    images: [
      {
        src: "/images/hero/hero-double-height-curtains-sofa-mobile.webp",
        alt: "Beige modular L-shaped sofa with integrated dark wood shelf in double-height living room",
        label: "Modular Beige Sofa",
      },
      {
        src: "/images/fabrics/fabric-swatches-textured-neutrals-01.webp",
        alt: "Upholstery fabric swatch samples",
        label: "Upholstery Swatches",
      },
    ],
  },
  {
    name: "EDIT ME — Neutral Living Room Sofa",
    category: "sofas",
    slug: "sofa-neutral-living-room",
    edition: "Custom & Ready-Made",
    startingPriceLabel: "Starting from AED [EDIT ME]",
    description:
      "EDIT ME: Clean-lined apartment sofa in warm beige upholstery, paired with tailored throw cushions.",
    fabrics: [
      { name: "Woven Linen Blend", note: "Breathable everyday weave" },
      { name: "Textured Chenille", note: "Warm matte hand" },
    ],
    colors: [
      { name: "Sand", hex: "#D6CDBF" },
      { name: "Espresso", hex: "#4A3F37" },
    ],
    images: [
      {
        src: "/images/gallery/gallery-curtains-sofa-comparison-01.webp",
        alt: "Neutral beige sofa and glass coffee table in a bright living room",
        label: "Neutral Living Room Sofa",
      },
      {
        src: "/images/fabrics/fabric-swatches-textured-neutrals-01.webp",
        alt: "Neutral and charcoal upholstery swatches",
        label: "Upholstery Swatches",
      },
    ],
  },
  {
    name: "EDIT ME — Upholstered Channel Headboard",
    category: "sofas",
    slug: "sofa-upholstered-headboard-panel",
    edition: "Custom-Made",
    startingPriceLabel: "Starting from AED [EDIT ME]",
    description:
      "EDIT ME: Custom-upholstered vertical channel-tufted headboard and matching padded bed base (custom upholstery commission).",
    fabrics: [
      { name: "Soft Woven Beige", note: "Tailored vertical channels" },
      { name: "Neutral Upholstery", note: "Matches bespoke sofa fabrics" },
    ],
    colors: [
      { name: "Warm Beige", hex: "#D6CDBF" },
      { name: "Stone", hex: "#A89F91" },
    ],
    images: [
      {
        src: "/images/sofas/upholstered-beige-headboard-detail-01.webp",
        alt: "Custom upholstered vertical channel-tufted beige headboard and padded bed frame",
        label: "Upholstered Channel Headboard",
      },
      {
        src: "/images/fabrics/fabric-swatches-textured-neutrals-01.webp",
        alt: "Upholstery fabric swatches",
        label: "Upholstery Swatches",
      },
    ],
  },
  {
    name: "EDIT ME — Minimalist Lounge Chair Pair",
    category: "sofas",
    slug: "sofa-minimalist-lounge-pair",
    edition: "Custom & Ready-Made",
    startingPriceLabel: "Starting from AED [EDIT ME]",
    description:
      "EDIT ME: Black steel-frame accent lounge chair with deep plush cushion, crafted to pair with custom sofas.",
    fabrics: [
      { name: "Brushed Velvet", note: "Soft matte sheen" },
      { name: "Woven Taupe", note: "Structured cushion fill" },
    ],
    colors: [
      { name: "Taupe", hex: "#7A6F64" },
      { name: "Charcoal", hex: "#2F2E2C" },
    ],
    images: [
      {
        src: "/images/curtains/curtain-coastal-white-sheer-02.webp",
        alt: "Black-framed lounge chair with plush taupe cushion beside sheer balcony curtains",
        label: "Minimalist Lounge Chair",
      },
      {
        src: "/images/fabrics/fabric-swatches-textured-neutrals-01.webp",
        alt: "Woven upholstery swatches",
        label: "Upholstery Swatches",
      },
    ],
  },
  {
    name: "EDIT ME — Classic Suite Accent Chair",
    category: "sofas",
    slug: "sofa-classic-accent-chair",
    edition: "Custom-Made",
    startingPriceLabel: "Starting from AED [EDIT ME]",
    description:
      "EDIT ME: Tailored wing-profile accent armchair upholstered in striped neutral weave for bedrooms and salons.",
    fabrics: [
      { name: "Striped Jacquard", note: "Classic tailored upholstery" },
      { name: "Textured Neutral", note: "See swatch library" },
    ],
    colors: [
      { name: "Bronze Stripe", hex: "#9A7B4F" },
      { name: "Warm Beige", hex: "#D6CDBF" },
    ],
    images: [
      {
        src: "/images/curtains/curtain-arched-bedroom-beige-03.webp",
        alt: "Upholstered striped accent armchair beside tall beige curtains",
        label: "Classic Accent Armchair",
      },
      {
        src: "/images/fabrics/fabric-swatches-textured-neutrals-01.webp",
        alt: "Upholstery swatch samples",
        label: "Upholstery Swatches",
      },
    ],
  },
];

export function getProductsByCategory(category: ProductCategory): Product[] {
  return PRODUCTS.filter((product) => product.category === category);
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}
