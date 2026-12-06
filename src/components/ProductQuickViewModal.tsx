"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useStore } from "@/context/StoreContext";
import { ArrowRight, X, Check, ShoppingBag, ShieldCheck, Zap } from "lucide-react";
import { CardVisual } from "./CardVisual";
import { NfcTagVisual } from "./NfcTagVisual";
import { Stepper } from "@/components/watermelon/stepper";

export const ProductQuickViewModal: React.FC = () => {
  const router = useRouter();
  const {
    activeQuickView,
    activeQuickViewFinish,
    setActiveQuickView,
    addToCart,
    setIsCartOpen,
  } = useStore();
  const [selectedFinish, setSelectedFinish] = useState<string>("");
  const [quantity, setQuantity] = useState(1);
  const [addedNotice, setAddedNotice] = useState(false);

  // Reset the local selection whenever a different product/finish is opened.
  // Adjusting state during render avoids the cascading render an effect causes.
  const syncKey = activeQuickView
    ? `${activeQuickView.id}::${activeQuickViewFinish ?? activeQuickView.defaultFinish}`
    : null;
  const [lastSyncKey, setLastSyncKey] = useState<string | null>(syncKey);
  if (syncKey !== lastSyncKey) {
    setLastSyncKey(syncKey);
    if (activeQuickView) {
      setSelectedFinish(activeQuickViewFinish || activeQuickView.defaultFinish);
      setQuantity(1);
      setAddedNotice(false);
    }
  }

  const handleBuyNow = () => {
    if (!activeQuickView) return;
    addToCart(activeQuickView, selectedFinish, quantity, {
      openCart: false,
      replaceQuantity: true,
    });
    setActiveQuickView(null);
    router.push("/checkout");
  };

  const handleAddToCart = () => {
    if (!activeQuickView) return;
    addToCart(activeQuickView, selectedFinish, quantity, { openCart: false });
    setAddedNotice(true);
    setTimeout(() => {
      setAddedNotice(false);
      setActiveQuickView(null);
      setIsCartOpen(true);
    }, 450);
  };

  return (
    <AnimatePresence>
      {activeQuickView && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeQuickView.name}
          className="fixed inset-0 z-50 overflow-y-auto p-4 sm:p-6 md:p-12 flex items-center justify-center"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 bg-nexus-navy/50 backdrop-blur-sm"
            onClick={() => setActiveQuickView(null)}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            className="relative w-full max-w-4xl bg-nexus-bg border border-nexus-border rounded-3xl shadow-nx-lg overflow-hidden z-10 grid grid-cols-1 md:grid-cols-2"
          >
        {/* Close Button */}
        <button
          onClick={() => setActiveQuickView(null)}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/80 border border-nexus-border shadow-nx-xs hover:bg-nexus-bg text-nexus-navy transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Product Visual Stage (Left) */}
        <div className="bg-[#EFECE6] p-8 md:p-12 flex flex-col items-center justify-center relative overflow-hidden min-h-[340px] border-b md:border-b-0 md:border-r border-[#1E1D1B]/8">

          {activeQuickView.category === "NFC Technology" ? (
            <div className="scale-110 sm:scale-125 transition-transform">
              <NfcTagVisual
                size="lg"
                formFactor={activeQuickView.nfcFormFactor}
                finish={selectedFinish || activeQuickView.defaultFinish}
              />
            </div>
          ) : (
            <div className="w-full max-w-[320px] sm:max-w-[360px] transition-transform duration-500">
              <CardVisual
                finish={selectedFinish || activeQuickView.defaultFinish}
                variant={activeQuickView.visualVariant}
                size="md"
                elevation="high"
                className="mx-auto"
              />
            </div>
          )}

          {/* Finish badge indicator */}
          <div className="mt-8 px-3 py-1 rounded-full bg-[#F9F7F2] border border-[#1E1D1B]/10 text-[11px] font-mono text-[#1E1D1B]">
            {selectedFinish || activeQuickView.defaultFinish}
          </div>
        </div>

        {/* Product Details & Selection (Right) */}
        <div className="p-6 md:p-10 flex flex-col justify-between bg-nexus-bg">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="nx-eyebrow text-nexus-navy font-semibold">
                {activeQuickView.category}
              </span>
              {activeQuickView.badge && (
                <span className="nx-pill text-nexus-navy">
                  {activeQuickView.badge}
                </span>
              )}
            </div>

            <h2 className="nx-display text-2xl sm:text-3xl font-semibold text-nexus-navy">
              {activeQuickView.name}
            </h2>

            <div className="text-xl font-mono font-medium tabular-nums text-nexus-navy mt-1 mb-4">
              ₹{activeQuickView.price}{" "}
              <span className="text-xs font-normal text-nexus-muted">
                INR (Illustrative prototype pricing)
              </span>
            </div>

            <p className="text-sm text-nexus-muted leading-relaxed mb-6 text-pretty">
              {activeQuickView.description}
            </p>

            <Link
              href={`/products/${activeQuickView.id}`}
              onClick={() => setActiveQuickView(null)}
              className="inline-flex items-center text-xs font-medium text-nexus-navy hover:text-nexus-red underline underline-offset-4 mb-6 transition-colors"
            >
              View full product details
            </Link>

            {/* Finishes selection */}
            {activeQuickView.finishes.length > 1 && (
              <div className="mb-6">
                <div className="text-xs font-medium text-nexus-navy mb-2 flex justify-between">
                  <span>Conceptual Finish Options</span>
                  <span className="text-nexus-muted font-normal">
                    {selectedFinish}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {activeQuickView.finishes.map((f) => {
                    const isSelected = selectedFinish === f.name;
                    return (
                      <button
                        key={f.name}
                        onClick={() => setSelectedFinish(f.name)}
                        className={`h-9 px-3 rounded-nx-sm border text-xs font-medium flex items-center gap-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-navy focus-visible:ring-offset-1 ${isSelected
                            ? "border-nexus-navy bg-white text-nexus-navy shadow-nx-xs ring-1 ring-nexus-navy"
                            : "border-nexus-border bg-white/60 text-nexus-muted hover:border-nexus-navy/40"
                          }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-nexus-navy/20"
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
            <div className="border-t border-nexus-border pt-4 mb-6 space-y-1.5">
              <p className="nx-eyebrow mb-2">Design &amp; Intended Use</p>
              {activeQuickView.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex justify-between text-xs py-0.5"
                >
                  <span className="text-nexus-muted">{spec.label}</span>
                  <span className="font-medium text-nexus-navy font-mono">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Action Row */}
          <div className="pt-4 border-t border-nexus-border">
            <div className="flex items-center gap-3">
              {/* Quantity */}
              <Stepper
                value={quantity}
                min={1}
                max={99}
                onChange={setQuantity}
              />

              {/* Add to Bag CTA */}
              <button
                onClick={handleAddToCart}
                disabled={addedNotice}
                className="nx-btn h-12 px-4 border border-[#1E1D1B] bg-transparent text-[#1E1D1B] hover:bg-[#1E1D1B] hover:text-[#F9F7F2]"
              >
                {addedNotice ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add</span>
                  </>
                )}
              </button>

              <button
                onClick={handleBuyNow}
                className="nx-btn flex-1 h-12 border border-[#B8502D] bg-[#B8502D] text-[#F9F7F2] hover:border-[#9B4123] hover:bg-[#9B4123]"
              >
                <span>Buy Now · ₹{activeQuickView.price * quantity}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center justify-center gap-4 mt-4 text-[11px] text-nexus-muted">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-nexus-navy" />
                Minimalist Form
              </span>
              <span>&bull;</span>
              <span className="flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 text-nexus-navy" />
                Contactless Sharing
              </span>
            </div>
          </div>
        </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
