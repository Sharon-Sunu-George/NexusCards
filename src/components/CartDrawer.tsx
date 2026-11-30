"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";
import { X, Trash2, Plus, Minus, ArrowRight, ShoppingBag } from "lucide-react";
import { CardVisual } from "./CardVisual";
import { NfcTagVisual } from "./NfcTagVisual";

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    cartSubtotal,
    cartCount,
  } = useStore();
  const [checkoutNotice, setCheckoutNotice] = useState(false);

  useEffect(() => {
    if (!isCartOpen) {
      setCheckoutNotice(false);
    }
  }, [isCartOpen]);

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-6 sm:pl-10">
        <div className="w-screen max-w-md bg-[#F7F4ED] border-l border-[#E5E0D7] shadow-2xl flex flex-col justify-between">
          {/* Header */}
          <div className="p-6 border-b border-[#E5E0D7] flex items-center justify-between bg-[#F7F4ED]">
            <div className="flex items-center space-x-2">
              <ShoppingBag className="w-5 h-5 text-[#182B49]" />
              <h2 className="text-base font-medium tracking-tight text-[#182B49]">
                Shopping Bag
              </h2>
              <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-white border border-[#E5E0D7] text-[#777777]">
                {cartCount}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIsCartOpen(false)}
              className="p-2 rounded-full hover:bg-black/5 text-[#777777] hover:text-[#182B49] transition-colors"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart items list */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 rounded-full bg-white border border-[#E5E0D7] flex items-center justify-center mb-4">
                  <ShoppingBag className="w-7 h-7 text-[#777777]" />
                </div>
                <h3 className="text-base font-medium text-[#182B49] mb-1">
                  Your bag is empty
                </h3>
                <p className="text-sm text-[#777777] max-w-xs mb-6">
                  Explore our collection of thoughtfully designed cards and NFC concepts.
                </p>
                <Link
                  href="/cards"
                  onClick={() => setIsCartOpen(false)}
                  className="px-5 py-2.5 bg-[#182B49] text-white text-xs font-medium tracking-wider uppercase rounded-full hover:bg-[#0f1d33] transition-colors"
                >
                  Explore Cards
                </Link>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={`${item.product.id}-${item.finish}`}
                  className="bg-white border border-[#E5E0D7] rounded-xl p-4 flex gap-4 transition-all hover:border-[#182B49]/30"
                >
                  {/* Micro Visual representation */}
                  <Link
                    href={`/products/${item.product.id}`}
                    onClick={() => setIsCartOpen(false)}
                    aria-label={`View ${item.product.name}`}
                    className="w-20 h-20 rounded-lg bg-[#182B49] overflow-hidden flex items-center justify-center shrink-0 p-1 border border-black/10"
                  >
                    {item.product.category === "NFC Technology" ? (
                      <NfcTagVisual size="sm" className="scale-[0.55]" />
                    ) : (
                      <CardVisual
                        finish={item.finish}
                        variant={item.product.visualVariant}
                        size="sm"
                        className="scale-[0.38] -my-10 -mx-10"
                      />
                    )}
                  </Link>

                  {/* Details */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <h4 className="text-sm font-medium text-[#182B49]">
                          <Link
                            href={`/products/${item.product.id}`}
                            onClick={() => setIsCartOpen(false)}
                          >
                          {item.product.name}
                          </Link>
                        </h4>
                        <span className="text-sm font-mono font-medium text-[#182B49]">
                          ${item.product.price * item.quantity}
                        </span>
                      </div>
                      <p className="text-xs text-[#777777] mt-0.5">
                        Finish: {item.finish}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div className="flex items-center border border-[#E5E0D7] rounded-md bg-[#F7F4ED] overflow-hidden">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              item.product.id,
                              item.finish,
                              item.quantity - 1
                            )
                          }
                          className="p-1.5 hover:bg-black/5 text-[#777777] transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 text-xs font-mono font-medium text-[#182B49]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              item.product.id,
                              item.finish,
                              item.quantity + 1
                            )
                          }
                          className="p-1.5 hover:bg-black/5 text-[#777777] transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          removeFromCart(item.product.id, item.finish)
                        }
                        className="text-xs text-[#777777] hover:text-[#E53935] flex items-center gap-1 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer summary */}
          {cart.length > 0 && (
            <div className="p-6 border-t border-[#E5E0D7] bg-white space-y-4">
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-sm font-medium text-[#182B49]">
                  <span>Subtotal (Illustrative)</span>
                  <span className="font-mono">${cartSubtotal}</span>
                </div>
                <p className="text-[11px] text-[#777777]">
                  Illustrative prototype pricing only. No taxes, shipping, or payment processing included.
                </p>
              </div>

              {checkoutNotice && (
                <div
                  role="status"
                  className="bg-[#F7F4ED] border border-[#182B49]/30 rounded-lg p-3.5 text-xs text-[#182B49] leading-relaxed"
                >
                  <p className="font-medium mb-1">Checkout not implemented</p>
                  <p className="text-[#777777]">
                    This is a client presentation prototype. No payment or order submission is enabled.
                  </p>
                </div>
              )}

              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => setCheckoutNotice(true)}
                  className="w-full py-3.5 px-4 bg-[#182B49] hover:bg-[#0f1d33] text-white text-xs font-medium tracking-wider uppercase rounded-xl flex items-center justify-center gap-2 transition-all active:scale-[0.99]"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => setIsCartOpen(false)}
                  className="w-full py-2.5 px-4 bg-transparent hover:bg-[#F7F4ED] text-[#182B49] border border-[#E5E0D7] text-xs font-medium tracking-wider uppercase rounded-xl transition-colors"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
