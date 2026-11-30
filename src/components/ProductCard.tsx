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
    <article className="group bg-white border border-[#E5E0D7] rounded-xl p-4 flex flex-col justify-between hover:border-[#182B49]/40 transition-colors duration-200">
      <div>
        {/* Product Image Stage */}
        <div className="relative w-full aspect-[4/3] bg-[#E7E5E1] rounded-lg overflow-hidden flex items-center justify-center p-4 mb-4">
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
            <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-white border border-[#E5E0D7] text-[10px] font-mono uppercase tracking-wider text-[#E53935] pointer-events-none">
              {product.badge}
            </span>
          ) : (
            product.collectionTag && (
              <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-white/90 border border-[#E5E0D7] text-[10px] font-mono uppercase tracking-wider text-[#777777] pointer-events-none">
                {product.collectionTag}
              </span>
            )
          )}

          {/* Quick View Trigger */}
          <button
            type="button"
            onClick={() => setActiveQuickView(product, selectedFinish)}
            aria-label={`Quick view ${product.name}`}
            className="hidden sm:flex absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-white border border-[#E5E0D7] text-[#182B49] opacity-0 group-hover:opacity-100 items-center justify-center transition-opacity hover:border-[#182B49]"
          >
            <Eye className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Name & Illustrative Price */}
        <div className="flex items-baseline justify-between gap-2 mb-1.5">
          <h3 className="text-sm sm:text-base font-medium text-[#182B49] group-hover:text-[#E53935] transition-colors leading-snug">
            <Link href={`/products/${product.id}`}>{product.name}</Link>
          </h3>
          <div className="text-right shrink-0">
            <span className="text-sm font-mono font-medium text-[#292929]">
              ${product.price}
            </span>
          </div>
        </div>

        {/* Concise Description */}
        <p className="text-xs text-[#777777] leading-relaxed line-clamp-2 mb-3.5">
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
                  className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all ${
                    isSelected
                      ? "border-[#182B49] ring-1 ring-[#182B49]"
                      : "border-[#E5E0D7] hover:border-[#182B49]/60"
                  }`}
                >
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-black/15"
                    style={{ backgroundColor: finish.hex }}
                  />
                </button>
              );
            })}
          </div>
          <span className="text-[11px] text-[#777777] truncate">
            {selectedFinish}
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="pt-3 border-t border-[#E5E0D7] flex items-center gap-2">
        <button
          type="button"
          onClick={() => addToCart(product, selectedFinish, 1)}
          className="flex-1 py-2.5 px-3 rounded-lg bg-[#182B49] hover:bg-[#112038] text-white text-[11px] font-medium tracking-wide uppercase flex items-center justify-center gap-1.5 transition-colors"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          <span>Add to Bag</span>
        </button>
        <Link
          href={`/products/${product.id}`}
          className="py-2.5 px-3 rounded-lg bg-[#F7F4ED] hover:bg-white border border-[#E5E0D7] text-[#182B49] text-[11px] font-medium transition-colors"
        >
          View
        </Link>
      </div>
    </article>
  );
};
