"use client";

import React, { useState, useEffect } from "react";
import { useStore } from "@/context/StoreContext";
import { X, Check, ShoppingBag, ShieldCheck, Zap } from "lucide-react";
import { CardVisual } from "./CardVisual";
import { NfcTagVisual } from "./NfcTagVisual";

export const ProductQuickViewModal: React.FC = () => {
  const { activeQuickView, setActiveQuickView, addToCart } = useStore();
  const [selectedFinish, setSelectedFinish] = useState<string>("");
  const [quantity, setQuantity] = useState(1);
  const [addedNotice, setAddedNotice] = useState(false);

  useEffect(() => {
    if (activeQuickView) {
      setSelectedFinish(activeQuickView.defaultFinish);
      setQuantity(1);
      setAddedNotice(false);
    }
  }, [activeQuickView]);

  if (!activeQuickView) return null;

  const handleAddToCart = () => {
    addToCart(activeQuickView, selectedFinish, quantity);
    setAddedNotice(true);
    setTimeout(() => {
      setAddedNotice(false);
      setActiveQuickView(null);
    }, 700);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto p-4 sm:p-6 md:p-12 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={() => setActiveQuickView(null)}
      />

      <div className="relative w-full max-w-4xl bg-[#F7F7F5] border border-[#DADADA] rounded-3xl shadow-2xl overflow-hidden z-10 grid grid-cols-1 md:grid-cols-2">
        {/* Close Button */}
        <button
          onClick={() => setActiveQuickView(null)}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/80 border border-[#DADADA] hover:bg-white text-[#171717] transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Product Visual Stage (Left) */}
        <div className="bg-[#111111] p-8 md:p-12 flex flex-col items-center justify-center relative overflow-hidden min-h-[340px]">
          {/* Ambient lighting effect */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent pointer-events-none" />

          {activeQuickView.category === "NFC Technology" ? (
            <div className="scale-110 sm:scale-125 transition-transform">
              <NfcTagVisual size="lg" />
            </div>
          ) : (
            <div className="w-full max-w-[320px] sm:max-w-[360px] transition-transform duration-500">
              <CardVisual
                finish={selectedFinish || activeQuickView.defaultFinish}
                size="md"
                elevation="high"
                className="mx-auto"
              />
            </div>
          )}

          {/* Finish badge indicator */}
          <div className="mt-8 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-mono text-zinc-300">
            Concept Preview: {selectedFinish || activeQuickView.defaultFinish}
          </div>
        </div>

        {/* Product Details & Selection (Right) */}
        <div className="p-6 md:p-10 flex flex-col justify-between bg-[#F7F7F5]">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[11px] font-mono tracking-widest uppercase text-[#315EFB] font-semibold">
                {activeQuickView.category}
              </span>
              {activeQuickView.badge && (
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white border border-[#DADADA] text-[#171717]">
                  {activeQuickView.badge}
                </span>
              )}
            </div>

            <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#171717]">
              {activeQuickView.name}
            </h3>

            <div className="text-xl font-mono font-medium text-[#171717] mt-1 mb-4">
              ${activeQuickView.price}{" "}
              <span className="text-xs font-normal text-[#777777]">
                USD (Illustrative prototype pricing)
              </span>
            </div>

            <p className="text-sm text-[#777777] leading-relaxed mb-6">
              {activeQuickView.description}
            </p>

            {/* Finishes selection */}
            {activeQuickView.finishes.length > 1 && (
              <div className="mb-6">
                <div className="text-xs font-medium text-[#171717] mb-2 flex justify-between">
                  <span>Conceptual Finish Options</span>
                  <span className="text-[#777777] font-normal">
                    {selectedFinish}
                  </span>
                </div>
                <div className="flex gap-2.5">
                  {activeQuickView.finishes.map((f) => {
                    const isSelected = selectedFinish === f.name;
                    return (
                      <button
                        key={f.name}
                        onClick={() => setSelectedFinish(f.name)}
                        className={`h-9 px-3 rounded-lg border text-xs font-medium flex items-center gap-2 transition-all ${
                          isSelected
                            ? "border-[#171717] bg-white text-[#171717] shadow-sm ring-1 ring-[#171717]"
                            : "border-[#DADADA] bg-white/60 text-[#777777] hover:border-[#171717]/40"
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-black/20"
                          style={{ backgroundColor: f.hex }}
                        />
                        <span>{f.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Specifications snapshot */}
            <div className="border-t border-[#DADADA] pt-4 mb-6 space-y-1.5">
              <h5 className="text-[11px] font-mono uppercase tracking-wider text-[#777777] mb-2">
                Design &amp; Intended Use
              </h5>
              {activeQuickView.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex justify-between text-xs py-0.5"
                >
                  <span className="text-[#777777]">{spec.label}</span>
                  <span className="font-medium text-[#171717] font-mono">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Action Row */}
          <div className="pt-4 border-t border-[#DADADA]">
            <div className="flex items-center gap-3">
              {/* Quantity */}
              <div className="flex items-center border border-[#DADADA] rounded-xl bg-white overflow-hidden h-12 px-2">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-2 py-1 text-sm font-medium text-[#777777] hover:text-[#171717]"
                >
                  -
                </button>
                <span className="px-3 text-sm font-mono font-medium text-[#171717]">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-2 py-1 text-sm font-medium text-[#777777] hover:text-[#171717]"
                >
                  +
                </button>
              </div>

              {/* Add to Bag CTA */}
              <button
                onClick={handleAddToCart}
                disabled={addedNotice}
                className={`flex-1 h-12 rounded-xl text-xs font-medium tracking-wider uppercase flex items-center justify-center gap-2 transition-all ${
                  addedNotice
                    ? "bg-[#315EFB] text-white"
                    : "bg-[#171717] hover:bg-black text-white"
                }`}
              >
                {addedNotice ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added to Bag</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Bag &bull; ${activeQuickView.price * quantity}</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center justify-center gap-4 mt-4 text-[11px] text-[#777777]">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#315EFB]" />
                Minimalist Form
              </span>
              <span>&bull;</span>
              <span className="flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 text-[#315EFB]" />
                Contactless Sharing
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
