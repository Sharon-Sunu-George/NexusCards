"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  QrCode,
  RotateCw,
  ShoppingBag,
  Star,
  Wifi,
} from "lucide-react";
import { Product } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { CardVisual } from "@/components/CardVisual";
import { NfcTagVisual } from "@/components/NfcTagVisual";
import { Stepper } from "@/components/watermelon/stepper";

interface ProductDetailsProps {
  product: Product;
}

interface ReviewItem {
  id: string;
  name: string;
  role: string;
  finish: string;
  rating: number;
  comment: string;
}

export const ProductDetails: React.FC<ProductDetailsProps> = ({ product }) => {
  const router = useRouter();
  const [selectedFinish, setSelectedFinish] = useState(product.defaultFinish);
  const [quantity, setQuantity] = useState(1);
  const [isFlipped, setIsFlipped] = useState(false);
  const [openSpec, setOpenSpec] = useState<string | null>("Dimensions");
  const { addToCart } = useStore();

  const [reviews, setReviews] = useState<ReviewItem[]>([
    {
      id: "rev-1",
      name: "Rohan Kapoor",
      role: "Product Lead",
      finish: product.defaultFinish,
      rating: 5,
      comment:
        "The matte finish feels substantial in hand and reads reliably on both iPhone and Android without needing any app.",
    },
    {
      id: "rev-2",
      name: "Maya Lin",
      role: "Creative Director",
      finish: product.finishes[1]?.name ?? product.defaultFinish,
      rating: 5,
      comment:
        "Clean typography and zero clutter. Clients immediately ask about it when I tap to share my portfolio.",
    },
    {
      id: "rev-3",
      name: "Daniel Brooks",
      role: "Founder",
      finish: product.defaultFinish,
      rating: 5,
      comment:
        "Instant tap response and crisp edges. Updating links after conferences has been effortless.",
    },
  ]);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [revName, setRevName] = useState("");
  const [revRole, setRevRole] = useState("");
  const [revFinish, setRevFinish] = useState(product.defaultFinish);
  const [revRating, setRevRating] = useState(5);
  const [revComment, setRevComment] = useState("");

  const handleBuyNow = () => {
    addToCart(product, selectedFinish, quantity, {
      openCart: false,
      replaceQuantity: true,
    });
    router.push("/checkout");
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revName.trim() || !revComment.trim()) return;
    setReviews((prev) => [
      {
        id: `rev-${Date.now()}`,
        name: revName.trim(),
        role: revRole.trim() || "Verified Buyer",
        finish: revFinish,
        rating: revRating,
        comment: revComment.trim(),
      },
      ...prev,
    ]);
    setRevName("");
    setRevRole("");
    setRevComment("");
    setRevRating(5);
    setShowReviewForm(false);
  };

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
    <main className="flex-1 pb-20 sm:pb-12">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-5 sm:py-8 md:py-12">
        <Link
          href={collectionHref}
          className="inline-flex items-center gap-2 text-xs font-medium text-nexus-muted hover:text-nexus-navy transition-colors mb-4 sm:mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          {collectionLabel}
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-16 items-start">
          <div className="relative max-h-[220px] sm:max-h-none sm:min-h-[480px] bg-[#EFECE6] rounded-nx-lg border border-[#1E1D1B]/10 flex items-center justify-center overflow-hidden py-4 px-4 sm:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${selectedFinish}-${isFlipped ? "back" : "front"}`}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
                className="flex w-full items-center justify-center"
              >
                {product.category === "NFC Technology" ? (
                  <div className="scale-[0.78] sm:scale-100">
                    <NfcTagVisual
                      size="lg"
                      formFactor={product.nfcFormFactor}
                      finish={selectedFinish}
                    />
                  </div>
                ) : isFlipped ? (
                  <div className="w-full max-w-[270px] sm:max-w-[440px]">
                    <div className="relative mx-auto flex aspect-[1.586/1] w-full flex-col justify-between overflow-hidden rounded-[14px] border border-white/15 bg-[#1E1D1B] p-6 text-[#F9F7F2] shadow-nx-lg">
                      <div className="pointer-events-none absolute inset-[6px] rounded-[9px] border border-white/10" />
                      <div className="relative z-10 flex items-center justify-between">
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F9F7F2]/55">
                          LASER-ETCHED QR FALLBACK
                        </span>
                        <Wifi className="h-4 w-4 rotate-90 text-[#B8502D]" />
                      </div>
                      <div className="relative z-10 flex items-end justify-between">
                        <div>
                          <div className="font-mono text-xs tracking-wide text-[#F9F7F2]/85">
                            nexuscards.co/profile
                          </div>
                          <div className="mt-0.5 font-mono text-[10px] text-[#F9F7F2]/50">
                            {selectedFinish}
                          </div>
                        </div>
                        <div className="rounded-md border border-white/15 bg-white/[0.06] p-2">
                          <QrCode className="h-10 w-10 text-[#F9F7F2]/85" strokeWidth={1.5} />
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="w-full max-w-[270px] sm:max-w-[440px]">
                    <CardVisual
                      finish={selectedFinish}
                      variant={product.visualVariant}
                      size="hero"
                      elevation="high"
                      className="mx-auto"
                    />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            <span className="absolute bottom-3 left-3 sm:bottom-5 sm:left-5 px-3 py-1 rounded-full bg-[#F9F7F2]/90 border border-[#1E1D1B]/10 text-[10px] font-mono text-[#1E1D1B]">
              {selectedFinish}
            </span>

            {product.category !== "NFC Technology" && (
              <button
                type="button"
                onClick={() => setIsFlipped((prev) => !prev)}
                className="absolute bottom-3 right-3 sm:bottom-5 sm:right-5 inline-flex items-center gap-1.5 rounded-full border border-[#1E1D1B]/12 bg-[#F9F7F2]/95 px-3 py-1 font-mono text-[10px] font-medium text-[#1E1D1B] transition-colors hover:border-[#1E1D1B]"
              >
                <RotateCw className="h-3 w-3 text-[#B8502D]" />
                <span>{isFlipped ? "Front" : "Back"}</span>
              </button>
            )}
          </div>

          <section className="space-y-3.5 sm:space-y-6 py-1 lg:py-8">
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
                <p className="text-sm font-medium tracking-tight text-nexus-navy">
                  Finish
                </p>
                <span className="text-xs text-nexus-muted">{selectedFinish}</span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {product.finishes.map((finish) => (
                  <button
                    key={finish.name}
                    type="button"
                    onClick={() => setSelectedFinish(finish.name)}
                    aria-pressed={selectedFinish === finish.name}
                    className={`h-10 px-3 rounded-nx-sm border text-xs font-medium flex items-center gap-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-navy focus-visible:ring-offset-1 ${selectedFinish === finish.name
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

            <div className="pt-4 sm:pt-6 border-t border-nexus-border">
              <div className="flex flex-col gap-3">
                <Stepper
                  value={quantity}
                  min={1}
                  max={99}
                  onChange={setQuantity}
                />

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => addToCart(product, selectedFinish, quantity)}
                    className="nx-btn h-12 border border-[#1E1D1B] bg-transparent text-[#1E1D1B] hover:bg-[#1E1D1B] hover:text-[#F9F7F2]"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Bag</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleBuyNow}
                    className="nx-btn h-12 border border-[#B8502D] bg-[#B8502D] text-[#F9F7F2] hover:border-[#9B4123] hover:bg-[#9B4123]"
                  >
                    <span>Buy Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="mt-6 border-t border-[#1E1D1B]/10 divide-y divide-[#1E1D1B]/10">
                {[
                  {
                    id: "Dimensions",
                    title: "Dimensions",
                    summary:
                      product.specs.find((s) =>
                        s.label.toLowerCase().includes("dimension")
                      )?.value ??
                      (product.category === "NFC Technology"
                        ? "30mm diameter × 0.8mm profile"
                        : "85.6 × 54.0 mm (ISO/IEC 7810 ID-1)"),
                    detail:
                      product.category === "NFC Technology"
                        ? "Compact architectural footprint with 3M™ industrial adhesive or tabletop weighting."
                        : "Standard credit-card pocket dimensions with precision-chamfered edges.",
                  },
                  {
                    id: "NFC Chip",
                    title: "NFC Chip",
                    summary:
                      product.specs.find((s) =>
                        s.label.toLowerCase().includes("chip")
                      )?.value ?? "NTAG216 · 13.56MHz",
                    detail:
                      "888 bytes user memory, anti-metal ferrite shielding, and instant sub-second read range.",
                  },
                  {
                    id: "Compatibility",
                    title: "Compatibility",
                    summary: "iOS & Android · No App Required",
                    detail:
                      "Works natively with iPhone XS+ (background NFC) and Android devices, plus laser-etched QR fallback.",
                  },
                  {
                    id: "Care & Engraving",
                    title: "Care & Engraving",
                    summary: product.material,
                    detail:
                      "Wipe clean with a dry microfiber cloth. Laser-etched marks are permanent and resistant to everyday pocket wear.",
                  },
                ].map((item) => {
                  const isOpen = openSpec === item.id;
                  return (
                    <div key={item.id}>
                      <button
                        type="button"
                        onClick={() => setOpenSpec(isOpen ? null : item.id)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-3 py-3.5 text-left"
                      >
                        <span className="text-xs font-medium text-[#1E1D1B]">
                          {item.title}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[11px] text-[#736E66]">
                            {item.summary}
                          </span>
                          <ChevronDown
                            className={`h-3.5 w-3.5 text-[#736E66] transition-transform duration-200 ${
                              isOpen ? "rotate-180 text-[#B8502D]" : ""
                            }`}
                          />
                        </div>
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
                            className="overflow-hidden"
                          >
                            <p className="pb-3.5 text-xs leading-relaxed text-[#736E66]">
                              {item.detail}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </div>

        {/* Editorial Product Reviews Section */}
        <section className="mt-16 border-t border-[#1E1D1B]/10 pt-14 md:mt-20 md:pt-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Summary Panel */}
            <div className="lg:col-span-4">
              <div className="rounded-nx-lg border border-[#1E1D1B]/10 bg-[#EFECE6] p-6 sm:p-8">
                <h2 className="font-mono text-[10px] uppercase tracking-widest text-[#736E66]">
                  Reviews &amp; Impressions
                </h2>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="nx-display text-4xl font-medium text-[#1E1D1B]">
                    4.9
                  </span>
                  <span className="font-mono text-sm text-[#736E66]">/ 5</span>
                </div>

                <div className="mt-2 flex items-center gap-1 text-[#B8502D]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>

                <p className="mt-3 text-xs text-[#736E66]">
                  Based on {reviews.length} verified prototype impressions
                </p>

                <button
                  type="button"
                  onClick={() => setShowReviewForm((prev) => !prev)}
                  className="nx-btn nx-btn-primary mt-6 w-full py-3 text-xs hover:border-[#B8502D] hover:bg-[#B8502D]"
                >
                  {showReviewForm ? "Close Review Form" : "Write a Review"}
                </button>
              </div>
            </div>

            {/* Right Review List & Inline Form */}
            <div className="lg:col-span-8 space-y-6">
              {showReviewForm && (
                <form
                  onSubmit={handleReviewSubmit}
                  className="rounded-nx-lg border border-[#1E1D1B]/12 bg-white p-6 space-y-4"
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-medium text-[#1E1D1B]">
                        Name
                      </label>
                      <input
                        type="text"
                        required
                        value={revName}
                        onChange={(e) => setRevName(e.target.value)}
                        placeholder="Alex Mercer"
                        className="nx-input w-full px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-[#1E1D1B]">
                        Role / Title
                      </label>
                      <input
                        type="text"
                        value={revRole}
                        onChange={(e) => setRevRole(e.target.value)}
                        placeholder="Design Director"
                        className="nx-input w-full px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-[#1E1D1B]">
                        Finish Purchased
                      </label>
                      <select
                        value={revFinish}
                        onChange={(e) => setRevFinish(e.target.value)}
                        className="nx-input w-full px-3 py-2 text-sm"
                      >
                        {product.finishes.map((f) => (
                          <option key={f.name} value={f.name}>
                            {f.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-[#1E1D1B]">
                        Rating
                      </label>
                      <div className="flex items-center gap-1.5 pt-1.5">
                        {[1, 2, 3, 4, 5].map((num) => (
                          <button
                            key={num}
                            type="button"
                            onClick={() => setRevRating(num)}
                            aria-label={`Rate ${num} stars`}
                            className="p-0.5 text-[#B8502D]"
                          >
                            <Star
                              className={`h-5 w-5 ${num <= revRating ? "fill-current" : "opacity-30"
                                }`}
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-medium text-[#1E1D1B]">
                      Your Impression
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={revComment}
                      onChange={(e) => setRevComment(e.target.value)}
                      placeholder="Share your thoughts on finish quality and tap experience..."
                      className="nx-input w-full px-3 py-2 text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    className="nx-btn nx-btn-accent px-6 py-2.5 text-xs"
                  >
                    Submit Review
                  </button>
                </form>
              )}

              <div className="divide-y divide-[#1E1D1B]/10">
                {reviews.map((rev) => (
                  <article key={rev.id} className="py-6 first:pt-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="text-sm font-medium text-[#1E1D1B]">
                          {rev.name}
                        </span>
                        <span className="mx-2 text-[#736E66]">·</span>
                        <span className="text-xs text-[#736E66]">{rev.role}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="rounded-full border border-[#1E1D1B]/10 bg-[#EFECE6] px-2.5 py-0.5 font-mono text-[10px] text-[#1E1D1B]">
                          {rev.finish}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#B8502D]">
                          <Check className="h-3 w-3" />
                          Verified
                        </span>
                      </div>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#3B3834]">
                      {rev.comment}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Minimal Sticky Mobile Bottom Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#1E1D1B]/10 bg-[#F9F7F2]/95 px-4 py-3 backdrop-blur-md sm:hidden">
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => addToCart(product, selectedFinish, quantity)}
            className="nx-btn h-11 border border-[#1E1D1B] bg-transparent text-[#1E1D1B]"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Add to Bag</span>
          </button>
          <button
            type="button"
            onClick={handleBuyNow}
            className="nx-btn h-11 border border-[#B8502D] bg-[#B8502D] text-[#F9F7F2]"
          >
            <span>Buy Now · ${product.price * quantity}</span>
          </button>
        </div>
      </div>
    </main>
  );
};
