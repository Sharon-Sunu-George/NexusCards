"use client";

import React from "react";
import Link from "next/link";
import { CARDS_COLLECTION } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { CardVisual } from "@/components/CardVisual";
import { ArrowRight, ShoppingBag } from "lucide-react";

export const CardsFeaturedBanner: React.FC = () => {
  const { addToCart } = useStore();
  const highlightedProduct = CARDS_COLLECTION[1]; // Metal Edition

  return (
    <section className="py-12 md:py-16 border-b border-[#E5E0D7] bg-[#F7F4ED]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="bg-[#182B49] text-white rounded-2xl p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5 flex items-center justify-center">
            <div className="w-full max-w-[340px]">
              <CardVisual
                finish={highlightedProduct.defaultFinish}
                variant={highlightedProduct.visualVariant}
                size="md"
                elevation="high"
                className="mx-auto"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E53935]" />
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-slate-300">
                Highlighted Collection Item
              </span>
            </div>

            <div className="flex flex-wrap items-baseline gap-4 mb-3">
              <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-white">
                {highlightedProduct.name}
              </h2>
              <span className="text-base font-mono text-slate-200">
                ${highlightedProduct.price}{" "}
                <span className="text-xs text-slate-300">(Illustrative)</span>
              </span>
            </div>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl mb-6">
              {highlightedProduct.description}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  addToCart(
                    highlightedProduct,
                    highlightedProduct.defaultFinish,
                    1
                  )
                }
                className="px-6 py-3 rounded-lg bg-white hover:bg-[#F7F4ED] text-[#182B49] text-xs font-medium tracking-wider uppercase inline-flex items-center gap-2 transition-colors"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Add to Bag</span>
              </button>

              <Link
                href={`/products/${highlightedProduct.id}`}
                className="px-6 py-3 rounded-lg bg-transparent hover:bg-white/10 text-white border border-white/25 text-xs font-medium tracking-wider uppercase inline-flex items-center gap-2 transition-colors"
              >
                <span>View Product</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
