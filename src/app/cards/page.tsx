import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CardsHero } from "@/components/cards/CardsHero";
import { CardsCollectionGrid } from "@/components/cards/CardsCollectionGrid";
import { CardsCtaSection } from "@/components/cards/CardsCtaSection";

export const metadata: Metadata = {
  title: "Custom Business Cards — Metal & Matte Polymer | NexusCards",
  description:
    "Explore brushed metal and matte polymer custom business cards by NexusCards. Precision-printed and laser-engraved finishes built for lasting impressions.",
  alternates: {
    canonical: "https://nexuscards.vercel.app/cards",
  },
  openGraph: {
    title: "Custom Business Cards — Metal & Matte Polymer | NexusCards",
    description:
      "Explore brushed metal and matte polymer custom business cards by NexusCards. Precision-printed and laser-engraved finishes built for lasting impressions.",
    url: "https://nexuscards.vercel.app/cards",
  },
  twitter: {
    card: "summary_large_image",
    title: "Custom Business Cards — Metal & Matte Polymer | NexusCards",
    description:
      "Explore brushed metal and matte polymer custom business cards by NexusCards. Precision-printed and laser-engraved finishes built for lasting impressions.",
  },
};

export default function CardsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-nexus-bg text-nexus-charcoal">
      <Navbar />

      <main className="flex-1">
        <CardsHero />
        <CardsCollectionGrid />
        <CardsCtaSection />
      </main>

      <Footer />
    </div>
  );
}
