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
          className="inline-flex items-center gap-2 text-xs font-medium text-nexus-muted hover:text-nexus-navy transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          {collectionLabel}
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          <div className="relative min-h-[360px] sm:min-h-[480px] bg-nexus-soft rounded-nx-lg border border-nexus-border flex items-center justify-center overflow-hidden p-8 sm:p-12">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent pointer-events-none" />
            {product.category === "NFC Technology" ? (
              <NfcTagVisual
                size="lg"
                formFactor={product.nfcFormFactor}
                finish={selectedFinish}
              />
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
            <span className="absolute bottom-5 left-5 px-3 py-1 rounded-full bg-nexus-navy/70 backdrop-blur-md border border-white/15 text-[10px] font-mono text-white/80">
              {selectedFinish}
            </span>
          </div>

          <section className="py-2 lg:py-8">
            <div className="flex items-center gap-2 mb-3">
              <span className="nx-eyebrow text-nexus-navy font-semibold">
                {product.category}
              </span>
              {product.badge && (
                <span className="nx-pill text-nexus-navy">{product.badge}</span>
              )}
            </div>

            <h1 className="nx-display text-3xl sm:text-4xl font-semibold text-nexus-navy">
              {product.name}
            </h1>

            <p className="text-sm text-nexus-muted leading-relaxed mt-4 text-pretty">
              {product.description}
            </p>

            <div className="mt-6 mb-8">
              <p className="text-2xl font-mono font-medium tabular-nums text-nexus-navy">
                ${product.price} {product.currency}
              </p>
              <p className="text-xs text-nexus-muted mt-1">
                {product.material}
              </p>
            </div>

            <div className="border-t border-nexus-border pt-6">
              <div className="flex items-baseline justify-between gap-3 mb-3">
                <h2 className="text-sm font-medium tracking-tight text-nexus-navy">
                  Finish
                </h2>
                <span className="text-xs text-nexus-muted">{selectedFinish}</span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {product.finishes.map((finish) => (
                  <button
                    key={finish.name}
                    type="button"
                    onClick={() => setSelectedFinish(finish.name)}
                    aria-pressed={selectedFinish === finish.name}
                    className={`h-10 px-3 rounded-nx-sm border text-xs font-medium flex items-center gap-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-navy focus-visible:ring-offset-1 ${
                      selectedFinish === finish.name
                        ? "border-nexus-navy bg-white text-nexus-navy shadow-nx-xs ring-1 ring-nexus-navy"
                        : "border-nexus-border bg-white/60 text-nexus-muted hover:border-nexus-navy/40"
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-nexus-navy/20"
                      style={{ backgroundColor: finish.hex }}
                    />
                    <span>{finish.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-nexus-border">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="nx-input flex items-center justify-between h-12 px-2">
                  <button
                    type="button"
                    onClick={() =>
                      setQuantity((current) => Math.max(1, current - 1))
                    }
                    aria-label="Decrease quantity"
                    className="p-2 text-nexus-muted hover:text-nexus-navy"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-3 text-sm font-mono font-medium text-nexus-navy">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((current) => current + 1)}
                    aria-label="Increase quantity"
                    className="p-2 text-nexus-muted hover:text-nexus-navy"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => addToCart(product, selectedFinish, quantity)}
                  className="nx-btn nx-btn-primary flex-1 h-12"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Bag</span>
                </button>
              </div>
              <dl className="mt-6 border-t border-nexus-border pt-5 space-y-2.5">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-baseline justify-between gap-4 text-xs"
                  >
                    <dt className="text-nexus-muted">{spec.label}</dt>
                    <dd className="font-mono font-medium text-nexus-navy text-right">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
};
