"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PRODUCTS, Product } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { CardVisual } from "./CardVisual";
import { NfcTagVisual } from "./NfcTagVisual";
import { ArrowUpRight, Eye } from "lucide-react";

export const FeaturedProductsSection: React.FC = () => {
  const { setActiveQuickView, addToCart } = useStore();
  const [filter, setFilter] = useState<string>("All");

  const filteredProducts =
    filter === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) =>
          filter === "Cards"
            ? p.category === "Cards"
            : filter === "NFC"
            ? p.category === "NFC Technology"
            : p.category === "Ecosystem"
        );

  return (
    <section id="featured" className="py-24 md:py-32 border-b border-[#E5E0D7]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header & Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E53935]" />
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#777777]">
                Featured Collection
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#182B49] mb-3">
              Designed to stand out.
            </h2>
            <p className="text-base text-[#777777] font-normal max-w-lg">
              Discover selected concepts from the NexusCards collection.
            </p>
          </div>

          {/* Minimal Filter Tabs */}
          <div className="flex items-center gap-1.5 bg-white border border-[#E5E0D7] p-1.5 rounded-full self-start md:self-auto">
            {["All", "Cards", "NFC", "Ecosystem"].map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-4 py-1.5 text-xs font-medium rounded-full transition-all ${
                  filter === tab
                    ? "bg-[#182B49] text-white shadow-sm"
                    : "text-[#777777] hover:text-[#182B49] hover:bg-[#182B49]/5"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {filteredProducts.map((product: Product) => (
            <div
              key={product.id}
              className="group bg-white border border-[#E5E0D7] rounded-2xl p-5 flex flex-col justify-between hover:border-[#182B49]/40 transition-all duration-300"
            >
              <div>
                {/* Visual Canvas Stage */}
                <div className="relative w-full aspect-square bg-[#E7E5E1] rounded-xl overflow-hidden flex items-center justify-center p-4 mb-5 group/image">
                  <Link
                    href={`/products/${product.id}`}
                    aria-label={`View ${product.name}`}
                    className="absolute inset-0 flex items-center justify-center p-4"
                  >
                    {product.category === "NFC Technology" ? (
                      <div className="scale-75 group-hover/image:scale-80 transition-transform duration-500">
                        <NfcTagVisual size="sm" />
                      </div>
                    ) : product.category === "Ecosystem" ? (
                      <div className="relative w-full flex items-center justify-center">
                        <div className="scale-[0.5] -mr-8 transform -rotate-6">
                          <CardVisual finish="Space Black" size="sm" />
                        </div>
                        <div className="scale-[0.55] -ml-4 z-10">
                          <NfcTagVisual size="sm" />
                        </div>
                      </div>
                    ) : (
                      <div className="w-full flex items-center justify-center scale-[0.68] group-hover/image:scale-[0.72] transition-transform duration-500">
                        <CardVisual
                          finish={product.defaultFinish}
                          variant={product.visualVariant}
                          size="sm"
                          elevation="subtle"
                        />
                      </div>
                    )}
                  </Link>

                  {product.badge && (
                    <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-white/90 border border-[#E5E0D7] text-[10px] font-mono text-[#182B49] pointer-events-none">
                      {product.badge}
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => setActiveQuickView(product)}
                    aria-label={`Quick view ${product.name}`}
                    className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-white border border-[#E5E0D7] text-[#182B49] opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all shadow-sm hover:border-[#182B49]"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                </div>

                {/* Name & Price */}
                <div className="flex items-baseline justify-between mb-1.5">
                  <h3 className="text-base font-semibold text-[#182B49] group-hover:text-[#E53935] transition-colors">
                    <Link href={`/products/${product.id}`}>{product.name}</Link>
                  </h3>
                  <span className="text-sm font-mono font-medium text-[#292929]">
                    ${product.price}
                  </span>
                </div>

                {/* Description */}
                <p className="text-xs text-[#777777] line-clamp-2 leading-relaxed mb-4">
                  {product.description}
                </p>
              </div>

              {/* Card Footer */}
              <div className="pt-4 border-t border-[#E5E0D7] flex items-center justify-between">
                <Link
                  href={`/products/${product.id}`}
                  className="text-xs font-medium text-[#182B49] hover:text-[#E53935] flex items-center gap-1 transition-colors"
                >
                  <span>View Product</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>

                <button
                  type="button"
                  onClick={() => addToCart(product)}
                  className="px-3 py-1.5 rounded-lg bg-[#F7F4ED] hover:bg-[#182B49] hover:text-white border border-[#E5E0D7] text-[11px] font-medium tracking-wide uppercase transition-colors"
                >
                  + Bag
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Pricing disclaimer note */}
        <div className="mt-8 text-center text-xs text-[#777777]">
          * All listed prices are illustrative mock data for client presentation and review.
        </div>
      </div>
    </section>
  );
};
