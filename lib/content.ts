// Centralizes Casa Luxe process steps, real gallery items, and review placeholders.

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export type GalleryFilterCategory = "all" | "curtains" | "sofas" | "before-after";

export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  location: string;
  category: Exclude<GalleryFilterCategory, "all">;
  dimensions: string;
  aspectClass: string;
}

export interface ReviewSlot {
  id: string;
  clientLabel: string;
  residenceLabel: string;
  quotePlaceholder: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Measure",
    description:
      "Book a private visit anywhere in Dubai. We take exact architectural measurements and evaluate natural light.",
  },
  {
    step: "02",
    title: "Choose",
    description:
      "Review physical fabric swatches, pleat styles, and sofa silhouettes in the actual light of your room.",
  },
  {
    step: "03",
    title: "Make",
    description:
      "Our atelier cuts, tailors, and upholsters each piece to specification with strict quality checks.",
  },
  {
    step: "04",
    title: "Install",
    description:
      "We deliver, steam, hang, and align every curtain and sofa—leaving your home ready to live in.",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g-01",
    src: "/images/hero/hero-living-room-ocean-curtains.webp",
    title: "Oceanfront Double-Height Sheer & Curved Sofa",
    location: "Dubai Residence",
    category: "curtains",
    dimensions: "1024 x 754",
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "g-02",
    src: "/images/hero/hero-double-height-curtains-sofa-mobile.webp",
    title: "Double-Height Taupe Sheers & Modular Sofa",
    location: "Dubai Villa",
    category: "sofas",
    dimensions: "850 x 1024",
    aspectClass: "aspect-[4/5]",
  },
  {
    id: "g-03",
    src: "/images/curtains/curtain-bedroom-sheer-taupe-01.webp",
    title: "Bedroom Sheer & Taupe Blackout",
    location: "Dubai Residence",
    category: "curtains",
    dimensions: "1024 x 673",
    aspectClass: "aspect-[3/2]",
  },
  {
    id: "g-04",
    src: "/images/curtains/curtain-coastal-white-sheer-02.webp",
    title: "Minimalist Coastal White Sheer",
    location: "Dubai Residence",
    category: "curtains",
    dimensions: "898 x 1024",
    aspectClass: "aspect-[4/5]",
  },
  {
    id: "g-05",
    src: "/images/curtains/curtain-arched-bedroom-beige-03.webp",
    title: "Arched Window Layered Beige Drapery",
    location: "Dubai Suite",
    category: "curtains",
    dimensions: "1024 x 664",
    aspectClass: "aspect-[3/2]",
  },
  {
    id: "g-06",
    src: "/images/gallery/gallery-curtains-sofa-comparison-01.webp",
    title: "Wave-Pleat Track vs Bronze Rod Living Room",
    location: "Dubai Apartment",
    category: "before-after",
    dimensions: "770 x 1024",
    aspectClass: "aspect-[3/4]",
  },
  {
    id: "g-07",
    src: "/images/sofas/upholstered-beige-headboard-detail-01.webp",
    title: "Channel-Tufted Upholstered Headboard",
    location: "Custom Upholstery",
    category: "sofas",
    dimensions: "1024 x 667",
    aspectClass: "aspect-[3/2]",
  },
  {
    id: "g-08",
    src: "/images/fabrics/fabric-swatches-textured-neutrals-01.webp",
    title: "Curated Woven Fabric Swatch Library",
    location: "Casa Luxe Atelier",
    category: "sofas",
    dimensions: "470 x 288",
    aspectClass: "aspect-[16/10]",
  },
  {
    id: "g-09",
    src: "/images/before-after/curtain-before-after-split-01.webp",
    title: "Dark Blackout vs Sheer & Drapery Transformation",
    location: "Before & After",
    category: "before-after",
    dimensions: "1024 x 568",
    aspectClass: "aspect-[16/9]",
  },
];

export const REVIEW_SLOTS: ReviewSlot[] = [
  {
    id: "review-01",
    clientLabel: "[Client Name Placeholder]",
    residenceLabel: "[Villa / Apartment Location — e.g., Emirates Hills]",
    quotePlaceholder:
      "[Verified Client Review Placeholder — Add a real customer quote about their curtains or sofa installation.]",
  },
  {
    id: "review-02",
    clientLabel: "[Client Name Placeholder]",
    residenceLabel: "[Villa / Apartment Location — e.g., Dubai Marina]",
    quotePlaceholder:
      "[Verified Client Review Placeholder — Add a real customer quote about fabric quality, fit, or service.]",
  },
  {
    id: "review-03",
    clientLabel: "[Client Name Placeholder]",
    residenceLabel: "[Villa / Apartment Location — e.g., Palm Jumeirah]",
    quotePlaceholder:
      "[Verified Client Review Placeholder — Add a real customer quote from a completed project.]",
  },
];
