import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CardsHero } from "@/components/cards/CardsHero";
import { CardsCollectionGrid } from "@/components/cards/CardsCollectionGrid";
import { CardsFeaturedBanner } from "@/components/cards/CardsFeaturedBanner";
import { CardsCtaSection } from "@/components/cards/CardsCtaSection";

export const metadata: Metadata = {
  title: "Explore Cards — NexusCards",
  description:
    "Discover thoughtfully designed cards for modern connections.",
};

export default function CardsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-nexus-bg text-nexus-charcoal">
      <Navbar />

      <main className="flex-1">
        <CardsHero />
        <CardsCollectionGrid />
        <CardsFeaturedBanner />
        <CardsCtaSection />
      </main>

      <Footer />
    </div>
  );
}
