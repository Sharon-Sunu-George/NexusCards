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
      if (item.nfcFormFactor === "stand" || item.nfcFormFactor === "band") {
        return false;
      }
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
    <section className="border-b border-nexus-border bg-nexus-bg">
      <SmartToolbar
        searchQuery={searchQuery}
        onSearchChange={(val) => {
          setSearchQuery(val);
          setVisibleLimit(PAGE_SIZE);
        }}
        searchPlaceholder="Search NFC tags & kits..."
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
          <div className="nx-card rounded-2xl py-16 px-6 text-center max-w-md mx-auto">
            <h2 className="text-lg font-medium text-nexus-navy mb-2">
              No matching NFC products found
            </h2>
            <p className="text-sm text-nexus-muted mb-6">
              Try adjusting your search term, category filter, or price range.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="nx-btn nx-btn-primary px-5 py-2.5"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {visibleItems.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {hasMore && (
              <div className="mt-12 flex flex-col items-center gap-3">
                <button
                  type="button"
                  onClick={() => setVisibleLimit((prev) => prev + PAGE_SIZE)}
                  className="nx-btn nx-btn-secondary px-7 py-3 hover:bg-nexus-navy hover:text-white"
                >
                  Load More NFC ({filteredAndSorted.length - visibleItems.length} remaining)
                </button>
              </div>
            )}
          </>
        )}

        <p className="nx-eyebrow mt-10 text-center">
          Conceptual NFC form factors, finish options, and illustrative pricing
          for client review.
        </p>
      </div>
    </section>
  );
};
