"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { ALL_CATALOG_PRODUCTS, Product } from "@/data/products";
import { useStore } from "@/context/StoreContext";

const STUDIO_EDITIONS = [
  { id: "signature-card", label: "Signature" },
  { id: "metal-edition", label: "Brushed Steel" },
  { id: "monolith-card", label: "Monolith" },
] as const;

const STUDIO_FINISHES = [
  { name: "Space Black", hex: "#19191B" },
  { name: "Brushed Silver", hex: "#9BA1A6" },
  { name: "Midnight Navy", hex: "#182B49" },
  { name: "Matte Gold", hex: "#B89B6A" },
] as const;

const PROOF_PILLS = ["Custom Print", "Laser Engraved", "Matte & Metal"];

export const StudioPreviewSection: React.FC = () => {
  const { addToCart } = useStore();
  const [editionId, setEditionId] = useState<string>("signature-card");
  const [selectedFinish, setSelectedFinish] = useState<string>("Space Black");
  const [customName, setCustomName] = useState("Elena Vance");
  const [customTitle, setCustomTitle] = useState("Managing Partner");

  const selectedProduct: Product =
    ALL_CATALOG_PRODUCTS.find((p) => p.id === editionId) ??
    ALL_CATALOG_PRODUCTS[0];

  const displayName = customName.trim() || "Elena Vance";
  const displayTitle = customTitle.trim() || "Managing Partner";

  return (
    <section
      id="story"
      className="border-b border-nexus-border bg-nexus-bg py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mb-10 max-w-2xl md:mb-14">
          <p className="mb-2 font-mono text-xs uppercase tracking-widest text-nexus-red">
            02 — Studio Preview
          </p>
          <h2 className="nx-display text-3xl font-medium tracking-tight text-nexus-navy sm:text-4xl">
            Preview your finish before you order.
          </h2>
        </div>

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left 7 cols: Real Studio Product Photography Stage */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl border border-[#1E1D1B]/10 bg-[#EFECE6] p-6 sm:p-10">
              <div className="relative mx-auto aspect-[4/3] w-full max-w-[520px] overflow-hidden rounded-xl bg-[#E8E4DC]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={`${selectedProduct.id}-${selectedFinish}`}
                    src={selectedProduct.image}
                    alt={`${selectedProduct.name} in ${selectedFinish}`}
                    initial={{ opacity: 0, scale: 0.985 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.985 }}
                    transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>
              </div>

              {/* Stage Footer: Selected Product + Live Engraving Preview */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <span className="rounded-full border border-[#1E1D1B]/10 bg-[#F9F7F2] px-3 py-1 font-mono text-xs text-[#1E1D1B]">
                  {selectedProduct.name} · {selectedFinish}
                </span>
                <span className="font-mono text-xs text-[#736E66]">
                  Engraving: {displayName} · {displayTitle}
                </span>
              </div>
            </div>
          </div>

          {/* Right 5 cols: Edition, Finish, Engraving & Direct Add */}
          <div className="space-y-5 lg:col-span-5">
            {/* Edition Selector */}
            <div>
              <p className="mb-2 font-mono text-xs uppercase tracking-widest text-nexus-muted">
                Edition
              </p>
              <div className="grid grid-cols-3 gap-2">
                {STUDIO_EDITIONS.map((ed) => {
                  const prod = ALL_CATALOG_PRODUCTS.find((p) => p.id === ed.id);
                  const isSelected = editionId === ed.id;
                  return (
                    <button
                      key={ed.id}
                      type="button"
                      onClick={() => setEditionId(ed.id)}
                      className={`rounded-nx-sm border px-3 py-2.5 text-left transition-all ${
                        isSelected
                          ? "border-[#1E1D1B] bg-white text-[#1E1D1B] ring-1 ring-[#1E1D1B]"
                          : "border-[#E2DDD5] bg-white/60 text-[#736E66] hover:border-[#1E1D1B]/40"
                      }`}
                    >
                      <div className="text-xs font-medium text-[#1E1D1B]">
                        {ed.label}
                      </div>
                      <div className="mt-0.5 font-mono text-[11px] text-[#736E66]">
                        ₹{prod?.price ?? 39}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Finish Swatches */}
            <div>
              <div className="mb-2 flex items-baseline justify-between">
                <p className="font-mono text-xs uppercase tracking-widest text-nexus-muted">
                  Finish
                </p>
                <span className="text-xs text-nexus-muted">{selectedFinish}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {STUDIO_FINISHES.map((finish) => {
                  const isSelected = selectedFinish === finish.name;
                  return (
                    <button
                      key={finish.name}
                      type="button"
                      onClick={() => setSelectedFinish(finish.name)}
                      className={`flex h-9 items-center gap-2 rounded-nx-sm border px-3 text-xs font-medium transition-all ${
                        isSelected
                          ? "border-[#1E1D1B] bg-white text-[#1E1D1B] ring-1 ring-[#1E1D1B]"
                          : "border-[#E2DDD5] bg-white/60 text-[#736E66] hover:border-[#1E1D1B]/40"
                      }`}
                    >
                      <span
                        className="h-3 w-3 rounded-full border border-black/15"
                        style={{ backgroundColor: finish.hex }}
                      />
                      <span>{finish.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Engraving Inputs */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="studio-name"
                  className="mb-1 block font-mono text-xs uppercase tracking-widest text-nexus-muted"
                >
                  Your Name
                </label>
                <input
                  id="studio-name"
                  type="text"
                  maxLength={28}
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  placeholder="Elena Vance"
                  className="nx-input w-full px-3 py-2 text-[15px] text-[#1E1D1B]"
                />
              </div>
              <div>
                <label
                  htmlFor="studio-title"
                  className="mb-1 block font-mono text-xs uppercase tracking-widest text-nexus-muted"
                >
                  Title / Studio
                </label>
                <input
                  id="studio-title"
                  type="text"
                  maxLength={32}
                  value={customTitle}
                  onChange={(e) => setCustomTitle(e.target.value)}
                  placeholder="Managing Partner"
                  className="nx-input w-full px-3 py-2 text-[15px] text-[#1E1D1B]"
                />
              </div>
            </div>

            {/* 3 Compact Hardware Proof Pills */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {PROOF_PILLS.map((pill) => (
                <span
                  key={pill}
                  className="rounded-full border border-[#E2DDD5] bg-[#EFECE6]/70 px-2.5 py-1 font-mono text-xs text-[#3B3834]"
                >
                  {pill}
                </span>
              ))}
            </div>

            {/* Direct Add to Bag + View Specs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => addToCart(selectedProduct, selectedFinish, 1)}
                className="nx-btn nx-btn-accent flex-1 py-3.5 text-xs"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                <span>Add to Bag — ₹{selectedProduct.price}</span>
              </button>
              <Link
                href={`/products/${selectedProduct.id}`}
                className="nx-btn nx-btn-secondary py-3.5 text-xs"
              >
                <span>View Specs</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
