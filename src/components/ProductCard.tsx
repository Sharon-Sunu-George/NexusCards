"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Eye } from "lucide-react";
import { Product } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { CardVisual } from "@/components/CardVisual";
import { NfcTagVisual } from "@/components/NfcTagVisual";
import { AddToCartButton } from "@/components/kokonutui/cart-button";

interface ProductCardProps {
  product: Product;
}

const MAX_VISIBLE_SWATCHES = 4;

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { cart, setActiveQuickView, addToCart, updateQuantity } = useStore();
  const [selectedFinish, setSelectedFinish] = useState(product.defaultFinish);

  const cartItem = cart.find(
    (item) => item.product.id === product.id && item.finish === selectedFinish
  );
  const currentQty = cartItem?.quantity ?? 0;

  const handleQuantityChange = (nextQty: number) => {
    if (currentQty === 0 && nextQty > 0) {
      addToCart(product, selectedFinish, nextQty, { openCart: false });
    } else {
      updateQuantity(product.id, selectedFinish, nextQty);
    }
  };

  const isNfc = product.category === "NFC Technology";
  const isEcosystem = product.category === "Ecosystem";
  const visibleFinishes = product.finishes.slice(0, MAX_VISIBLE_SWATCHES);
  const extraFinishCount = Math.max(0, product.finishes.length - MAX_VISIBLE_SWATCHES);

  return (
    <article className="group flex flex-col">
      {/* Borderless Stone Stage with Studio Lighting */}
      <div
        className="relative mb-4 flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-nx border border-[rgba(30,29,27,0.10)] p-5"
        style={{
          background:
            "radial-gradient(circle at 50% 42%, #F6F4EE 0%, #E7E3DA 100%)",
        }}
      >
        {/* Soft specular light reflection sweep on hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[150%]"
        />

        <Link
          href={`/products/${product.id}`}
          aria-label={`View ${product.name}`}
          className="flex h-full w-full items-center justify-center drop-shadow-[0_14px_20px_rgba(30,29,27,0.14)] transition-transform duration-300 ease-[var(--nx-ease)] group-hover:-translate-y-1"
        >
          {isNfc ? (
            <div className="scale-[0.94]">
              <NfcTagVisual
                size="sm"
                formFactor={product.nfcFormFactor}
                finish={selectedFinish}
              />
            </div>
          ) : isEcosystem ? (
            <div className="relative flex w-full items-center justify-center">
              <div className="-mr-8 -rotate-6 scale-[0.58]">
                <CardVisual finish={selectedFinish} size="sm" />
              </div>
              <div className="z-10 -ml-4 scale-[0.62]">
                <NfcTagVisual
                  size="sm"
                  finish="Obsidian Matte"
                  formFactor="disc"
                />
              </div>
            </div>
          ) : (
            <div className="flex w-full items-center justify-center scale-[0.88] sm:scale-[0.86]">
              <CardVisual
                finish={selectedFinish}
                variant={product.visualVariant}
                size="sm"
                elevation="subtle"
              />
            </div>
          )}
        </Link>

        {/* Compact Floating Action Bar (visible on mobile, hover-revealed on desktop) */}
        <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1 rounded-full border border-[#1E1D1B]/10 bg-[#F9F7F2]/95 p-1 opacity-100 shadow-nx-sm backdrop-blur-sm transition-all duration-200 ease-[var(--nx-ease)] sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100">
          <button
            type="button"
            onClick={() => setActiveQuickView(product, selectedFinish)}
            className="flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-medium text-[#1E1D1B] transition-colors hover:bg-[#EFECE6]"
          >
            <Eye className="h-3 w-3" />
            <span>Quick View</span>
          </button>
          <span className="h-3 w-px bg-[#1E1D1B]/15" aria-hidden="true" />
          <AddToCartButton
            quantity={currentQty}
            max={99}
            name={product.name}
            label="Add"
            onQuantityChange={handleQuantityChange}
          />
        </div>
      </div>

      {/* Swatches + Active Finish Name */}
      <div className="mb-2 flex items-center justify-between gap-2">
        <div className="flex items-center gap-0.5">
          {visibleFinishes.map((finish) => {
            const isSelected = selectedFinish === finish.name;
            return (
              <button
                key={finish.name}
                type="button"
                onClick={() => setSelectedFinish(finish.name)}
                title={finish.name}
                aria-label={`Select ${finish.name} finish for ${product.name}`}
                className="-mx-1.5 flex h-11 w-11 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-navy sm:-mx-1 sm:h-8 sm:w-8"
              >
                <span
                  className={`flex h-4 w-4 items-center justify-center rounded-full border transition-all ${
                    isSelected
                      ? "border-nexus-red ring-1 ring-nexus-red ring-offset-1"
                      : "border-nexus-border hover:border-nexus-navy/60"
                  }`}
                >
                  <span
                    className="h-3 w-3 rounded-full border border-black/10"
                    style={{ backgroundColor: finish.hex }}
                  />
                </span>
              </button>
            );
          })}
          {extraFinishCount > 0 && (
            <Link
              href={`/products/${product.id}`}
              className="ml-1 text-[11px] font-medium text-nexus-muted hover:text-nexus-navy"
            >
              +{extraFinishCount}
            </Link>
          )}
        </div>
        <span className="truncate text-[11px] text-nexus-muted">
          {selectedFinish}
        </span>
      </div>

      {/* Title & Price on One Clean Row */}
      <div className="flex items-baseline justify-between gap-2">
        <h3 className="text-sm font-medium tracking-tight text-nexus-navy transition-colors group-hover:text-nexus-red sm:text-base">
          <Link href={`/products/${product.id}`}>{product.name}</Link>
        </h3>
        <span className="shrink-0 font-mono text-sm font-medium tabular-nums text-nexus-charcoal">
          ${product.price}
        </span>
      </div>

      {/* Concise 1-line Material Description */}
      <p className="mt-1 line-clamp-1 text-xs text-nexus-muted">
        {product.material}
      </p>
    </article>
  );
};
