"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { StoreProvider } from "@/context/StoreContext";
import { CartDrawer } from "@/components/CartDrawer";
import { SearchModal } from "@/components/SearchModal";
import { ProductQuickViewModal } from "@/components/ProductQuickViewModal";

export const Providers: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const pathname = usePathname();

  return (
    <StoreProvider>
      <div key={pathname} className="nx-page-enter">
        {children}
      </div>
      <CartDrawer />
      <SearchModal />
      <ProductQuickViewModal />
    </StoreProvider>
  );
};
