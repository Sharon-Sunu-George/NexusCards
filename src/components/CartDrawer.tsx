"use client";

import React, { useState } from "react";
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

  const handleClose = () => {
    setCheckoutNotice(false);
    setIsCartOpen(false);
  };

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-nexus-navy/40 backdrop-blur-sm transition-opacity duration-300"
        onClick={handleClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-6 sm:pl-10">
        <div className="w-screen max-w-md bg-nexus-bg border-l border-nexus-border shadow-nx-lg flex flex-col justify-between">
          {/* Header */}
          <div className="p-6 border-b border-nexus-border flex items-center justify-between bg-nexus-bg">
            <div className="flex items-center space-x-2">
              <ShoppingBag className="w-5 h-5 text-nexus-navy" />
              <h2 className="text-base font-medium tracking-tight text-nexus-navy">
                Shopping Bag
              </h2>
              <span className="nx-pill tabular-nums">{cartCount}</span>
            </div>
            <button
              type="button"
              onClick={handleClose}
              className="p-2 rounded-full hover:bg-nexus-navy/5 text-nexus-muted hover:text-nexus-navy transition-colors"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart items list */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 rounded-full bg-white border border-nexus-border shadow-nx-xs flex items-center justify-center mb-4">
                  <ShoppingBag className="w-7 h-7 text-nexus-muted" />
                </div>
                <h3 className="text-base font-medium text-nexus-navy mb-1">
                  Your bag is empty
                </h3>
                <p className="text-sm text-nexus-muted max-w-xs mb-6">
                  Explore our collection of thoughtfully designed cards and NFC concepts.
                </p>
                <Link
                  href="/cards"
                  onClick={handleClose}
                  className="nx-btn nx-btn-primary rounded-full px-5 py-2.5"
                >
                  Explore Cards
                </Link>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={`${item.product.id}-${item.finish}`}
                  className="nx-card p-4 flex gap-4 hover:border-nexus-navy/30"
                >
                  {/* Micro Visual representation */}
                  <Link
                    href={`/products/${item.product.id}`}
                    onClick={handleClose}
                    aria-label={`View ${item.product.name}`}
                    className="w-20 h-20 rounded-lg bg-nexus-navy overflow-hidden flex items-center justify-center shrink-0 p-1 border border-nexus-navy/10"
                  >
                    {item.product.category === "NFC Technology" ? (
                      <NfcTagVisual
                        size="sm"
                        formFactor={item.product.nfcFormFactor}
                        finish={item.finish}
                        className="scale-[0.55]"
                      />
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
                        <h4 className="text-sm font-medium text-nexus-navy">
                          <Link
                            href={`/products/${item.product.id}`}
                            onClick={handleClose}
                          >
                            {item.product.name}
                          </Link>
                        </h4>
                        <span className="text-sm font-mono font-medium tabular-nums text-nexus-navy">
                          ${item.product.price * item.quantity}
                        </span>
                      </div>
                      <p className="text-xs text-nexus-muted mt-0.5">
                        Finish: {item.finish}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div className="flex items-center border border-nexus-border rounded-md bg-nexus-bg overflow-hidden">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              item.product.id,
                              item.finish,
                              item.quantity - 1
                            )
                          }
                          className="p-1.5 hover:bg-nexus-navy/5 text-nexus-muted transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 text-xs font-mono font-medium text-nexus-navy">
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
                          className="p-1.5 hover:bg-nexus-navy/5 text-nexus-muted transition-colors"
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
                        className="text-xs text-nexus-muted hover:text-nexus-red flex items-center gap-1 transition-colors"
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
            <div className="p-6 border-t border-[#1E1D1B]/10 bg-[#EFECE6] space-y-4">
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-sm font-medium text-[#1E1D1B]">
                  <span>Subtotal</span>
                  <span className="font-mono tabular-nums">${cartSubtotal}</span>
                </div>
                <p className="text-[11px] text-[#736E66]">
                  Prototype bag summary. No payment or order submission is enabled.
                </p>
              </div>

              {checkoutNotice && (
                <div
                  role="status"
                  className="bg-nexus-bg border border-nexus-navy/30 rounded-lg p-3.5 text-xs text-nexus-navy leading-relaxed"
                >
                  <p className="font-medium mb-1">Checkout not implemented</p>
                  <p className="text-nexus-muted">
                    This is a client presentation prototype. No payment or order submission is enabled.
                  </p>
                </div>
              )}

              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => setCheckoutNotice(true)}
                  className="nx-btn nx-btn-primary w-full py-3.5 px-4"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={handleClose}
                  className="nx-btn nx-btn-secondary bg-transparent w-full py-2.5 px-4"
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
