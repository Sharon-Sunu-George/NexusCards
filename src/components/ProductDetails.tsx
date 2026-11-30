"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Minus, Plus, ShoppingBag } from "lucide-react";
import { Product } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { CardVisual } from "@/components/CardVisual";
import { NfcTagVisual } from "@/components/NfcTagVisual";

interface ProductDetailsProps {
  product: Product;
}

export const ProductDetails: React.FC<ProductDetailsProps> = ({ product }) => {
  const [selectedFinish, setSelectedFinish] = useState(product.defaultFinish);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useStore();

  const collectionHref =
    product.category === "NFC Technology"
      ? "/nfc"
      : product.category === "Cards"
        ? "/cards"
        : "/";
  const collectionLabel =
    product.category === "NFC Technology"
      ? "Back to NFC Collection"
      : product.category === "Cards"
        ? "Back to Cards Collection"
        : "Back to NexusCards";

  return (
    <main className="flex-1">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-8 md:py-12">
        <Link
          href={collectionHref}
          className="inline-flex items-center gap-2 text-xs font-medium text-[#777777] hover:text-[#182B49] transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          {collectionLabel}
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          <div className="relative min-h-[360px] sm:min-h-[480px] bg-[#182B49] rounded-3xl border border-black/10 flex items-center justify-center overflow-hidden p-8 sm:p-12">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent pointer-events-none" />
            {product.category === "NFC Technology" ? (
              <NfcTagVisual size="lg" />
            ) : (
              <div className="w-full max-w-[440px]">
                <CardVisual
                  finish={selectedFinish}
                  variant={product.visualVariant}
                  size="hero"
                  elevation="high"
                  className="mx-auto"
                />
              </div>
            )}
            <span className="absolute bottom-5 left-5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[10px] font-mono text-zinc-300">
              Concept preview
            </span>
          </div>

          <section className="py-2 lg:py-8">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-[11px] font-mono tracking-widest uppercase text-[#182B49] font-semibold">
                {product.category}
              </span>
              {product.badge && (
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white border border-[#E5E0D7] text-[#182B49]">
                  {product.badge}
                </span>
              )}
            </div>

            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#182B49]">
              {product.name}
            </h1>

            <p className="text-sm text-[#777777] leading-relaxed mt-4">
              {product.description}
            </p>

            <div className="mt-6 mb-8">
              <p className="text-2xl font-mono font-medium text-[#182B49]">
                ${product.price} {product.currency}
              </p>
              <p className="text-xs text-[#777777] mt-1">
                Illustrative prototype pricing
              </p>
            </div>

            <div className="border-t border-[#E5E0D7] pt-6">
              <div className="flex items-baseline justify-between gap-3 mb-3">
                <h2 className="text-sm font-medium text-[#182B49]">
                  Conceptual finish options
                </h2>
                <span className="text-xs text-[#777777]">{selectedFinish}</span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {product.finishes.map((finish) => (
                  <button
                    key={finish.name}
                    type="button"
                    onClick={() => setSelectedFinish(finish.name)}
                    aria-pressed={selectedFinish === finish.name}
                    className={`h-10 px-3 rounded-lg border text-xs font-medium flex items-center gap-2 transition-all ${
                      selectedFinish === finish.name
                        ? "border-[#182B49] bg-white text-[#182B49] shadow-sm ring-1 ring-[#182B49]"
                        : "border-[#E5E0D7] bg-white/60 text-[#777777] hover:border-[#182B49]/40"
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-black/20"
                      style={{ backgroundColor: finish.hex }}
                    />
                    <span>{finish.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E5E0D7]">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex items-center justify-between border border-[#E5E0D7] rounded-xl bg-white h-12 px-2">
                  <button
                    type="button"
                    onClick={() =>
                      setQuantity((current) => Math.max(1, current - 1))
                    }
                    aria-label="Decrease quantity"
                    className="p-2 text-[#777777] hover:text-[#182B49]"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-3 text-sm font-mono font-medium text-[#182B49]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((current) => current + 1)}
                    aria-label="Increase quantity"
                    className="p-2 text-[#777777] hover:text-[#182B49]"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => addToCart(product, selectedFinish, quantity)}
                  className="flex-1 h-12 rounded-xl bg-[#182B49] hover:bg-[#0f1d33] text-white text-xs font-medium tracking-wider uppercase flex items-center justify-center gap-2 transition-colors"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Bag</span>
                </button>
              </div>
              <p className="text-[11px] text-[#777777] leading-relaxed mt-4">
                Product details and finish options are conceptual and subject
                to confirmation.
              </p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
};
