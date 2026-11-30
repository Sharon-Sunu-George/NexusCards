export interface Product {
  id: string;
  name: string;
  category: "Cards" | "NFC Technology" | "Ecosystem";
  tagline: string;
  description: string;
  price: number;
  currency: string;
  defaultFinish: string;
  finishes: { name: string; hex: string; style: string }[];
  material: string;
  specs: { label: string; value: string }[];
  badge?: string;
  featured?: boolean;
}

export const PRODUCTS: Product[] = [
  {
    id: "signature-card",
    name: "Signature Card",
    category: "Cards",
    tagline: "Precision crafted in space black alloy.",
    description: "An understated, tactile metal card engineered from anodized stainless steel with laser-etched details and an integrated dual-frequency NFC core.",
    price: 85,
    currency: "USD",
    defaultFinish: "Space Black",
    finishes: [
      { name: "Space Black", hex: "#19191B", style: "from-zinc-900 to-black" },
      { name: "Raw Titanium", hex: "#7E8287", style: "from-zinc-400 to-zinc-600" },
      { name: "Matte Gold", hex: "#B89B6A", style: "from-amber-700 to-yellow-600" },
    ],
    material: "Anodized Stainless Steel",
    specs: [
      { label: "Dimensions", value: "85.60 × 53.98 mm (Standard ID-1)" },
      { label: "Thickness", value: "0.84 mm" },
      { label: "Weight", value: "24 grams" },
      { label: "Core", value: "Dual-band contactless NFC module" },
    ],
    badge: "Bestseller",
    featured: true,
  },
  {
    id: "metal-edition",
    name: "Metal Edition",
    category: "Cards",
    tagline: "Solid aerospace grade titanium with chamfered edges.",
    description: "Machined from solid Grade 5 Titanium alloy, calibrated for substantial hand feel, diamond-cut chamfered edges, and subtle matte sheen.",
    price: 120,
    currency: "USD",
    defaultFinish: "Titanium Silver",
    finishes: [
      { name: "Titanium Silver", hex: "#9BA1A6", style: "from-slate-300 to-slate-500" },
      { name: "Midnight Grey", hex: "#2C2D30", style: "from-zinc-800 to-zinc-950" },
    ],
    material: "Grade 5 Aerospace Titanium",
    specs: [
      { label: "Dimensions", value: "85.60 × 53.98 mm" },
      { label: "Thickness", value: "0.90 mm" },
      { label: "Weight", value: "31 grams" },
      { label: "Edge Finish", value: "Precision CNC 45° chamfer" },
    ],
    badge: "Flagship",
    featured: true,
  },
  {
    id: "nfc-smart-tag",
    name: "NFC Smart Tag",
    category: "NFC Technology",
    tagline: "Tactile ceramic disc for seamless contactless pairing.",
    description: "A compact, weather-sealed ceramic micro-puck with high-permeability ferrite shielding designed for placement on desks, laptops, and travel cases.",
    price: 45,
    currency: "USD",
    defaultFinish: "Ceramic Matte",
    finishes: [
      { name: "Ceramic Matte", hex: "#232427", style: "from-zinc-800 to-zinc-900" },
      { name: "Chalk White", hex: "#EAEAE6", style: "from-neutral-100 to-neutral-300" },
    ],
    material: "Zirconia Ceramic & Ferrite",
    specs: [
      { label: "Diameter", value: "30.0 mm" },
      { label: "Thickness", value: "2.1 mm" },
      { label: "Adhesive", value: "Residue-free 3M VHB base" },
      { label: "Shielding", value: "Anti-metal interference layer" },
    ],
    badge: "Essential",
    featured: true,
  },
  {
    id: "contactless-collection",
    name: "Contactless Collection",
    category: "Ecosystem",
    tagline: "The unified physical and digital connectivity suite.",
    description: "The complete Nexus ecosystem in a single curated set. Includes one Signature Card, dual NFC Smart Tags, and an aluminum desktop holding pedestal.",
    price: 165,
    currency: "USD",
    defaultFinish: "Obsidian & Metal",
    finishes: [
      { name: "Monochrome Suite", hex: "#171717", style: "from-zinc-900 to-black" },
    ],
    material: "Complete Titanium & Ceramic Kit",
    specs: [
      { label: "Contents", value: "1x Signature Card, 2x Smart Tags, 1x Desk Dock" },
      { label: "Packaging", value: "Rigid presentation case with embossed foil" },
      { label: "Compatibility", value: "iOS & Android NFC enabled devices" },
      { label: "Setup", value: "Instant contactless profile linkage" },
    ],
    badge: "Curated Set",
    featured: true,
  },
];
