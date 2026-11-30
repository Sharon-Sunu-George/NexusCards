import { StoreProvider } from "@/context/StoreContext";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { CategoriesSection } from "@/components/CategoriesSection";
import { FeaturedProductsSection } from "@/components/FeaturedProductsSection";
import { StorytellingSection } from "@/components/StorytellingSection";
import { CtaSection } from "@/components/CtaSection";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { SearchModal } from "@/components/SearchModal";
import { ProductQuickViewModal } from "@/components/ProductQuickViewModal";

export default function Home() {
  return (
    <StoreProvider>
      <div className="min-h-screen flex flex-col bg-[#F7F7F5] text-[#171717]">
        {/* Navigation Bar */}
        <Navbar />

        {/* Main Content Sections */}
        <main className="flex-1">
          <Hero />
          <CategoriesSection />
          <FeaturedProductsSection />
          <StorytellingSection />
          <CtaSection />
        </main>

        {/* Footer */}
        <Footer />

        {/* Global Prototype Overlays */}
        <CartDrawer />
        <SearchModal />
        <ProductQuickViewModal />
      </div>
    </StoreProvider>
  );
}
