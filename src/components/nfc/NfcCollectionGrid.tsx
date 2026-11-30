"use client";

import React, { useState, useMemo } from "react";
import { NFC_COLLECTION } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import {
  SmartToolbar,
  PriceRangeFilter,
  MarketplaceSort,
} from "@/components/SmartToolbar";

const NFC_CATEGORIES = [
  "All NFC",
  "Smart Tags",
  "Desk Stands",
  "Wearables",
  "Studio Kits",
];
const PAGE_SIZE = 12;

export const NfcCollectionGrid: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All NFC");
  const [priceRange, setPriceRange] = useState<PriceRangeFilter>("all");
  const [sortBy, setSortBy] = useState<MarketplaceSort>("featured");
  const [visibleLimit, setVisibleLimit] = useState(PAGE_SIZE);

  const filteredAndSorted = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = NFC_COLLECTION.filter((item) => {
      if (activeCategory !== "All NFC" && item.collectionTag !== activeCategory) {
        return false;
      }

      if (priceRange === "under-75" && item.price >= 75) return false;
      if (priceRange === "75-120" && (item.price < 75 || item.price > 120))
        return false;
      if (priceRange === "over-120" && item.price <= 120) return false;

      if (query) {
        const match =
          item.name.toLowerCase().includes(query) ||
          item.tagline.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query) ||
          item.defaultFinish.toLowerCase().includes(query);
        if (!match) return false;
      }

      return true;
    });

    const sorted = [...filtered];
    switch (sortBy) {
      case "price-asc":
        return sorted.sort((a, b) => a.price - b.price);
      case "price-desc":
        return sorted.sort((a, b) => b.price - a.price);
      case "name-asc":
        return sorted.sort((a, b) => a.name.localeCompare(b.name));
      case "featured":
      default:
        return sorted.sort(
          (a, b) => (a.releaseOrder ?? 0) - (b.releaseOrder ?? 0)
        );
    }
  }, [searchQuery, activeCategory, priceRange, sortBy]);

  const visibleItems = filteredAndSorted.slice(0, visibleLimit);
  const hasMore = visibleLimit < filteredAndSorted.length;

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setVisibleLimit(PAGE_SIZE);
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setActiveCategory("All NFC");
    setPriceRange("all");
    setSortBy("featured");
    setVisibleLimit(PAGE_SIZE);
  };

  return (
    <section className="border-b border-[#E5E0D7] bg-[#F7F4ED]">
      <SmartToolbar
        searchQuery={searchQuery}
        onSearchChange={(val) => {
          setSearchQuery(val);
          setVisibleLimit(PAGE_SIZE);
        }}
        searchPlaceholder="Search 100+ NFC tags, stands, wearables..."
        categories={NFC_CATEGORIES}
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryChange}
        priceRange={priceRange}
        onPriceRangeChange={(val) => {
          setPriceRange(val);
          setVisibleLimit(PAGE_SIZE);
        }}
        sortBy={sortBy}
        onSortChange={setSortBy}
        totalCount={filteredAndSorted.length}
        visibleCount={visibleItems.length}
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-10 md:py-12">
        {visibleItems.length === 0 ? (
          <div className="bg-white border border-[#E5E0D7] rounded-2xl py-16 px-6 text-center max-w-md mx-auto">
            <h2 className="text-lg font-medium text-[#182B49] mb-2">
              No matching NFC products found
            </h2>
            <p className="text-sm text-[#777777] mb-6">
              Try adjusting your search term, category filter, or price range.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="px-5 py-2.5 rounded-lg bg-[#182B49] hover:bg-[#112038] text-white text-xs font-medium uppercase tracking-wider transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {visibleItems.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {hasMore && (
              <div className="mt-12 flex flex-col items-center gap-3">
                <button
                  type="button"
                  onClick={() => setVisibleLimit((prev) => prev + PAGE_SIZE)}
                  className="px-7 py-3 rounded-xl bg-white hover:bg-[#182B49] text-[#182B49] hover:text-white border border-[#E5E0D7] hover:border-[#182B49] text-xs font-medium tracking-wider uppercase transition-colors"
                >
                  Load More NFC ({filteredAndSorted.length - visibleItems.length} remaining)
                </button>
              </div>
            )}
          </>
        )}

        <p className="mt-10 text-center text-[11px] font-mono text-[#777777]">
          Conceptual NFC form factors, finish options, and illustrative pricing
          for client review.
        </p>
      </div>
    </section>
  );
};
