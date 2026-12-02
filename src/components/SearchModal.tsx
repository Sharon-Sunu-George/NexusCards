"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";
import { Search, X, ArrowRight, CreditCard, Cpu } from "lucide-react";
import { ALL_CATALOG_PRODUCTS } from "@/data/products";

export const SearchModal: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen } = useStore();
  const [query, setQuery] = useState("");

  if (!isSearchOpen) return null;

  const filteredProducts = ALL_CATALOG_PRODUCTS.filter(
    (p) =>
      p.nfcFormFactor !== "stand" &&
      p.nfcFormFactor !== "band" &&
      (p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.tagline.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase()) ||
        p.material.toLowerCase().includes(query.toLowerCase()))
  );

  const displayedProducts = query.trim()
    ? filteredProducts
    : filteredProducts.slice(0, 6);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto p-4 sm:p-6 md:p-20 flex justify-center items-start">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-nexus-navy/50 backdrop-blur-sm transition-opacity"
        onClick={() => setIsSearchOpen(false)}
      />

      <div className="relative w-full max-w-2xl bg-nexus-bg border border-nexus-border rounded-3xl shadow-nx-lg overflow-hidden z-10">
        {/* Search Input Bar */}
        <div className="p-4 sm:p-6 border-b border-nexus-border flex items-center gap-3 bg-white focus-within:border-nexus-navy/30">
          <Search className="w-5 h-5 text-nexus-muted shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search cards, finishes, NFC tags, collections..."
            className="w-full bg-transparent text-nexus-navy placeholder-nexus-muted text-base focus:outline-none"
            autoFocus
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="p-1 rounded-full text-nexus-muted hover:text-nexus-navy"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-mono text-nexus-muted bg-nexus-bg border border-nexus-border rounded-md">
            ESC
          </kbd>
        </div>

        {/* Results / Suggestions */}
        <div className="p-6 max-h-[60vh] overflow-y-auto space-y-6">
          {/* Quick Category Anchors */}
          <div>
            <h4 className="text-[11px] font-mono tracking-wider uppercase text-nexus-muted mb-3">
              Quick Navigation
            </h4>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/cards"
                onClick={() => setIsSearchOpen(false)}
                className="px-3 py-1.5 rounded-full text-xs font-medium bg-white border border-nexus-border text-nexus-navy hover:border-nexus-navy flex items-center gap-1.5 transition-colors"
              >
                <CreditCard className="w-3.5 h-3.5 text-nexus-navy" />
                <span>Cards Collection</span>
              </Link>
              <Link
                href="/nfc"
                onClick={() => setIsSearchOpen(false)}
                className="px-3 py-1.5 rounded-full text-xs font-medium bg-white border border-nexus-border text-nexus-navy hover:border-nexus-navy flex items-center gap-1.5 transition-colors"
              >
                <Cpu className="w-3.5 h-3.5 text-nexus-navy" />
                <span>NFC Technology</span>
              </Link>
            </div>
          </div>

          {/* Product Results */}
          <div>
            <h4 className="text-[11px] font-mono tracking-wider uppercase text-nexus-muted mb-3">
              Products ({filteredProducts.length})
            </h4>

            {filteredProducts.length === 0 ? (
              <p className="text-sm text-nexus-muted py-4 text-center">
                No products found matching &ldquo;{query}&rdquo;.
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-2">
                {displayedProducts.map((p) => (
                  <Link
                    href={`/products/${p.id}`}
                    onClick={() => setIsSearchOpen(false)}
                    key={p.id}
                    className="nx-card p-3 flex items-center justify-between hover:border-nexus-navy hover:shadow-nx-sm group"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-nexus-navy group-hover:text-nexus-red transition-colors">
                          {p.name}
                        </span>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-nexus-bg border border-nexus-border text-nexus-muted">
                          {p.category}
                        </span>
                      </div>
                      <p className="text-xs text-nexus-muted mt-0.5">
                        {p.tagline}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="font-mono text-sm font-medium tabular-nums text-nexus-navy">
                        ${p.price}
                      </span>
                      <span className="text-[9px] text-nexus-muted">Illustrative</span>
                      <div className="w-7 h-7 rounded-full bg-nexus-bg border border-nexus-border flex items-center justify-center group-hover:bg-nexus-navy group-hover:text-white transition-colors">
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer info */}
        <div className="p-4 bg-white/70 border-t border-nexus-border text-center text-xs text-nexus-muted">
          Showing live prototype catalog items for client presentation
        </div>
      </div>
    </div>
  );
};
