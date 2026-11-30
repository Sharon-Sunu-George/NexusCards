"use client";

import React from "react";
import { StoreProvider } from "@/context/StoreContext";
import { CartDrawer } from "@/components/CartDrawer";
import { SearchModal } from "@/components/SearchModal";
import { ProductQuickViewModal } from "@/components/ProductQuickViewModal";

export const Providers: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <StoreProvider>
      {children}
      <CartDrawer />
      <SearchModal />
      <ProductQuickViewModal />
    </StoreProvider>
  );
};
