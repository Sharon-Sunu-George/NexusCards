"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "motion/react";
import {
  X,
  ArrowUpDown,
  SlidersHorizontal,
  ChevronDown,
} from "lucide-react";
import ActionSearchBar, { type CommandItem } from "@/components/kokonutui/action-search-bar";
import { CARDS_COLLECTION, NFC_COLLECTION } from "@/data/products";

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
  const router = useRouter();
  const pathname = usePathname();
  const [navHidden, setNavHidden] = useState(false);
  const lastScrollY = useRef(0);
  const ticking = useRef(false);

  const searchItems: CommandItem[] = useMemo(() => {
    const source =
      pathname === "/nfc"
        ? NFC_COLLECTION.filter(
            (p) => p.nfcFormFactor !== "stand" && p.nfcFormFactor !== "band"
          )
        : CARDS_COLLECTION;

    return source.map((p) => ({
      id: p.id,
      label: p.name,
      group: p.collectionTag || p.category,
      keywords: [p.tagline, p.material, p.defaultFinish],
      href: `/products/${p.id}`,
    }));
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      if (ticking.current) return;
      ticking.current = true;
      window.requestAnimationFrame(() => {
        const currentY = window.scrollY;
        const delta = currentY - lastScrollY.current;
        if (currentY <= 80) {
          setNavHidden(false);
        } else if (delta > 4) {
          setNavHidden(true);
        } else if (delta < -4) {
          setNavHidden(false);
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
      className={`sticky z-30 bg-[#F9F7F2] border-b border-[#1E1D1B]/10 transition-[top] duration-[250ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
        navHidden ? "top-0" : "top-20"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-3.5 space-y-3">
        {/* Top Row: Search + Price + Sort */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* ActionSearchBar (Warm Studio reskinned) */}
          <div className="relative flex-1 max-w-md [&_*]:border-[#1E1D1B]/12 [&_input]:bg-[#EFECE6]/60 [&_input]:text-[#1E1D1B] [&_input]:placeholder:text-[#736E66]">
            <ActionSearchBar
              items={searchItems}
              placeholder={searchPlaceholder}
              onQueryChange={onSearchChange}
              onSelect={(item) => {
                if (item.href) {
                  router.push(item.href);
                } else {
                  onSearchChange(item.label);
                }
              }}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                aria-label="Clear search"
                className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-mono text-[#B8502D] hover:underline"
              >
                <X className="w-3 h-3" />
                <span>Clear &ldquo;{searchQuery}&rdquo;</span>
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
                <option value="under-75">Under ₹75</option>
                <option value="75-120">₹75 – ₹120</option>
                <option value="over-120">₹120+</option>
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
                className={`relative shrink-0 px-3.5 py-1.5 text-xs font-medium rounded-lg border transition-colors flex items-center gap-1.5 ${
                  isSelected
                    ? "text-white border-nexus-red"
                    : "bg-white text-nexus-muted border-nexus-border hover:text-nexus-navy hover:border-nexus-navy/40"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="active-category-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-[7px] bg-nexus-red"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
