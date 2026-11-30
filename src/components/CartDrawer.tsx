"use client";

import React from "react";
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

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#F7F7F5] border-l border-[#DADADA] shadow-2xl flex flex-col justify-between">
          {/* Header */}
          <div className="p-6 border-b border-[#DADADA] flex items-center justify-between bg-[#F7F7F5]">
            <div className="flex items-center space-x-2">
              <ShoppingBag className="w-5 h-5 text-[#171717]" />
              <h2 className="text-base font-medium tracking-tight text-[#171717]">
                Shopping Bag
              </h2>
              <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-white border border-[#DADADA] text-[#777777]">
                {cartCount}
              </span>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 rounded-full hover:bg-black/5 text-[#777777] hover:text-[#171717] transition-colors"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart items list */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 rounded-full bg-white border border-[#DADADA] flex items-center justify-center mb-4">
                  <ShoppingBag className="w-7 h-7 text-[#777777]" />
                </div>
                <h3 className="text-base font-medium text-[#171717] mb-1">
                  Your bag is empty
                </h3>
                <p className="text-sm text-[#777777] max-w-xs mb-6">
                  Explore our collection of precision metal cards and smart NFC technology.
                </p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="px-5 py-2.5 bg-[#171717] text-white text-xs font-medium tracking-wider uppercase rounded-full hover:bg-black transition-colors"
                >
                  Start Exploring
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={`${item.product.id}-${item.finish}`}
                  className="bg-white border border-[#DADADA] rounded-xl p-4 flex gap-4 transition-all hover:border-[#171717]/30"
                >
                  {/* Micro Visual representation */}
                  <div className="w-20 h-20 rounded-lg bg-[#111111] overflow-hidden flex items-center justify-center shrink-0 p-1 border border-black/10">
                    {item.product.category === "NFC Technology" ? (
                      <NfcTagVisual size="sm" className="scale-[0.55]" />
                    ) : (
                      <CardVisual
                        finish={item.finish}
                        size="sm"
                        className="scale-[0.38] -my-10 -mx-10"
                      />
                    )}
                  </div>

                  {/* Details */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h4 className="text-sm font-medium text-[#171717]">
                          {item.product.name}
                        </h4>
                        <span className="text-sm font-mono font-medium text-[#171717]">
                          ${item.product.price * item.quantity}
                        </span>
                      </div>
                      <p className="text-xs text-[#777777] mt-0.5">
                        Finish: {item.finish}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div className="flex items-center border border-[#DADADA] rounded-md bg-[#F7F7F5] overflow-hidden">
                        <button
                          onClick={() =>
                            updateQuantity(
                              item.product.id,
                              item.finish,
                              item.quantity - 1
                            )
                          }
                          className="p-1 hover:bg-black/5 text-[#777777] transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-xs font-mono font-medium text-[#171717]">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(
                              item.product.id,
                              item.finish,
                              item.quantity + 1
                            )
                          }
                          className="p-1 hover:bg-black/5 text-[#777777] transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        onClick={() =>
                          removeFromCart(item.product.id, item.finish)
                        }
                        className="text-xs text-[#777777] hover:text-red-600 flex items-center gap-1 transition-colors"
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
            <div className="p-6 border-t border-[#DADADA] bg-white space-y-4">
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-[#777777]">
                  <span>Subtotal</span>
                  <span className="font-mono text-[#171717] font-medium">
                    ${cartSubtotal}
                  </span>
                </div>
                <div className="flex justify-between text-[#777777]">
                  <span>Shipping</span>
                  <span className="text-[#315EFB] font-medium">
                    {cartSubtotal >= 100 ? "Free (Priority)" : "$12.00"}
                  </span>
                </div>
                <div className="pt-2 border-t border-[#DADADA] flex justify-between text-sm font-medium text-[#171717]">
                  <span>Total</span>
                  <span className="font-mono">
                    ${cartSubtotal + (cartSubtotal >= 100 ? 0 : 12)}
                  </span>
                </div>
              </div>

              <div className="bg-[#F7F7F5] border border-[#DADADA] rounded-lg p-3 text-[11px] text-[#777777] leading-relaxed">
                Prototype Demonstration: Integrated with client showcase mode. No real payment processing enabled.
              </div>

              <button
                onClick={() => alert("Prototype Checkout Demo: This client prototype illustrates cart integration without backend checkout.")}
                className="w-full py-3.5 px-4 bg-[#171717] hover:bg-black text-white text-xs font-medium tracking-wider uppercase rounded-xl flex items-center justify-center gap-2 transition-all shadow-md active:scale-[0.99]"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
