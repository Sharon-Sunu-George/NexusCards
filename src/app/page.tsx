import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { CategoriesSection } from "@/components/CategoriesSection";
import { HardwareCraftSection } from "@/components/HardwareCraftSection";
import { TapDemoSection } from "@/components/TapDemoSection";
import { FeaturedProductsSection } from "@/components/FeaturedProductsSection";
import { CtaSection } from "@/components/CtaSection";
import { Footer } from "@/components/Footer";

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
