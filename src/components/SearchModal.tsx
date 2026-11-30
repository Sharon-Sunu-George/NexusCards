"use client";

import React, { useState } from "react";
import { useStore } from "@/context/StoreContext";
import { Search, X, ArrowRight, Tag, CreditCard, Cpu } from "lucide-react";
import { PRODUCTS } from "@/data/products";

export const SearchModal: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen, setActiveQuickView } = useStore();
  const [query, setQuery] = useState("");

  if (!isSearchOpen) return null;

  const filteredProducts = PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.tagline.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase()) ||
      p.material.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto p-4 sm:p-6 md:p-20 flex justify-center items-start">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
        onClick={() => setIsSearchOpen(false)}
      />

      <div className="relative w-full max-w-2xl bg-[#F7F7F5] border border-[#DADADA] rounded-2xl shadow-2xl overflow-hidden z-10">
        {/* Search Input Bar */}
        <div className="p-4 sm:p-6 border-b border-[#DADADA] flex items-center gap-3 bg-white">
          <Search className="w-5 h-5 text-[#777777] shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search cards, titanium finishes, NFC tags, collections..."
            className="w-full bg-transparent text-[#171717] placeholder-[#777777] text-base focus:outline-none"
            autoFocus
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="p-1 rounded-full text-[#777777] hover:text-[#171717]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-mono text-[#777777] bg-[#F7F7F5] border border-[#DADADA] rounded">
            ESC
          </kbd>
        </div>

        {/* Results / Suggestions */}
        <div className="p-6 max-h-[60vh] overflow-y-auto space-y-6">
          {/* Quick Category Anchors */}
          <div>
            <h4 className="text-[11px] font-mono tracking-wider uppercase text-[#777777] mb-3">
              Quick Navigation
            </h4>
            <div className="flex flex-wrap gap-2">
              <a
                href="#cards"
                onClick={() => setIsSearchOpen(false)}
                className="px-3 py-1.5 rounded-full text-xs font-medium bg-white border border-[#DADADA] text-[#171717] hover:border-[#171717] flex items-center gap-1.5 transition-colors"
              >
                <CreditCard className="w-3.5 h-3.5 text-[#315EFB]" />
                <span>Cards Category</span>
              </a>
              <a
                href="#nfc"
                onClick={() => setIsSearchOpen(false)}
                className="px-3 py-1.5 rounded-full text-xs font-medium bg-white border border-[#DADADA] text-[#171717] hover:border-[#171717] flex items-center gap-1.5 transition-colors"
              >
                <Cpu className="w-3.5 h-3.5 text-[#315EFB]" />
                <span>NFC Technology</span>
              </a>
              <a
                href="#featured"
                onClick={() => setIsSearchOpen(false)}
                className="px-3 py-1.5 rounded-full text-xs font-medium bg-white border border-[#DADADA] text-[#171717] hover:border-[#171717] flex items-center gap-1.5 transition-colors"
              >
                <Tag className="w-3.5 h-3.5 text-[#315EFB]" />
                <span>Featured Collection</span>
              </a>
            </div>
          </div>

          {/* Product Results */}
          <div>
            <h4 className="text-[11px] font-mono tracking-wider uppercase text-[#777777] mb-3">
              Products ({filteredProducts.length})
            </h4>

            {filteredProducts.length === 0 ? (
              <p className="text-sm text-[#777777] py-4 text-center">
                No products found matching &ldquo;{query}&rdquo;.
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-2">
                {filteredProducts.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => {
                      setActiveQuickView(p);
                      setIsSearchOpen(false);
                    }}
                    className="p-3 bg-white border border-[#DADADA] rounded-xl flex items-center justify-between hover:border-[#315EFB] cursor-pointer group transition-all"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-[#171717] group-hover:text-[#315EFB] transition-colors">
                          {p.name}
                        </span>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#F7F7F5] border border-[#DADADA] text-[#777777]">
                          {p.category}
                        </span>
                      </div>
                      <p className="text-xs text-[#777777] mt-0.5">
                        {p.tagline}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="font-mono text-sm font-medium text-[#171717]">
                        ${p.price}
                      </span>
                      <div className="w-7 h-7 rounded-full bg-[#F7F7F5] border border-[#DADADA] flex items-center justify-center group-hover:bg-[#315EFB] group-hover:text-white transition-colors">
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer info */}
        <div className="p-4 bg-white/70 border-t border-[#DADADA] text-center text-xs text-[#777777]">
          Showing live prototype catalog items for client presentation
        </div>
      </div>
    </div>
  );
};
