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
    { name: "Brushed Silver", hex: "#7E8287", style: "from-zinc-400 to-zinc-600" },
  ],
  silver: [
    { name: "Brushed Silver", hex: "#9BA1A6", style: "from-slate-300 to-slate-500" },
    { name: "Midnight Grey", hex: "#2C2D30", style: "from-zinc-800 to-zinc-950" },
    { name: "Space Black", hex: "#19191B", style: "from-zinc-900 to-black" },
  ],
  gold: [
    { name: "Matte Gold", hex: "#B89B6A", style: "from-amber-700 to-yellow-600" },
    { name: "Space Black", hex: "#19191B", style: "from-zinc-900 to-black" },
    { name: "Brushed Silver", hex: "#7E8287", style: "from-zinc-400 to-zinc-600" },
  ],
};

const NFC_FINISH_SETS: Record<string, ProductFinish[]> = {
  obsidian: [
    { name: "Obsidian Matte", hex: "#232427", style: "from-zinc-800 to-zinc-900" },
    { name: "Chalk Ivory", hex: "#EAE6DD", style: "from-stone-100 to-stone-300" },
    { name: "Midnight Navy", hex: "#182B49", style: "from-slate-800 to-slate-950" },
  ],
  ivory: [
    { name: "Chalk Ivory", hex: "#EAE6DD", style: "from-stone-100 to-stone-300" },
    { name: "Obsidian Matte", hex: "#232427", style: "from-zinc-800 to-zinc-900" },
    { name: "Signal Crimson", hex: "#B83330", style: "from-red-700 to-red-900" },
  ],
  navy: [
    { name: "Midnight Navy", hex: "#182B49", style: "from-slate-800 to-slate-950" },
    { name: "Obsidian Matte", hex: "#232427", style: "from-zinc-800 to-zinc-900" },
    { name: "Brushed Silver", hex: "#8B9096", style: "from-zinc-400 to-zinc-600" },
  ],
};

export const PRODUCTS: Product[] = [
  {
    id: "signature-card",
    name: "Signature Card",
    category: "Cards",
    collectionTag: "Signature",
    visualVariant: "signature",
    releaseOrder: 1,
    tagline: "Minimalist matte silhouette with understated detailing.",
    description:
      "A refined, tactile card designed with a clean matte surface, subtle edge detailing, and integrated contactless functionality for everyday sharing.",
    price: 85,
    currency: "USD",
    defaultFinish: "Space Black",
    finishes: CARD_FINISH_SETS.dark,
    material: "Matte Finish Concept",
    specs: [
      { label: "Form", value: "Standard pocket-sized card" },
      { label: "Surface", value: "Satin matte with subtle etching" },
      { label: "Intended Use", value: "In-person profile & link sharing" },
      { label: "Status", value: "Conceptual prototype" },
    ],
    badge: "Concept",
    featured: true,
  },
  {
    id: "metal-edition",
    name: "Metal Edition",
    category: "Cards",
    collectionTag: "Metal",
    visualVariant: "metal",
    releaseOrder: 2,
    tagline: "Weighted metallic presence with clean chamfered edges.",
    description:
      "Designed for a substantial hand feel, featuring a brushed metallic sheen, crisp edge geometry, and a restrained monochromatic aesthetic.",
    price: 120,
    currency: "USD",
    defaultFinish: "Brushed Silver",
    finishes: CARD_FINISH_SETS.silver,
    material: "Brushed Finish Concept",
    specs: [
      { label: "Form", value: "Standard pocket-sized card" },
      { label: "Edge Detail", value: "Beveled perimeter profile" },
      { label: "Intended Use", value: "Everyday personal & studio identity" },
      { label: "Status", value: "Conceptual prototype" },
    ],
    badge: "Concept",
    featured: true,
  },
  {
    id: "nfc-smart-tag",
    name: "NFC Smart Tag",
    category: "NFC Technology",
    collectionTag: "Smart Tags",
    nfcFormFactor: "disc",
    releaseOrder: 1,
    tagline: "Compact matte disc for seamless tap-and-connect moments.",
    description:
      "A minimal, low-profile smart tag crafted for placement on desks, notebooks, or everyday accessories to bridge physical objects with digital links.",
    price: 45,
    currency: "USD",
    defaultFinish: "Obsidian Matte",
    finishes: NFC_FINISH_SETS.obsidian,
    material: "Matte Disc Concept",
    specs: [
      { label: "Form", value: "Compact circular disc" },
      { label: "Placement", value: "Desks, cases, or studio surfaces" },
      { label: "Intended Use", value: "Quick contactless tap interactions" },
      { label: "Status", value: "Conceptual prototype" },
    ],
    badge: "Concept",
    featured: true,
  },
  {
    id: "contactless-collection",
    name: "Contactless Collection",
    category: "Ecosystem",
    visualVariant: "signature",
    releaseOrder: 4,
    tagline: "A cohesive set of physical cards and smart tags.",
    description:
      "A curated prototype pairing of our Signature Card, companion NFC Smart Tags, and a minimalist desk stand for a unified everyday setup.",
    price: 165,
    currency: "USD",
    defaultFinish: "Space Black",
    finishes: CARD_FINISH_SETS.dark,
    material: "Curated Card & Tag Set",
    specs: [
      { label: "Contents", value: "1x Card, 2x Smart Tags, 1x Desk Stand" },
      { label: "Presentation", value: "Minimalist studio packaging" },
      { label: "Intended Use", value: "Complete personal & desk connectivity" },
      { label: "Status", value: "Conceptual prototype bundle" },
    ],
    badge: "Curated Set",
    featured: true,
  },
];

const CORE_EXTRA_CARDS: Product[] = [
  {
    id: "monolith-card",
    name: "Monolith Card",
    category: "Cards",
    collectionTag: "Minimal",
    visualVariant: "monolith",
    releaseOrder: 3,
    tagline: "Deep monochromatic surface with architectural restraint.",
    description:
      "A dark-toned statement card focused on pure proportion, quiet surface contrast, and effortless everyday presentation.",
    price: 110,
    currency: "USD",
    defaultFinish: "Midnight Grey",
    finishes: CARD_FINISH_SETS.silver,
    material: "Monochrome Matte Concept",
    specs: [
      { label: "Form", value: "Standard pocket-sized card" },
      { label: "Surface", value: "Low-glare matte treatment" },
      { label: "Intended Use", value: "Minimalist personal & studio sharing" },
      { label: "Status", value: "Conceptual prototype" },
    ],
    badge: "Concept",
  },
  {
    id: "studio-custom-card",
    name: "Studio Custom Card",
    category: "Cards",
    collectionTag: "Custom",
    visualVariant: "custom",
    releaseOrder: 4,
    tagline: "Tailored typography and bespoke visual placement.",
    description:
      "A conceptual custom edition exploring personalized wordmarks, subtle tonal finishes, and clean layout balance for teams and founders.",
    price: 135,
    currency: "USD",
    defaultFinish: "Matte Gold",
    finishes: CARD_FINISH_SETS.gold,
    material: "Custom Concept Finish",
    specs: [
      { label: "Form", value: "Standard pocket-sized card" },
      { label: "Personalization", value: "Conceptual layout & mark placement" },
      { label: "Intended Use", value: "Tailored brand & team introductions" },
      { label: "Status", value: "Conceptual prototype" },
    ],
    badge: "Custom",
  },
];

const CARD_PREFIXES = [
  "Atelier",
  "Foundry",
  "Archive",
  "Canvas",
  "Frame",
  "Vector",
  "Cipher",
  "Contour",
  "Linear",
  "Meridian",
  "Horizon",
  "Forma",
  "Origin",
];

const CARD_SERIES: {
  suffix: string;
  tag: CardCollectionTag;
  variant: "signature" | "metal" | "monolith" | "custom";
  basePrice: number;
  finishes: ProductFinish[];
  tagline: string;
}[] = [
  {
    suffix: "Signature",
    tag: "Signature",
    variant: "signature",
    basePrice: 75,
    finishes: CARD_FINISH_SETS.dark,
    tagline: "Balanced everyday proportions with a soft satin finish.",
  },
  {
    suffix: "Satin",
    tag: "Signature",
    variant: "signature",
    basePrice: 82,
    finishes: CARD_FINISH_SETS.silver,
    tagline: "Understated card silhouette with quiet edge contrast.",
  },
  {
    suffix: "Brushed",
    tag: "Metal",
    variant: "metal",
    basePrice: 115,
    finishes: CARD_FINISH_SETS.silver,
    tagline: "Directional brushed surface with a crisp perimeter.",
  },
  {
    suffix: "Alloy",
    tag: "Metal",
    variant: "metal",
    basePrice: 128,
    finishes: CARD_FINISH_SETS.gold,
    tagline: "Weighted metallic presence with subtle bevel accents.",
  },
  {
    suffix: "Axis",
    tag: "Minimal",
    variant: "monolith",
    basePrice: 95,
    finishes: CARD_FINISH_SETS.dark,
    tagline: "Split-plane geometric layout with restrained dot detailing.",
  },
  {
    suffix: "Grid",
    tag: "Minimal",
    variant: "monolith",
    basePrice: 102,
    finishes: CARD_FINISH_SETS.silver,
    tagline: "Architectural monochrome face designed for quiet clarity.",
  },
  {
    suffix: "Monogram",
    tag: "Custom",
    variant: "custom",
    basePrice: 140,
    finishes: CARD_FINISH_SETS.gold,
    tagline: "Dedicated center mark frame for custom studio identities.",
  },
  {
    suffix: "Bespoke",
    tag: "Custom",
    variant: "custom",
    basePrice: 155,
    finishes: CARD_FINISH_SETS.dark,
    tagline: "Configurable layout concept for teams and creative directors.",
  },
];

function generateCardCatalog(): Product[] {
  const generated: Product[] = [];
  let index = 5;

  for (const prefix of CARD_PREFIXES) {
    for (const series of CARD_SERIES) {
      const id = `${prefix.toLowerCase()}-${series.suffix.toLowerCase()}-card`;
      const priceOffset = ((index * 7) % 5) * 5;
      const defaultFinish = series.finishes[index % series.finishes.length].name;

      generated.push({
        id,
        name: `${prefix} ${series.suffix} Card`,
        category: "Cards",
        collectionTag: series.tag,
        visualVariant: series.variant,
        releaseOrder: index,
        tagline: series.tagline,
        description: `Conceptual ${series.tag.toLowerCase()} card edition from the ${prefix} series, featuring a ${defaultFinish.toLowerCase()} presentation for modern introductions.`,
        price: series.basePrice + priceOffset,
        currency: "USD",
        defaultFinish,
        finishes: series.finishes,
        material: `${series.tag} Finish Concept`,
        specs: [
          { label: "Series", value: `${prefix} Concept` },
          { label: "Category", value: series.tag },
          { label: "Intended Use", value: "In-person contactless sharing" },
          { label: "Status", value: "Illustrative prototype" },
        ],
        badge: index % 9 === 0 ? "Featured" : undefined,
      });
      index += 1;
    }
  }

  return [PRODUCTS[0], PRODUCTS[1], ...CORE_EXTRA_CARDS, ...generated];
}

const NFC_PREFIXES = [
  "Pulse",
  "Beacon",
  "Orbit",
  "Node",
  "Halo",
  "Relay",
  "Spark",
  "Touch",
  "Link",
  "Echo",
  "Radius",
  "Prism",
  "Signal",
  "Anchor",
];

const NFC_SERIES: {
  suffix: string;
  tag: NfcCollectionTag;
  formFactor: NfcFormFactor;
  basePrice: number;
  finishes: ProductFinish[];
  tagline: string;
}[] = [
  {
    suffix: "Micro Disc",
    tag: "Smart Tags",
    formFactor: "disc",
    basePrice: 28,
    finishes: NFC_FINISH_SETS.obsidian,
    tagline: "Low-profile adhesive disc for laptops, notebooks, and cases.",
  },
  {
    suffix: "Studio Puck",
    tag: "Smart Tags",
    formFactor: "disc",
    basePrice: 38,
    finishes: NFC_FINISH_SETS.ivory,
    tagline: "Tactile tabletop tap point for reception and studio desks.",
  },
  {
    suffix: "Desk Pedestal",
    tag: "Desk Stands",
    formFactor: "stand",
    basePrice: 68,
    finishes: NFC_FINISH_SETS.navy,
    tagline: "Angled countertop stand for effortless visitor tap moments.",
  },
  {
    suffix: "Counter Dock",
    tag: "Desk Stands",
    formFactor: "stand",
    basePrice: 78,
    finishes: NFC_FINISH_SETS.obsidian,
    tagline: "Weighted upright display block for retail and studio counters.",
  },
  {
    suffix: "Loop Band",
    tag: "Wearables",
    formFactor: "band",
    basePrice: 54,
    finishes: NFC_FINISH_SETS.navy,
    tagline: "Minimalist wrist band concept for events and active days.",
  },
  {
    suffix: "Key Fob",
    tag: "Wearables",
    formFactor: "band",
    basePrice: 42,
    finishes: NFC_FINISH_SETS.ivory,
    tagline: "Compact everyday carry token designed for keyrings and bags.",
  },
  {
    suffix: "Desk Duo Kit",
    tag: "Studio Kits",
    formFactor: "kit",
    basePrice: 98,
    finishes: NFC_FINISH_SETS.obsidian,
    tagline: "Coordinated pair of smart tags with a matching tabletop stand.",
  },
  {
    suffix: "Team Pack",
    tag: "Studio Kits",
    formFactor: "kit",
    basePrice: 124,
    finishes: NFC_FINISH_SETS.navy,
    tagline: "Multi-unit NFC starter pack for studios and small teams.",
  },
];

function generateNfcCatalog(): Product[] {
  const generated: Product[] = [];
  let index = 2;

  for (const prefix of NFC_PREFIXES) {
    for (const series of NFC_SERIES) {
      if (generated.length >= 107) break;
      const id = `${prefix.toLowerCase()}-${series.suffix
        .toLowerCase()
        .replace(/\s+/g, "-")}`;
      const priceOffset = ((index * 5) % 4) * 4;
      const defaultFinish = series.finishes[index % series.finishes.length].name;

      generated.push({
        id,
        name: `${prefix} ${series.suffix}`,
        category: "NFC Technology",
        collectionTag: series.tag,
        nfcFormFactor: series.formFactor,
        releaseOrder: index,
        tagline: series.tagline,
        description: `Conceptual ${series.tag.toLowerCase()} piece from the ${prefix} line, finished in ${defaultFinish.toLowerCase()} for everyday tap-to-connect interactions.`,
        price: series.basePrice + priceOffset,
        currency: "USD",
        defaultFinish,
        finishes: series.finishes,
        material: `${series.tag} Concept`,
        specs: [
          { label: "Series", value: `${prefix} NFC` },
          { label: "Category", value: series.tag },
          { label: "Intended Use", value: "Tap-to-share digital links" },
          { label: "Status", value: "Illustrative prototype" },
        ],
        badge: index % 10 === 0 ? "Featured" : undefined,
      });
      index += 1;
    }
  }

  return [PRODUCTS[2], ...generated];
}

export const CARDS_COLLECTION: Product[] = generateCardCatalog();
export const NFC_COLLECTION: Product[] = generateNfcCatalog();

const allMap = new Map<string, Product>();
for (const item of [...PRODUCTS, ...CARDS_COLLECTION, ...NFC_COLLECTION]) {
  if (!allMap.has(item.id)) {
    allMap.set(item.id, item);
  }
}

export const ALL_CATALOG_PRODUCTS: Product[] = Array.from(allMap.values());
