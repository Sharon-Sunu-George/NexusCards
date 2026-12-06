export type CardCollectionTag = "Signature" | "Metal" | "Minimal" | "Custom";
export type NfcCollectionTag =
  | "Smart Tags"
  | "Desk Stands"
  | "Wearables"
  | "Studio Kits";
export type NfcFormFactor = "disc" | "stand" | "band" | "kit";

export interface ProductFinish {
  name: string;
  hex: string;
  style: string;
}

export interface Product {
  id: string;
  name: string;
  category: "Cards" | "NFC Technology" | "Ecosystem";
  collectionTag?: CardCollectionTag | NfcCollectionTag;
  visualVariant?: "signature" | "metal" | "monolith" | "custom";
  nfcFormFactor?: NfcFormFactor;
  tagline: string;
  description: string;
  price: number;
  currency: string;
  defaultFinish: string;
  finishes: ProductFinish[];
  material: string;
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

const NFC_FINISH_SETS: Record<string, ProductFinish[]> = {
  obsidian: [
    { name: "Obsidian Matte", hex: "#232427", style: "from-zinc-800 to-zinc-900" },
    { name: "Chalk Ivory", hex: "#EAE6DD", style: "from-stone-100 to-stone-300" },
    { name: "Midnight Navy", hex: "#182B49", style: "from-slate-800 to-slate-950" },
    { name: "Brushed Silver", hex: "#8B9096", style: "from-zinc-400 to-zinc-600" },
  ],
  ivory: [
    { name: "Chalk Ivory", hex: "#EAE6DD", style: "from-stone-100 to-stone-300" },
    { name: "Obsidian Matte", hex: "#232427", style: "from-zinc-800 to-zinc-900" },
    { name: "Signal Crimson", hex: "#B83330", style: "from-red-700 to-red-900" },
    { name: "Midnight Navy", hex: "#182B49", style: "from-slate-800 to-slate-950" },
  ],
  navy: [
    { name: "Midnight Navy", hex: "#182B49", style: "from-slate-800 to-slate-950" },
    { name: "Obsidian Matte", hex: "#232427", style: "from-zinc-800 to-zinc-900" },
    { name: "Brushed Silver", hex: "#8B9096", style: "from-zinc-400 to-zinc-600" },
    { name: "Chalk Ivory", hex: "#EAE6DD", style: "from-stone-100 to-stone-300" },
  ],
};

export const PRODUCTS: Product[] = [
  {
    id: "signature-card",
    name: "Nexus Signature Card",
    category: "Cards",
    collectionTag: "Signature",
    visualVariant: "signature",
    releaseOrder: 1,
    tagline: "Soft-touch matte PVC with embedded NTAG216 and dynamic QR.",
    description:
      "Built for daily carry in a standard wallet slot. Features a fingerprint-resistant matte polymer body, 13.56 MHz dual-core NFC antenna, and laser-etched QR fallback on the reverse.",
    price: 39,
    currency: "INR",
    defaultFinish: "Space Black",
    finishes: CARD_FINISH_SETS.dark,
    material: "Matte Recycled PVC (0.84 mm)",
    specs: [
      { label: "Dimensions", value: "85.6 × 53.98 × 0.84 mm (ISO CR80)" },
      { label: "NFC Chip", value: "NTAG216 • 13.56 MHz (888 bytes)" },
      { label: "Compatibility", value: "iPhone XS+ & Android (no app)" },
      { label: "Fallback", value: "Laser-etched dynamic QR code" },
    ],
    badge: "Bestseller",
    featured: true,
  },
  {
    id: "metal-edition",
    name: "Brushed Steel Edition",
    category: "Cards",
    collectionTag: "Metal",
    visualVariant: "metal",
    releaseOrder: 2,
    tagline: "CNC-chamfered 316L stainless steel with hybrid NFC core.",
    description:
      "24 grams of precision-machined stainless steel with a directional brushed grain and diamond-cut bevels. Engineered with an acoustic-shielded rear NFC window for reliable single-tap reads.",
    price: 89,
    currency: "INR",
    defaultFinish: "Brushed Silver",
    finishes: CARD_FINISH_SETS.metal,
    material: "316L Stainless Steel + Polymer Core",
    specs: [
      { label: "Dimensions", value: "85.6 × 53.98 × 1.0 mm (24 g)" },
      { label: "NFC Chip", value: "NTAG216 • Anti-metal shielded" },
      { label: "Engraving", value: "Deep fiber-laser mark" },
      { label: "Compatibility", value: "iOS & Android, zero app required" },
    ],
    badge: "Flagship",
    featured: true,
  },
  {
    id: "nfc-smart-tag",
    name: "Studio Smart Disc",
    category: "NFC Technology",
    collectionTag: "Smart Tags",
    nfcFormFactor: "disc",
    releaseOrder: 1,
    tagline: "30 mm low-profile 3M tap disc for laptops, desks, and cases.",
    description:
      "An ultra-thin 1.2 mm matte disc with industrial 3M VHB backing. Stick it to a phone case, studio table, or equipment case for instant Wi-Fi sharing, portfolio links, or check-in flows.",
    price: 24,
    currency: "INR",
    defaultFinish: "Obsidian Matte",
    finishes: NFC_FINISH_SETS.obsidian,
    material: "Anodized Polycarbonate + 3M VHB",
    specs: [
      { label: "Dimensions", value: "30 mm diameter × 1.2 mm" },
      { label: "NFC Chip", value: "NTAG215 • 13.56 MHz" },
      { label: "Water Resistance", value: "IP68 sealed housing" },
      { label: "Mounting", value: "3M 300LSE adhesive backing" },
    ],
    badge: "Popular",
    featured: true,
  },
  {
    id: "contactless-collection",
    name: "Founder Studio Kit",
    category: "Ecosystem",
    visualVariant: "signature",
    releaseOrder: 4,
    tagline: "Brushed Steel Card + 2 Smart Discs + Weighted Desk Stand.",
    description:
      "Everything needed to unify in-person networking and studio reception. Pairs one custom-engraved Steel Card with two Smart Discs and a CNC aluminum Desk Stand synced to one profile.",
    price: 139,
    currency: "INR",
    defaultFinish: "Space Black",
    finishes: CARD_FINISH_SETS.dark,
    material: "316L Steel + Anodized Aluminum",
    specs: [
      { label: "Included", value: "1× Steel Card, 2× Discs, 1× Stand" },
      { label: "Profile Sync", value: "Managed from one web dashboard" },
      { label: "Analytics", value: "Tap count & link click tracking" },
      { label: "Warranty", value: "2-year hardware replacement" },
    ],
    badge: "Save 20%",
    featured: true,
  },
];

export const CARDS_COLLECTION: Product[] = [
  PRODUCTS[0],
  PRODUCTS[1],
  {
    id: "monolith-card",
    name: "Monolith Matte Card",
    category: "Cards",
    collectionTag: "Minimal",
    visualVariant: "monolith",
    releaseOrder: 3,
    tagline: "Split-plane architectural face with zero front branding.",
    description:
      "Designed for creatives and architects who prefer quiet geometry. Features a dual-finish satin/matte split face and hidden rear QR code.",
    price: 49,
    currency: "INR",
    defaultFinish: "Midnight Grey",
    finishes: CARD_FINISH_SETS.dark,
    material: "Dual-Finish Matte Polymer",
    specs: [
      { label: "Dimensions", value: "85.6 × 53.98 × 0.84 mm" },
      { label: "NFC Chip", value: "NTAG216 • 13.56 MHz" },
      { label: "Surface", value: "Anti-scuff satin coat" },
      { label: "Compatibility", value: "iOS & Android" },
    ],
  },
  {
    id: "studio-custom-card",
    name: "Custom Engraved Studio Card",
    category: "Cards",
    collectionTag: "Custom",
    visualVariant: "custom",
    releaseOrder: 4,
    tagline: "Your logo, wordmark, and role laser-etched to spec.",
    description:
      "Upload your vector SVG mark and customize alignment. Each card is individually fiber-laser engraved and pre-programmed to your team directory before shipping.",
    price: 95,
    currency: "INR",
    defaultFinish: "Matte Gold",
    finishes: CARD_FINISH_SETS.gold,
    material: "PVD-Coated Stainless Steel",
    specs: [
      { label: "Dimensions", value: "85.6 × 53.98 × 1.0 mm" },
      { label: "Customization", value: "Vector SVG front & back" },
      { label: "Turnaround", value: "Ships in 3–5 business days" },
      { label: "NFC Chip", value: "NTAG216 • Anti-metal" },
    ],
    badge: "Custom",
  },
  {
    id: "anodized-aluminum-card",
    name: "Anodized Aluminum Card",
    category: "Cards",
    collectionTag: "Metal",
    visualVariant: "metal",
    releaseOrder: 5,
    tagline: "Featherweight 12 g bead-blasted aluminum with crisp edges.",
    description:
      "Lighter than stainless steel with the same rigid metal feel. Bead-blasted anodized finish resists pocket scratches and daily wear.",
    price: 69,
    currency: "INR",
    defaultFinish: "Midnight Navy",
    finishes: CARD_FINISH_SETS.metal,
    material: "Bead-Blasted 6061 Aluminum",
    specs: [
      { label: "Dimensions", value: "85.6 × 53.98 × 0.9 mm (12 g)" },
      { label: "NFC Chip", value: "NTAG216 • 13.56 MHz" },
      { label: "Finish", value: "Type-II hard anodize" },
      { label: "Compatibility", value: "iOS & Android" },
    ],
  },
  {
    id: "titanium-executive-card",
    name: "Grade-5 Titanium Card",
    category: "Cards",
    collectionTag: "Metal",
    visualVariant: "metal",
    releaseOrder: 6,
    tagline: "Raw machined titanium with micro-etched serial number.",
    description:
      "Our most durable card. Milled from Grade-5 titanium alloy with a satin directional grain and recessed rear NFC inlay.",
    price: 129,
    currency: "INR",
    defaultFinish: "Brushed Silver",
    finishes: CARD_FINISH_SETS.metal,
    material: "Grade-5 Titanium Alloy",
    specs: [
      { label: "Dimensions", value: "85.6 × 53.98 × 1.0 mm (18 g)" },
      { label: "NFC Chip", value: "NTAG216 • Shielded" },
      { label: "Engraving", value: "Precision fiber-laser" },
      { label: "Warranty", value: "Lifetime hardware guarantee" },
    ],
    badge: "Limited",
  },
  {
    id: "carbon-weave-card",
    name: "Forged Carbon Card",
    category: "Cards",
    collectionTag: "Signature",
    visualVariant: "signature",
    releaseOrder: 7,
    tagline: "Lightweight matte carbon composite with subtle weave.",
    description:
      "Rigid, ultra-light, and naturally RF-transparent—allowing 360-degree NFC read range without a rear cutout.",
    price: 75,
    currency: "INR",
    defaultFinish: "Space Black",
    finishes: CARD_FINISH_SETS.dark,
    material: "3K Matte Carbon Fiber",
    specs: [
      { label: "Dimensions", value: "85.6 × 53.98 × 0.85 mm (7 g)" },
      { label: "NFC Chip", value: "NTAG216 • Full-face read" },
      { label: "Compatibility", value: "iOS & Android" },
      { label: "Fallback", value: "UV-cured matte QR" },
    ],
  },
  {
    id: "team-pack-5",
    name: "Studio Team Pack (5 Cards)",
    category: "Cards",
    collectionTag: "Custom",
    visualVariant: "custom",
    releaseOrder: 8,
    tagline: "Five custom-branded cards with centralized team management.",
    description:
      "Equip your founding team or sales reps. Update titles, phone numbers, and CRM routing from one dashboard without reprinting cards.",
    price: 159,
    currency: "INR",
    defaultFinish: "Space Black",
    finishes: CARD_FINISH_SETS.dark,
    material: "Matte Polymer or Anodized Metal",
    specs: [
      { label: "Quantity", value: "5× Custom NFC Cards" },
      { label: "Management", value: "Centralized team directory" },
      { label: "CRM Sync", value: "vCard, HubSpot & CSV export" },
      { label: "Turnaround", value: "4 business days" },
    ],
    badge: "Teams",
  },
  {
    id: "minimal-axis-card",
    name: "Axis Grid Card",
    category: "Cards",
    collectionTag: "Minimal",
    visualVariant: "monolith",
    releaseOrder: 9,
    tagline: "Geometric dot-matrix accent on low-glare matte stock.",
    description:
      "Clean typographic balance with a 3×3 tactile dot mark indicating the NFC sweet spot for effortless first-time taps.",
    price: 44,
    currency: "INR",
    defaultFinish: "Midnight Navy",
    finishes: CARD_FINISH_SETS.dark,
    material: "Matte Polymer (0.84 mm)",
    specs: [
      { label: "Dimensions", value: "85.6 × 53.98 × 0.84 mm" },
      { label: "NFC Chip", value: "NTAG216 • 13.56 MHz" },
      { label: "Compatibility", value: "iOS & Android" },
      { label: "Finish", value: "Soft-touch matte" },
    ],
  },
  {
    id: "brass-reserve-card",
    name: "Satin Brass Card",
    category: "Cards",
    collectionTag: "Metal",
    visualVariant: "metal",
    releaseOrder: 10,
    tagline: "Warm PVD-coated brass with deep-contrast dark engraving.",
    description:
      "A warm metallic alternative to silver steel. Coated in scratch-resistant satin gold PVD with chamfered edges.",
    price: 99,
    currency: "INR",
    defaultFinish: "Matte Gold",
    finishes: CARD_FINISH_SETS.gold,
    material: "PVD Satin Brass",
    specs: [
      { label: "Dimensions", value: "85.6 × 53.98 × 1.0 mm (25 g)" },
      { label: "NFC Chip", value: "NTAG216 • Anti-metal" },
      { label: "Compatibility", value: "iOS & Android" },
      { label: "Fallback", value: "Laser-etched QR" },
    ],
  },
  {
    id: "event-pass-card",
    name: "Conference & Event Pass",
    category: "Cards",
    collectionTag: "Custom",
    visualVariant: "custom",
    releaseOrder: 11,
    tagline: "Pre-punched lanyard slot with instant attendee lead capture.",
    description:
      "Built for trade shows and conferences. Works as a reusable smart badge that captures leads directly into your phone.",
    price: 34,
    currency: "INR",
    defaultFinish: "Space Black",
    finishes: CARD_FINISH_SETS.dark,
    material: "Heavyweight Matte PVC",
    specs: [
      { label: "Dimensions", value: "85.6 × 53.98 × 0.9 mm" },
      { label: "NFC Chip", value: "NTAG216 • 13.56 MHz" },
      { label: "Slot", value: "Optional lanyard punch" },
      { label: "Bulk", value: "Volume pricing at 25+ units" },
    ],
  },
  {
    id: "satin-slate-card",
    name: "Satin Slate Signature",
    category: "Cards",
    collectionTag: "Signature",
    visualVariant: "signature",
    releaseOrder: 12,
    tagline: "Everyday matte card with subtle tonal border.",
    description:
      "Our cleanest entry-level smart card. Pair with any Nexus digital profile and update your links anytime.",
    price: 35,
    currency: "INR",
    defaultFinish: "Midnight Grey",
    finishes: CARD_FINISH_SETS.dark,
    material: "Matte Recycled PVC",
    specs: [
      { label: "Dimensions", value: "85.6 × 53.98 × 0.84 mm" },
      { label: "NFC Chip", value: "NTAG215 • 13.56 MHz" },
      { label: "Compatibility", value: "iOS & Android" },
      { label: "Warranty", value: "1-year replacement" },
    ],
  },
];

export const NFC_COLLECTION: Product[] = [
  PRODUCTS[2],
  {
    id: "counter-desk-stand",
    name: "Anodized Desk Stand",
    category: "NFC Technology",
    collectionTag: "Desk Stands",
    nfcFormFactor: "stand",
    releaseOrder: 2,
    tagline: "45° weighted reception stand for instant tap-to-review or Wi-Fi.",
    description:
      "Machined aluminum upright stand with a non-slip silicone base. Ideal for studio desks, retail checkouts, and hospitality counters.",
    price: 58,
    currency: "INR",
    defaultFinish: "Midnight Navy",
    finishes: NFC_FINISH_SETS.navy,
    material: "Anodized Aluminum + Silicone Base",
    specs: [
      { label: "Dimensions", value: "72 × 98 × 45 mm (140 g)" },
      { label: "NFC Chip", value: "NTAG216 • High-gain coil" },
      { label: "Use Cases", value: "Google Reviews, Wi-Fi, Menu" },
      { label: "Base", value: "Weighted non-slip pad" },
    ],
    badge: "Bestseller",
  },
  {
    id: "everyday-key-fob",
    name: "Everyday NFC Key Fob",
    category: "NFC Technology",
    collectionTag: "Wearables",
    nfcFormFactor: "band",
    releaseOrder: 3,
    tagline: "Waterproof matte key tag for keys, bags, and camera straps.",
    description:
      "Always-on-you NFC sharing without carrying a wallet. IP68 sealed against rain and daily pocket wear.",
    price: 29,
    currency: "INR",
    defaultFinish: "Obsidian Matte",
    finishes: NFC_FINISH_SETS.obsidian,
    material: "Glass-Filled Nylon + Steel Ring",
    specs: [
      { label: "Dimensions", value: "42 × 28 × 3.2 mm" },
      { label: "NFC Chip", value: "NTAG215 • 13.56 MHz" },
      { label: "Durability", value: "IP68 waterproof" },
      { label: "Hardware", value: "Matte black split ring" },
    ],
  },
  {
    id: "studio-duo-kit",
    name: "Reception & Desk Duo Kit",
    category: "NFC Technology",
    collectionTag: "Studio Kits",
    nfcFormFactor: "kit",
    releaseOrder: 4,
    tagline: "One weighted Desk Stand paired with two adhesive Smart Discs.",
    description:
      "Built for studios, salons, and cafes. Place the stand at reception and stick the discs on meeting tables.",
    price: 84,
    currency: "INR",
    defaultFinish: "Obsidian Matte",
    finishes: NFC_FINISH_SETS.obsidian,
    material: "Anodized Aluminum + Polycarbonate",
    specs: [
      { label: "Contents", value: "1× Desk Stand, 2× Smart Discs" },
      { label: "NFC Chip", value: "NTAG216 / NTAG215" },
      { label: "Setup", value: "Pre-linked or self-programmed" },
      { label: "Compatibility", value: "iOS & Android" },
    ],
    badge: "Bundle",
  },
  {
    id: "chalk-studio-puck",
    name: "Ceramic-Coat Table Puck",
    category: "NFC Technology",
    collectionTag: "Smart Tags",
    nfcFormFactor: "disc",
    releaseOrder: 5,
    tagline: "45 mm heavy tabletop puck with matte ceramic-feel finish.",
    description:
      "Substantial enough to sit unmounted on conference tables or coffee counters for effortless guest Wi-Fi or contact sharing.",
    price: 36,
    currency: "INR",
    defaultFinish: "Chalk Ivory",
    finishes: NFC_FINISH_SETS.ivory,
    material: "Weighted Composite + Silicone Ring",
    specs: [
      { label: "Dimensions", value: "45 mm diameter × 5.5 mm" },
      { label: "NFC Chip", value: "NTAG216 • 13.56 MHz" },
      { label: "Base", value: "Micro-suction grip" },
      { label: "Compatibility", value: "iOS & Android" },
    ],
  },
  {
    id: "loop-wrist-band",
    name: "Active Loop Wristband",
    category: "NFC Technology",
    collectionTag: "Wearables",
    nfcFormFactor: "band",
    releaseOrder: 6,
    tagline: "Soft-touch fluoroelastomer band for events and active days.",
    description:
      "Sweatproof, swim-proof, and comfortable for all-day wear at conferences, festivals, or gym check-ins.",
    price: 34,
    currency: "INR",
    defaultFinish: "Midnight Navy",
    finishes: NFC_FINISH_SETS.navy,
    material: "Matte Fluoroelastomer",
    specs: [
      { label: "Sizing", value: "Adjustable 145–210 mm wrist" },
      { label: "NFC Chip", value: "NTAG215 • Sealed" },
      { label: "Water Resistance", value: "IP68 (50m)" },
      { label: "Clasp", value: "Anodized pin-and-tuck" },
    ],
  },
  {
    id: "retail-counter-dock",
    name: "Retail Tap-to-Review Dock",
    category: "NFC Technology",
    collectionTag: "Desk Stands",
    nfcFormFactor: "stand",
    releaseOrder: 7,
    tagline: "Upright point-of-sale block for Google Reviews & loyalty.",
    description:
      "Turn checkout moments into verified reviews in 3 seconds. Customers tap their phone—no QR scanning needed.",
    price: 64,
    currency: "INR",
    defaultFinish: "Obsidian Matte",
    finishes: NFC_FINISH_SETS.obsidian,
    material: "Solid Bead-Blasted Aluminum",
    specs: [
      { label: "Dimensions", value: "80 × 110 × 40 mm" },
      { label: "NFC Chip", value: "NTAG216 + Backup QR" },
      { label: "Use Case", value: "Google Reviews, Instagram, Menu" },
      { label: "Finish", value: "Scratch-resistant anodize" },
    ],
  },
  {
    id: "team-nfc-pack",
    name: "Team NFC Starter Pack (6×)",
    category: "NFC Technology",
    collectionTag: "Studio Kits",
    nfcFormFactor: "kit",
    releaseOrder: 8,
    tagline: "Six Smart Discs + two Desk Stands for multi-room offices.",
    description:
      "Equip every meeting room, reception desk, and shared device with instant tap links managed from one team account.",
    price: 145,
    currency: "INR",
    defaultFinish: "Midnight Navy",
    finishes: NFC_FINISH_SETS.navy,
    material: "Aluminum & Polycarbonate",
    specs: [
      { label: "Contents", value: "6× Smart Discs, 2× Desk Stands" },
      { label: "Management", value: "Centralized link routing" },
      { label: "Warranty", value: "2-year replacement" },
      { label: "Compatibility", value: "iOS & Android" },
    ],
    badge: "Teams",
  },
  {
    id: "anti-metal-nfc-disc",
    name: "Anti-Metal NFC Disc",
    category: "NFC Technology",
    collectionTag: "Smart Tags",
    nfcFormFactor: "disc",
    releaseOrder: 9,
    tagline: "Ferrite-shielded 30 mm adhesive disc for laptops and metal cases.",
    description:
      "Engineered with a ferrite shielding layer so NFC signals read cleanly when mounted directly onto aluminum laptops, metal desks, or steel enclosures.",
    price: 28,
    currency: "INR",
    defaultFinish: "Obsidian Matte",
    finishes: NFC_FINISH_SETS.obsidian,
    material: "Ferrite-Shielded Polycarbonate",
    specs: [
      { label: "Dimensions", value: "30 mm diameter × 1.5 mm" },
      { label: "NFC Chip", value: "NTAG216 • Anti-metal shielded" },
      { label: "Mounting", value: "3M 300LSE adhesive backing" },
      { label: "Compatibility", value: "iOS & Android" },
    ],
    badge: "Shielded",
  },
  {
    id: "clear-nfc-sticker-pack",
    name: "Clear NFC Sticker Pack (5×)",
    category: "NFC Technology",
    collectionTag: "Studio Kits",
    nfcFormFactor: "kit",
    releaseOrder: 10,
    tagline: "Five transparent 25 mm NTAG215 inlays for cases and print.",
    description:
      "Low-profile clear adhesive stickers that blend into phone cases, packaging, or printed studio collateral without visual clutter.",
    price: 35,
    currency: "INR",
    defaultFinish: "Chalk Ivory",
    finishes: NFC_FINISH_SETS.ivory,
    material: "Transparent PET + Copper Coil",
    specs: [
      { label: "Contents", value: "5× Clear 25 mm NFC Stickers" },
      { label: "NFC Chip", value: "NTAG215 • 13.56 MHz" },
      { label: "Thickness", value: "0.45 mm ultra-thin" },
      { label: "Compatibility", value: "iOS & Android" },
    ],
  },
  {
    id: "raw-ntag216-inlay",
    name: "Raw NTAG216 Chip Inlay",
    category: "NFC Technology",
    collectionTag: "Smart Tags",
    nfcFormFactor: "disc",
    releaseOrder: 11,
    tagline: "0.4 mm embeddable NFC chip module for custom hardware builds.",
    description:
      "Bare copper-etched NFC inlay ready for lamination inside custom cards, leather goods, or studio prototypes.",
    price: 19,
    currency: "INR",
    defaultFinish: "Obsidian Matte",
    finishes: NFC_FINISH_SETS.obsidian,
    material: "PET Inlay + Etched Copper Antenna",
    specs: [
      { label: "Dimensions", value: "25 mm diameter × 0.4 mm" },
      { label: "NFC Chip", value: "NTAG216 (888 bytes)" },
      { label: "Intended Use", value: "Custom embedding & prototyping" },
      { label: "Compatibility", value: "iOS & Android" },
    ],
  },
  {
    id: "matte-square-nfc-tag",
    name: "Matte Square NFC Tag",
    category: "NFC Technology",
    collectionTag: "Smart Tags",
    nfcFormFactor: "disc",
    releaseOrder: 12,
    tagline: "35 mm architectural matte tag for studio desks and equipment.",
    description:
      "Clean matte polycarbonate tag with a subtle tactile finish and industrial 3M backing for quick link sharing.",
    price: 26,
    currency: "INR",
    defaultFinish: "Midnight Navy",
    finishes: NFC_FINISH_SETS.navy,
    material: "Matte Polycarbonate + 3M VHB",
    specs: [
      { label: "Dimensions", value: "35 × 35 × 1.3 mm" },
      { label: "NFC Chip", value: "NTAG216 • 13.56 MHz" },
      { label: "Water Resistance", value: "IP68 sealed" },
      { label: "Compatibility", value: "iOS & Android" },
    ],
  },
  {
    id: "agency-nfc-tag-pack",
    name: "Agency Tag Bundle (10×)",
    category: "NFC Technology",
    collectionTag: "Studio Kits",
    nfcFormFactor: "kit",
    releaseOrder: 13,
    tagline: "Ten matte Smart Discs with centralized link management.",
    description:
      "Built for studios and teams deploying tap-to-connect touchpoints across client spaces, devices, and event kits.",
    price: 119,
    currency: "INR",
    defaultFinish: "Obsidian Matte",
    finishes: NFC_FINISH_SETS.obsidian,
    material: "Anodized Polycarbonate + 3M VHB",
    specs: [
      { label: "Contents", value: "10× Matte NFC Smart Discs" },
      { label: "NFC Chip", value: "NTAG216 • 13.56 MHz" },
      { label: "Management", value: "Centralized link routing" },
      { label: "Compatibility", value: "iOS & Android" },
    ],
    badge: "Value Pack",
  },
];

const allMap = new Map<string, Product>();
for (const item of [...PRODUCTS, ...CARDS_COLLECTION, ...NFC_COLLECTION]) {
  if (!allMap.has(item.id)) {
    allMap.set(item.id, item);
  }
}

export const ALL_CATALOG_PRODUCTS: Product[] = Array.from(allMap.values());
