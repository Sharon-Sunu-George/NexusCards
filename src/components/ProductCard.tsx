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

const MAX_VISIBLE_SWATCHES = 4;

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { setActiveQuickView, addToCart } = useStore();
  const [selectedFinish, setSelectedFinish] = useState(product.defaultFinish);

  const isNfc = product.category === "NFC Technology";
  const isEcosystem = product.category === "Ecosystem";
  const visibleFinishes = product.finishes.slice(0, MAX_VISIBLE_SWATCHES);
  const extraFinishCount = Math.max(0, product.finishes.length - MAX_VISIBLE_SWATCHES);

  return (
    <article className="nx-card nx-card-hover group flex flex-col justify-between p-4 hover:border-nexus-red">
      <div>
        {/* Studio Product Stage */}
        <div className="relative mb-4 flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-nx-sm bg-nexus-soft p-4">
          <Link
            href={`/products/${product.id}`}
            aria-label={`View ${product.name}`}
            className="flex h-full w-full items-center justify-center"
          >
            {isNfc ? (
              <div className="scale-[0.8] transition-transform duration-500 ease-[var(--nx-ease)] group-hover:scale-[0.84]">
                <NfcTagVisual
                  size="sm"
                  formFactor={product.nfcFormFactor}
                  finish={selectedFinish}
                />
              </div>
            ) : isEcosystem ? (
              <div className="relative flex w-full items-center justify-center transition-transform duration-500 ease-[var(--nx-ease)] group-hover:scale-[1.03]">
                <div className="-mr-8 -rotate-6 scale-[0.52]">
                  <CardVisual finish={selectedFinish} size="sm" />
                </div>
                <div className="z-10 -ml-4 scale-[0.56]">
                  <NfcTagVisual
                    size="sm"
                    finish="Obsidian Matte"
                    formFactor="disc"
                  />
                </div>
              </div>
            ) : (
              <div className="flex w-full items-center justify-center scale-[0.76] transition-transform duration-500 ease-[var(--nx-ease)] group-hover:scale-[0.8] sm:scale-[0.72]">
                <CardVisual
                  finish={selectedFinish}
                  variant={product.visualVariant}
                  size="sm"
                  elevation="subtle"
                />
              </div>
            )}
          </Link>

          {product.badge ? (
            <span className="nx-pill pointer-events-none absolute left-3 top-3 border-nexus-border bg-nexus-soft text-nexus-navy">
              {product.badge}
            </span>
          ) : (
            product.collectionTag && (
              <span className="nx-pill pointer-events-none absolute left-3 top-3 bg-white/90">
                {product.collectionTag}
              </span>
            )
          )}

          <button
            type="button"
            onClick={() => setActiveQuickView(product, selectedFinish)}
            aria-label={`Quick view ${product.name}`}
            className="absolute bottom-2.5 right-2.5 hidden items-center gap-1.5 rounded-full border border-nexus-border bg-[#F9F7F2]/95 px-2.5 py-1 text-[11px] font-medium text-nexus-navy opacity-0 shadow-nx-xs transition-all duration-150 hover:border-nexus-navy hover:bg-white group-hover:opacity-100 sm:flex"
          >
            <Eye className="h-3 w-3" />
            <span>Quick View</span>
          </button>
        </div>

        {/* Swatches Above Title (Bellroy-style) */}
        <div className="mb-2.5 flex items-center justify-between gap-2">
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
                  className="-mx-1.5 flex h-11 w-11 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-navy sm:-mx-1 sm:h-9 sm:w-9"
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

        {/* Title & Price */}
        <div className="mb-1 flex items-baseline justify-between gap-2">
          <h3 className="text-sm font-semibold leading-snug tracking-tight text-nexus-navy transition-colors group-hover:text-nexus-red sm:text-base">
            <Link href={`/products/${product.id}`}>{product.name}</Link>
          </h3>
          <span className="shrink-0 font-mono text-sm font-medium tabular-nums text-nexus-charcoal">
            ${product.price}
          </span>
        </div>

        <p className="mb-4 line-clamp-2 text-xs leading-relaxed text-nexus-muted">
          {product.tagline}
        </p>
      </div>

      {/* Single Clean Action */}
      <div className="border-t border-nexus-border pt-3">
        <button
          type="button"
          onClick={() => addToCart(product, selectedFinish, 1)}
          className="nx-btn nx-btn-primary w-full px-3 py-2.5 hover:border-nexus-red hover:bg-nexus-red"
        >
          <ShoppingBag className="h-3.5 w-3.5" />
          <span>Add to Bag</span>
        </button>
      </div>
    </article>
  );
};
