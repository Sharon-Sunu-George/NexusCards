"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Search,
  X,
  ArrowUpDown,
  SlidersHorizontal,
  ChevronDown,
} from "lucide-react";

export type PriceRangeFilter = "all" | "under-75" | "75-120" | "over-120";
export type MarketplaceSort = "featured" | "price-asc" | "price-desc" | "name-asc";

interface SmartToolbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder?: string;
  categories: string[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  priceRange: PriceRangeFilter;
  onPriceRangeChange: (range: PriceRangeFilter) => void;
  sortBy: MarketplaceSort;
  onSortChange: (sort: MarketplaceSort) => void;
  totalCount: number;
  visibleCount: number;
}

export const SmartToolbar: React.FC<SmartToolbarProps> = ({
  searchQuery,
  onSearchChange,
  searchPlaceholder = "Search products...",
  categories,
  activeCategory,
  onCategoryChange,
  priceRange,
  onPriceRangeChange,
  sortBy,
  onSortChange,
  totalCount,
  visibleCount,
}) => {
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const handleScroll = () => {
      if (ticking.current) return;
      ticking.current = true;

      window.requestAnimationFrame(() => {
        const currentY = window.scrollY;
        const delta = currentY - lastScrollY.current;

        if (currentY <= 120) {
          setIsVisible(true);
        } else if (delta > 10) {
          setIsVisible(false);
        } else if (delta < -10) {
          setIsVisible(true);
        }

        lastScrollY.current = currentY;
        ticking.current = false;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`sticky top-20 z-30 bg-nexus-bg/95 supports-[backdrop-filter]:bg-nexus-bg/80 backdrop-blur-md border-b border-nexus-border transition-all duration-300 ${
        isVisible
          ? "translate-y-0 opacity-100"
          : "-translate-y-full opacity-0 pointer-events-none"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-3.5 space-y-3">
        {/* Top Row: Search + Price + Sort */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Search Input */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-nexus-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={searchPlaceholder}
              aria-label={searchPlaceholder}
              className="nx-input w-full pl-10 pr-9 py-2 text-xs placeholder-nexus-muted"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-nexus-muted hover:text-nexus-navy"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Right Controls: Count, Price Filter, Sort */}
          <div className="flex flex-wrap items-center justify-between md:justify-end gap-2.5">
            <span className="text-xs font-mono tabular-nums text-nexus-muted mr-1">
              {visibleCount} of {totalCount}
            </span>

            {/* Price Filter */}
            <div className="relative flex items-center">
              <SlidersHorizontal className="w-3.5 h-3.5 text-nexus-muted absolute left-3 pointer-events-none" />
              <select
                aria-label="Filter by price"
                value={priceRange}
                onChange={(e) =>
                  onPriceRangeChange(e.target.value as PriceRangeFilter)
                }
                className="nx-input appearance-none pl-8 pr-7 py-2 text-xs font-medium text-nexus-navy hover:border-nexus-navy/50 cursor-pointer"
              >
                <option value="all">All Prices</option>
                <option value="under-75">Under $75</option>
                <option value="75-120">$75 – $120</option>
                <option value="over-120">$120+</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-2.5 w-3 h-3 text-nexus-muted" />
            </div>

            {/* Sort Control */}
            <div className="relative flex items-center">
              <ArrowUpDown className="w-3.5 h-3.5 text-nexus-muted absolute left-3 pointer-events-none" />
              <select
                aria-label="Sort products"
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as MarketplaceSort)}
                className="nx-input appearance-none pl-8 pr-7 py-2 text-xs font-medium text-nexus-navy hover:border-nexus-navy/50 cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name-asc">Name: A–Z</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-2.5 w-3 h-3 text-nexus-muted" />
            </div>
          </div>
        </div>

        {/* Bottom Row: Category Pills */}
        <div
          role="tablist"
          aria-label="Collection categories"
          className="flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar"
        >
          {categories.map((cat) => {
            const isSelected = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onCategoryChange(cat)}
                className={`shrink-0 px-3.5 py-1.5 text-xs font-medium rounded-lg border transition-colors flex items-center gap-1.5 ${
                  isSelected
                    ? "bg-nexus-navy text-white border-nexus-navy"
                    : "bg-white text-nexus-muted border-nexus-border hover:text-nexus-navy hover:border-nexus-navy/40"
                }`}
              >
                {isSelected && (
                  <span className="w-1.5 h-1.5 rounded-full bg-nexus-red" />
                )}
                <span>{cat}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
