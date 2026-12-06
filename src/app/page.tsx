import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { CategoriesSection } from "@/components/CategoriesSection";
import { HardwareCraftSection } from "@/components/HardwareCraftSection";
import { TapDemoSection } from "@/components/TapDemoSection";
import { FeaturedProductsSection } from "@/components/FeaturedProductsSection";
import { CtaSection } from "@/components/CtaSection";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "NexusCards — Precision NFC Business Cards & Smart Tags",
  description:
    "Discover premium NFC business cards and smart tags by NexusCards. Share your digital profile instantly with a single tap.",
  alternates: {
    canonical: "https://nexuscards.vercel.app/",
  },
  openGraph: {
    title: "NexusCards — Precision NFC Business Cards & Smart Tags",
    description:
      "Discover premium NFC business cards and smart tags by NexusCards. Share your digital profile instantly with a single tap.",
    url: "https://nexuscards.vercel.app/",
  },
  twitter: {
    card: "summary_large_image",
    title: "NexusCards — Precision NFC Business Cards & Smart Tags",
    description:
      "Discover premium NFC business cards and smart tags by NexusCards. Share your digital profile instantly with a single tap.",
  },
};

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-nexus-bg text-nexus-charcoal">
      <Navbar />

      <main className="flex-1">
        <Hero />
        <CategoriesSection />
        <HardwareCraftSection />
        <TapDemoSection />
        <FeaturedProductsSection />
        <CtaSection />
      </main>

      <Footer />
    </div>
  );
}
