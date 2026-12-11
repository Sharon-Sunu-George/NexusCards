import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { CategoriesSection } from "@/components/CategoriesSection";
import { StudioPreviewSection } from "@/components/StudioPreviewSection";
import { FeaturedProductsSection } from "@/components/FeaturedProductsSection";
import { FaqSection } from "@/components/FaqSection";
import { CtaSection } from "@/components/CtaSection";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "NexusCards — Precision Custom Business Cards",
  description:
    "Discover precision-crafted custom business cards by NexusCards. Brushed metal and matte polymer finishes tailored for lasting impressions.",
  alternates: {
    canonical: "https://nexuscards.vercel.app/",
  },
  openGraph: {
    title: "NexusCards — Precision Custom Business Cards",
    description:
      "Discover precision-crafted custom business cards by NexusCards. Brushed metal and matte polymer finishes tailored for lasting impressions.",
    url: "https://nexuscards.vercel.app/",
  },
  twitter: {
    card: "summary_large_image",
    title: "NexusCards — Precision Custom Business Cards",
    description:
      "Discover precision-crafted custom business cards by NexusCards. Brushed metal and matte polymer finishes tailored for lasting impressions.",
  },
};

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-nexus-bg text-nexus-charcoal">
      <Navbar />

      <main className="flex-1">
        <Hero />
        <CategoriesSection />
        <StudioPreviewSection />
        <FeaturedProductsSection />
        <FaqSection />
        <CtaSection />
      </main>

      <Footer />
    </div>
  );
}
