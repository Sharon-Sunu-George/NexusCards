"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Eye, ShoppingBag } from "lucide-react";
import { Product } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { CardVisual } from "@/components/CardVisual";
import { NfcTagVisual } from "@/components/NfcTagVisual";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { setActiveQuickView, addToCart } = useStore();
  const [selectedFinish, setSelectedFinish] = useState(product.defaultFinish);

  const isNfc = product.category === "NFC Technology";

  return (
    <article className="nx-card nx-card-hover group p-4 flex flex-col justify-between">
      <div>
        {/* Product Image Stage */}
        <div className="relative w-full aspect-[4/3] bg-nexus-soft rounded-nx-sm ring-1 ring-inset ring-nexus-navy/[0.04] overflow-hidden flex items-center justify-center p-4 mb-4">
          <Link
            href={`/products/${product.id}`}
            aria-label={`View ${product.name}`}
            className="w-full h-full flex items-center justify-center"
          >
            {isNfc ? (
              <div className="scale-[0.78] group-hover:scale-[0.83] transition-transform duration-300">
                <NfcTagVisual
                  size="sm"
                  formFactor={product.nfcFormFactor}
                  finish={selectedFinish}
                />
              </div>
            ) : (
              <div className="w-full flex items-center justify-center scale-[0.78] sm:scale-[0.74] lg:scale-[0.70] group-hover:scale-[0.76] transition-transform duration-300">
                <CardVisual
                  finish={selectedFinish}
                  variant={product.visualVariant}
                  size="sm"
                  elevation="subtle"
                />
              </div>
            )}
          </Link>

          {/* Selective Signal Red Badge or Category Indicator */}
          {product.badge ? (
            <span className="nx-pill absolute top-3 left-3 border-nexus-red/25 text-nexus-red pointer-events-none">
              {product.badge}
            </span>
          ) : (
            product.collectionTag && (
              <span className="nx-pill absolute top-3 left-3 bg-white/90 pointer-events-none">
                {product.collectionTag}
              </span>
            )
          )}

          {/* Quick View Trigger */}
          <button
            type="button"
            onClick={() => setActiveQuickView(product, selectedFinish)}
            aria-label={`Quick view ${product.name}`}
            className="hidden sm:flex absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-white border border-nexus-border text-nexus-navy opacity-0 group-hover:opacity-100 items-center justify-center transition-all shadow-nx-xs hover:border-nexus-navy hover:bg-nexus-bg"
          >
            <Eye className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Name & Illustrative Price */}
        <div className="flex items-baseline justify-between gap-2 mb-1.5">
          <h3 className="text-sm sm:text-base font-medium tracking-tight text-nexus-navy group-hover:text-nexus-red transition-colors leading-snug">
            <Link href={`/products/${product.id}`}>{product.name}</Link>
          </h3>
          <div className="text-right shrink-0">
            <span className="text-sm font-mono font-medium tabular-nums text-nexus-charcoal">
              ${product.price}
            </span>
          </div>
        </div>

        {/* Concise Description */}
        <p className="text-xs text-nexus-muted leading-relaxed line-clamp-2 mb-3.5">
          {product.tagline}
        </p>

        {/* Finish Swatches */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-1.5">
            {product.finishes.map((finish) => {
              const isSelected = selectedFinish === finish.name;
              return (
                <button
                  key={finish.name}
                  type="button"
                  onClick={() => setSelectedFinish(finish.name)}
                  title={finish.name}
                  aria-label={`Select ${finish.name} finish for ${product.name}`}
                  className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-navy focus-visible:ring-offset-1 ${
                    isSelected
                      ? "border-nexus-navy ring-1 ring-nexus-navy"
                      : "border-nexus-border hover:border-nexus-navy/60"
                  }`}
                >
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-nexus-navy/15"
                    style={{ backgroundColor: finish.hex }}
                  />
                </button>
              );
            })}
          </div>
          <span className="text-[11px] text-nexus-muted truncate">
            {selectedFinish}
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="pt-3 border-t border-nexus-border flex items-center gap-2">
        <button
          type="button"
          onClick={() => addToCart(product, selectedFinish, 1)}
          className="nx-btn nx-btn-primary flex-1 py-2.5 px-3"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          <span>Add to Bag</span>
        </button>
        <Link
          href={`/products/${product.id}`}
          className="nx-btn nx-btn-secondary bg-nexus-bg py-2.5 px-3"
        >
          View
        </Link>
      </div>
    </article>
  );
};
