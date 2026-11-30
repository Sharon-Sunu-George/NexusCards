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
    <section className="py-12 md:py-16 border-b border-nexus-border bg-nexus-bg">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="bg-nexus-navy text-white rounded-3xl border border-nexus-navy-deep shadow-nx-md p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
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
              <span className="w-1.5 h-1.5 rounded-full bg-nexus-red" />
              <span className="nx-eyebrow text-white/60">
                Highlighted Collection Item
              </span>
            </div>

            <div className="flex flex-wrap items-baseline gap-4 mb-3">
              <h2 className="nx-display text-2xl sm:text-3xl font-medium text-white">
                {highlightedProduct.name}
              </h2>
              <span className="text-base font-mono tabular-nums text-white/80">
                ${highlightedProduct.price}{" "}
                <span className="text-xs text-white/60">(Illustrative)</span>
              </span>
            </div>

            <p className="text-sm sm:text-base text-white/70 leading-relaxed max-w-xl mb-6 text-pretty">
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
                className="nx-btn nx-btn-inverse px-6 py-3"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Add to Bag</span>
              </button>

              <Link
                href={`/products/${highlightedProduct.id}`}
                className="nx-btn nx-btn-outline-inverse px-6 py-3"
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
