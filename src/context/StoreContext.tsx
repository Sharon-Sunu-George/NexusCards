"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Product } from "@/data/products";

export interface CartItem {
  product: Product;
  finish: string;
  quantity: number;
}

interface AddToCartOptions {
  openCart?: boolean;
  replaceQuantity?: boolean;
}

interface StoreContextType {
  cart: CartItem[];
  addToCart: (
    product: Product,
    finish?: string,
    quantity?: number,
    options?: AddToCartOptions
  ) => void;
  removeFromCart: (productId: string, finish: string) => void;
  updateQuantity: (productId: string, finish: string, quantity: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  activeQuickView: Product | null;
  activeQuickViewFinish: string | null;
  setActiveQuickView: (product: Product | null, finish?: string) => void;
  cartCount: number;
  cartSubtotal: number;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeQuickView, setActiveQuickViewState] = useState<Product | null>(
    null
  );
  const [activeQuickViewFinish, setActiveQuickViewFinish] = useState<
    string | null
  >(null);

  const setActiveQuickView = (product: Product | null, finish?: string) => {
    setActiveQuickViewState(product);
    setActiveQuickViewFinish(product ? finish || product.defaultFinish : null);
  };

  // Close with Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsCartOpen(false);
        setIsSearchOpen(false);
        setActiveQuickView(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const addToCart = (
    product: Product,
    finish?: string,
    quantity = 1,
    options: AddToCartOptions = { openCart: true }
  ) => {
    const selectedFinish = finish || product.defaultFinish;
    setCart((prev) => {
      const existing = prev.find(
        (item) =>
          item.product.id === product.id && item.finish === selectedFinish
      );
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id && item.finish === selectedFinish
            ? {
                ...item,
                quantity: options.replaceQuantity
                  ? quantity
                  : item.quantity + quantity,
              }
            : item
        );
      }
      return [...prev, { product, finish: selectedFinish, quantity }];
    });
    if (options.openCart !== false) {
      setIsCartOpen(true);
    }
  };

  const removeFromCart = (productId: string, finish: string) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.product.id === productId && item.finish === finish)
      )
    );
  };

  const updateQuantity = (
    productId: string,
    finish: string,
    quantity: number
  ) => {
    if (quantity <= 0) {
      removeFromCart(productId, finish);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId && item.finish === finish
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartSubtotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <StoreContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        isSearchOpen,
        setIsSearchOpen,
        activeQuickView,
        activeQuickViewFinish,
        setActiveQuickView,
        cartCount,
        cartSubtotal,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return context;
};
