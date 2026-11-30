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
    tagline: "Minimalist matte silhouette with understated detailing.",
    description:
      "A refined, tactile card designed with a clean matte surface, subtle edge detailing, and integrated contactless functionality for everyday sharing.",
    price: 85,
    currency: "USD",
    defaultFinish: "Space Black",
    finishes: [
      { name: "Space Black", hex: "#19191B", style: "from-zinc-900 to-black" },
      { name: "Brushed Silver", hex: "#7E8287", style: "from-zinc-400 to-zinc-600" },
      { name: "Matte Gold", hex: "#B89B6A", style: "from-amber-700 to-yellow-600" },
    ],
    material: "Matte Metallic Finish",
    specs: [
      { label: "Form", value: "Standard pocket-sized card" },
      { label: "Surface", value: "Satin matte with subtle etching" },
      { label: "Intended Use", value: "In-person profile & link sharing" },
      { label: "Variants", value: "Conceptual finish options" },
    ],
    badge: "Concept",
    featured: true,
  },
  {
    id: "metal-edition",
    name: "Metal Edition",
    category: "Cards",
    tagline: "Weighted metallic presence with clean chamfered edges.",
    description:
      "Designed for a substantial hand feel, featuring a brushed metallic sheen, crisp edge geometry, and a restrained monochromatic aesthetic.",
    price: 120,
    currency: "USD",
    defaultFinish: "Brushed Silver",
    finishes: [
      { name: "Brushed Silver", hex: "#9BA1A6", style: "from-slate-300 to-slate-500" },
      { name: "Midnight Grey", hex: "#2C2D30", style: "from-zinc-800 to-zinc-950" },
    ],
    material: "Brushed Metal Finish",
    specs: [
      { label: "Form", value: "Standard pocket-sized card" },
      { label: "Edge Detail", value: "Beveled perimeter profile" },
      { label: "Intended Use", value: "Everyday personal & studio identity" },
      { label: "Variants", value: "Conceptual finish options" },
    ],
    badge: "Concept",
    featured: true,
  },
  {
    id: "nfc-smart-tag",
    name: "NFC Smart Tag",
    category: "NFC Technology",
    tagline: "Compact matte disc for seamless tap-and-connect moments.",
    description:
      "A minimal, low-profile smart tag crafted for placement on desks, notebooks, or everyday accessories to bridge physical objects with digital links.",
    price: 45,
    currency: "USD",
    defaultFinish: "Obsidian Matte",
    finishes: [
      { name: "Obsidian Matte", hex: "#232427", style: "from-zinc-800 to-zinc-900" },
      { name: "Chalk White", hex: "#EAEAE6", style: "from-neutral-100 to-neutral-300" },
    ],
    material: "Matte Composite Finish",
    specs: [
      { label: "Form", value: "Compact circular disc" },
      { label: "Placement", value: "Desks, cases, or studio surfaces" },
      { label: "Intended Use", value: "Quick contactless tap interactions" },
      { label: "Variants", value: "Conceptual finish options" },
    ],
    badge: "Concept",
    featured: true,
  },
  {
    id: "contactless-collection",
    name: "Contactless Collection",
    category: "Ecosystem",
    tagline: "A cohesive set of physical cards and smart tags.",
    description:
      "A curated prototype pairing of our Signature Card, companion NFC Smart Tags, and a minimalist desk stand for a unified everyday setup.",
    price: 165,
    currency: "USD",
    defaultFinish: "Monochrome Suite",
    finishes: [
      { name: "Monochrome Suite", hex: "#171717", style: "from-zinc-900 to-black" },
    ],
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
