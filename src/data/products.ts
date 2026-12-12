export type CardCollectionTag = "Signature" | "Metal" | "Minimal" | "Custom";

export interface ProductFinish {
  name: string;
  hex: string;
  style: string;
}

export interface Product {
  id: string;
  name: string;
  category: "Cards";
  collectionTag: CardCollectionTag;
  visualVariant: "signature" | "metal" | "monolith" | "custom";
  tagline: string;
  description: string;
  price: number;
  currency: string;
  defaultFinish: string;
  finishes: ProductFinish[];
  material: string;
  image: string;
  gallery: string[];
  specs: { label: string; value: string }[];
  badge?: string;
  featured?: boolean;
  releaseOrder?: number;
}

const CARD_FINISH_SETS: Record<string, ProductFinish[]> = {
  dark: [
    { name: "Space Black", hex: "#19191B", style: "from-zinc-900 to-black" },
    { name: "Midnight Navy", hex: "#182B49", style: "from-slate-800 to-slate-950" },
    { name: "Midnight Grey", hex: "#2C2D30", style: "from-zinc-800 to-zinc-950" },
    { name: "Brushed Silver", hex: "#7E8287", style: "from-zinc-400 to-zinc-600" },
  ],
  metal: [
    { name: "Brushed Silver", hex: "#9BA1A6", style: "from-slate-300 to-slate-500" },
    { name: "Space Black", hex: "#19191B", style: "from-zinc-900 to-black" },
    { name: "Midnight Navy", hex: "#182B49", style: "from-slate-800 to-slate-950" },
    { name: "Matte Gold", hex: "#B89B6A", style: "from-amber-700 to-yellow-600" },
  ],
  gold: [
    { name: "Matte Gold", hex: "#B89B6A", style: "from-amber-700 to-yellow-600" },
    { name: "Space Black", hex: "#19191B", style: "from-zinc-900 to-black" },
    { name: "Brushed Silver", hex: "#7E8287", style: "from-zinc-400 to-zinc-600" },
    { name: "Midnight Grey", hex: "#2C2D30", style: "from-zinc-800 to-zinc-950" },
  ],
};

export const CARDS_COLLECTION: Product[] = [
  {
    id: "signature-card",
    name: "Nexus Signature Card",
    category: "Cards",
    collectionTag: "Signature",
    visualVariant: "signature",
    releaseOrder: 1,
    tagline: "Soft-touch matte polymer with precision UV-printed typography.",
    description:
      "Built for daily carry in a standard wallet slot. Features a fingerprint-resistant matte polymer body, crisp double-sided UV printing, and chamfered edges.",
    price: 39,
    currency: "INR",
    defaultFinish: "Space Black",
    finishes: CARD_FINISH_SETS.dark,
    material: "Matte Recycled PVC (0.84 mm)",
    image: "/images/card3.png",
    gallery: ["/images/card3.png", "/images/card1.png", "/images/hero-card.jpg"],
    specs: [
      { label: "Dimensions", value: "85.6 × 54.0 × 0.84 mm" },
      { label: "Print Method", value: "Double-Sided UV Print" },
      { label: "Finish", value: "Satin Matte Soft-Touch" },
      { label: "Edge Profile", value: "Precision Chamfered" },
    ],
    badge: "Flagship",
    featured: true,
  },
  {
    id: "metal-edition",
    name: "Brushed Steel Edition",
    category: "Cards",
    collectionTag: "Metal",
    visualVariant: "metal",
    releaseOrder: 2,
    tagline: "Solid 304 stainless steel with deep laser-etched typography.",
    description:
      "Precision-milled from architectural stainless steel with a weighted 28g handfeel, brushed satin grain, and permanent fiber-laser engraving.",
    price: 89,
    currency: "INR",
    defaultFinish: "Brushed Silver",
    finishes: CARD_FINISH_SETS.metal,
    material: "304 Brushed Stainless Steel (0.8 mm)",
    image: "/images/card5.png",
    gallery: ["/images/card5.png", "/images/cards-metal-studio.jpg", "/images/hero-card.jpg"],
    specs: [
      { label: "Dimensions", value: "85.6 × 54.0 × 0.80 mm" },
      { label: "Print Method", value: "Deep Fiber-Laser Etching" },
      { label: "Weight", value: "28 g" },
      { label: "Finish", value: "Architectural Brushed Grain" },
    ],
    badge: "Metal",
    featured: true,
  },
  {
    id: "monolith-card",
    name: "Monolith Matte Card",
    category: "Cards",
    collectionTag: "Minimal",
    visualVariant: "monolith",
    releaseOrder: 3,
    tagline: "Split-plane geometric card in ultra-matte carbon polymer.",
    description:
      "An architectural study in restraint. Features a two-tone tactile split surface with spot-gloss accents and minimalist typographic hierarchy.",
    price: 49,
    currency: "INR",
    defaultFinish: "Midnight Grey",
    finishes: CARD_FINISH_SETS.dark,
    material: "Carbon-Filled Matte Polymer",
    image: "/images/card11.png",
    gallery: ["/images/card11.png", "/images/hero-card.jpg", "/images/card3.png"],
    specs: [
      { label: "Dimensions", value: "85.6 × 54.0 × 0.84 mm" },
      { label: "Print Method", value: "Spot-Gloss + Matte UV" },
      { label: "Surface", value: "Split-Plane Tactile" },
      { label: "Durability", value: "Water & Scuff Resistant" },
    ],
    featured: true,
  },
  {
    id: "studio-custom-card",
    name: "Studio Custom Card",
    category: "Cards",
    collectionTag: "Custom",
    visualVariant: "custom",
    releaseOrder: 4,
    tagline: "Bespoke monogrammed card with edge-to-edge custom artwork.",
    description:
      "Tailored for independent studios and founders. Upload your own mark or typography layout for precision small-batch printing.",
    price: 59,
    currency: "INR",
    defaultFinish: "Midnight Navy",
    finishes: CARD_FINISH_SETS.dark,
    material: "Archival Matte Polymer (0.84 mm)",
    image: "/images/card1.png",
    gallery: ["/images/card1.png", "/images/card7.png", "/images/card2.png"],
    specs: [
      { label: "Dimensions", value: "85.6 × 54.0 × 0.84 mm" },
      { label: "Print Method", value: "Full-Bleed Custom UV" },
      { label: "Customization", value: "Logo, Monogram & Back Layout" },
      { label: "Turnaround", value: "Ships in 48 Hours" },
    ],
    badge: "Custom",
    featured: true,
  },
  {
    id: "anodized-aluminum-card",
    name: "Anodized Aluminum Card",
    category: "Cards",
    collectionTag: "Metal",
    visualVariant: "metal",
    releaseOrder: 5,
    tagline: "Featherweight bead-blasted aluminum with crisp laser contrast.",
    description:
      "CNC-finished 6061 aluminum anodized for rich matte color depth and high-contrast white laser engraving.",
    price: 75,
    currency: "INR",
    defaultFinish: "Space Black",
    finishes: CARD_FINISH_SETS.metal,
    material: "6061 Anodized Aluminum (0.8 mm)",
    image: "/images/card10.png",
    gallery: ["/images/card10.png", "/images/card5.png", "/images/cards-metal-studio.jpg"],
    specs: [
      { label: "Dimensions", value: "85.6 × 54.0 × 0.80 mm" },
      { label: "Print Method", value: "High-Contrast Laser Etch" },
      { label: "Weight", value: "14 g" },
      { label: "Finish", value: "Bead-Blasted Anodized" },
    ],
  },
  {
    id: "titanium-executive-card",
    name: "Titanium Reserve Card",
    category: "Cards",
    collectionTag: "Metal",
    visualVariant: "metal",
    releaseOrder: 6,
    tagline: "Grade-5 brushed titanium engineered for lifelong carry.",
    description:
      "Our flagship metal card. Milled from aerospace-grade titanium with a raw satin sheen and permanent micro-engraved detail.",
    price: 135,
    currency: "INR",
    defaultFinish: "Brushed Silver",
    finishes: CARD_FINISH_SETS.metal,
    material: "Grade-5 Titanium Alloy (0.8 mm)",
    image: "/images/card6.png",
    gallery: ["/images/card6.png", "/images/cards-metal-studio.jpg", "/images/hero-card.jpg"],
    specs: [
      { label: "Dimensions", value: "85.6 × 54.0 × 0.80 mm" },
      { label: "Print Method", value: "Precision Micro-Engraving" },
      { label: "Weight", value: "19 g" },
      { label: "Finish", value: "Raw Brushed Titanium" },
    ],
    badge: "Reserve",
  },
  {
    id: "carbon-weave-card",
    name: "Carbon Weave Card",
    category: "Cards",
    collectionTag: "Signature",
    visualVariant: "signature",
    releaseOrder: 7,
    tagline: "Woven carbon-composite core with satin matte lamination.",
    description:
      "Rigid, ultra-thin carbon composite card with subtle diagonal weave texture and crisp metallic ink accents.",
    price: 69,
    currency: "INR",
    defaultFinish: "Space Black",
    finishes: CARD_FINISH_SETS.dark,
    material: "3K Carbon Composite (0.76 mm)",
    image: "/images/card10.png",
    gallery: ["/images/card10.png", "/images/card11.png", "/images/hero-card.jpg"],
    specs: [
      { label: "Dimensions", value: "85.6 × 54.0 × 0.76 mm" },
      { label: "Print Method", value: "Metallic Ink + Matte Coat" },
      { label: "Weight", value: "8 g" },
      { label: "Finish", value: "Satin Carbon Weave" },
    ],
  },
  {
    id: "team-pack-5",
    name: "Studio Team Pack (5×)",
    category: "Cards",
    collectionTag: "Custom",
    visualVariant: "custom",
    releaseOrder: 8,
    tagline: "Five individually personalized cards for studios and teams.",
    description:
      "Consistent brand typography across your entire team. Each card is individually customized with each member's name, role, and contact details.",
    price: 165,
    currency: "INR",
    defaultFinish: "Space Black",
    finishes: CARD_FINISH_SETS.dark,
    material: "Matte Recycled PVC (5× Pack)",
    image: "/images/card8.png",
    gallery: ["/images/card8.png", "/images/card9.png", "/images/card1.png"],
    specs: [
      { label: "Contents", value: "5× Personalized Cards" },
      { label: "Print Method", value: "Double-Sided UV Print" },
      { label: "Individual Names", value: "Included per card" },
      { label: "Turnaround", value: "Ships in 48 Hours" },
    ],
    badge: "Team Pack",
  },
  {
    id: "minimal-axis-card",
    name: "Minimal Axis Card",
    category: "Cards",
    collectionTag: "Minimal",
    visualVariant: "monolith",
    releaseOrder: 9,
    tagline: "Swiss-grid typographic card on heavy matte stock.",
    description:
      "Designed around strict Swiss grid proportions with generous negative space and crisp monochrome printing.",
    price: 45,
    currency: "INR",
    defaultFinish: "Space Black",
    finishes: CARD_FINISH_SETS.dark,
    material: "Heavy Matte Polymer (0.84 mm)",
    image: "/images/card2.png",
    gallery: ["/images/card2.png", "/images/card7.png", "/images/hero-card.jpg"],
    specs: [
      { label: "Dimensions", value: "85.6 × 54.0 × 0.84 mm" },
      { label: "Print Method", value: "High-Density Matte UV" },
      { label: "Grid", value: "Swiss Asymmetric Layout" },
      { label: "Finish", value: "Anti-Glare Satin" },
    ],
  },
  {
    id: "brass-reserve-card",
    name: "Brushed Brass Card",
    category: "Cards",
    collectionTag: "Metal",
    visualVariant: "metal",
    releaseOrder: 10,
    tagline: "Warm architectural brass with deep-cut dark engraving.",
    description:
      "Solid C260 brass finished in a warm satin patina that develops character over years of pocket carry.",
    price: 115,
    currency: "INR",
    defaultFinish: "Matte Gold",
    finishes: CARD_FINISH_SETS.gold,
    material: "Solid C260 Brushed Brass (0.8 mm)",
    image: "/images/card4.png",
    gallery: ["/images/card4.png", "/images/cards-metal-studio.jpg", "/images/card5.png"],
    specs: [
      { label: "Dimensions", value: "85.6 × 54.0 × 0.80 mm" },
      { label: "Print Method", value: "Deep-Cut Dark Engraving" },
      { label: "Weight", value: "30 g" },
      { label: "Finish", value: "Warm Satin Brass" },
    ],
  },
  {
    id: "event-pass-card",
    name: "Studio Event Card",
    category: "Cards",
    collectionTag: "Custom",
    visualVariant: "custom",
    releaseOrder: 11,
    tagline: "Crisp branded cards tailored for launches, galleries, and conferences.",
    description:
      "Designed for high-volume studio introductions and event handouts with bold brand marks and clean contact blocks.",
    price: 34,
    currency: "INR",
    defaultFinish: "Midnight Navy",
    finishes: CARD_FINISH_SETS.dark,
    material: "Matte Polymer Stock (0.84 mm)",
    image: "/images/card7.png",
    gallery: ["/images/card7.png", "/images/card1.png", "/images/card8.png"],
    specs: [
      { label: "Dimensions", value: "85.6 × 54.0 × 0.84 mm" },
      { label: "Print Method", value: "Full-Color UV Print" },
      { label: "Finish", value: "Scuff-Resistant Matte" },
      { label: "Turnaround", value: "Ships in 48 Hours" },
    ],
  },
  {
    id: "satin-slate-card",
    name: "Satin Slate Card",
    category: "Cards",
    collectionTag: "Minimal",
    visualVariant: "monolith",
    releaseOrder: 12,
    tagline: "Deep slate matte card with subtle tonal spot-varnish.",
    description:
      "Understated tonal contrast pairing a deep slate matte base with raised spot-varnish typography.",
    price: 49,
    currency: "INR",
    defaultFinish: "Midnight Grey",
    finishes: CARD_FINISH_SETS.dark,
    material: "Matte Polymer + Spot Varnish",
    image: "/images/card9.png",
    gallery: ["/images/card9.png", "/images/card8.png", "/images/card3.png"],
    specs: [
      { label: "Dimensions", value: "85.6 × 54.0 × 0.84 mm" },
      { label: "Print Method", value: "Tactile Raised Spot-UV" },
      { label: "Finish", value: "Deep Slate Satin" },
      { label: "Edge Profile", value: "Smooth Matte" },
    ],
  },
];

export const PRODUCTS: Product[] = CARDS_COLLECTION.filter((p) => p.featured);

export const ALL_CATALOG_PRODUCTS: Product[] = CARDS_COLLECTION;
