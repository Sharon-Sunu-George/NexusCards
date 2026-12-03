"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Cpu, CreditCard, Search, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { ALL_CATALOG_PRODUCTS } from "@/data/products";

type SearchSection = "Collections" | "Cards" | "NFC";

interface SearchCommandItem {
  id: string;
  title: string;
  subtitle: string;
  section: SearchSection;
  href: string;
  price?: number;
  icon: React.ReactNode;
}

const SECTIONS: SearchSection[] = ["Collections", "Cards", "NFC"];

export const SearchModal: React.FC = () => {
  const router = useRouter();
  const { isSearchOpen, setIsSearchOpen } = useStore();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 60);
      return () => clearTimeout(timer);
    }
  }, [isSearchOpen]);

  const handleClose = () => {
    setQuery("");
    setActiveIndex(0);
    setIsSearchOpen(false);
  };

  useEffect(() => {
    if (!isSearchOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        handleClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isSearchOpen]);

  const allItems: SearchCommandItem[] = useMemo(() => {
    const collections: SearchCommandItem[] = [
      {
        id: "col-cards",
        title: "Cards Collection",
        subtitle: "Brushed metal & matte polymer business cards",
        section: "Collections",
        href: "/cards",
        icon: <CreditCard className="h-4 w-4 text-nexus-red" />,
      },
      {
        id: "col-nfc",
        title: "NFC Technology",
        subtitle: "Smart discs, tabletop pucks & studio kits",
        section: "Collections",
        href: "/nfc",
        icon: <Cpu className="h-4 w-4 text-nexus-red" />,
      },
    ];

    const activeProducts = ALL_CATALOG_PRODUCTS.filter(
      (p) =>
        p.nfcFormFactor !== "stand" &&
        p.nfcFormFactor !== "band" &&
        (p.nfcFormFactor as string) !== "fob"
    );

    const productItems: SearchCommandItem[] = activeProducts.map((p) => {
      const isNfc = p.category === "NFC Technology";
      return {
        id: p.id,
        title: p.name,
        subtitle: `${p.material} · ${p.defaultFinish}`,
        section: isNfc ? "NFC" : "Cards",
        href: `/products/${p.id}`,
        price: p.price,
        icon: isNfc ? (
          <Cpu className="h-4 w-4 text-nexus-muted" />
        ) : (
          <CreditCard className="h-4 w-4 text-nexus-muted" />
        ),
      };
    });

    return [...collections, ...productItems];
  }, []);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems;
    return allItems.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.section.toLowerCase().includes(q)
    );
  }, [allItems, query]);

  const groupedItems = useMemo(() => {
    return SECTIONS.map((section) => ({
      section,
      items: filteredItems.filter((item) => item.section === section),
    })).filter((group) => group.items.length > 0);
  }, [filteredItems]);

  const flatItems = useMemo(
    () => groupedItems.flatMap((group) => group.items),
    [groupedItems]
  );

  const safeActiveIndex =
    flatItems.length === 0 ? 0 : Math.min(activeIndex, flatItems.length - 1);

  const handleSelect = (item: SearchCommandItem) => {
    setIsSearchOpen(false);
    router.push(item.href);
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (flatItems.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % flatItems.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + flatItems.length) % flatItems.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const selected = flatItems[safeActiveIndex];
      if (selected) handleSelect(selected);
    }
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto p-4 sm:p-6 md:p-20"
          role="dialog"
          aria-modal="true"
          aria-label="Search NexusCards catalog"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 bg-[#1E1D1B]/50 backdrop-blur-sm"
            onClick={() => setIsSearchOpen(false)}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl border border-[#E2DDD5] bg-[#F9F7F2] shadow-nx-lg"
          >
            {/* Search Input Bar */}
            <div className="flex items-center gap-3 border-b border-[#E2DDD5] bg-white px-4 py-3.5 sm:px-5 sm:py-4">
              <Search className="h-4 w-4 shrink-0 text-[#736E66]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={handleInputKeyDown}
                placeholder="Search cards, finishes, NFC tags, collections..."
                className="w-full bg-transparent text-sm text-[#1E1D1B] placeholder:text-[#736E66] focus:outline-none sm:text-base"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setActiveIndex(0);
                    inputRef.current?.focus();
                  }}
                  aria-label="Clear search"
                  className="rounded-full p-1 text-[#736E66] hover:bg-[#EFECE6] hover:text-[#1E1D1B]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsSearchOpen(false)}
                className="hidden rounded-md border border-[#E2DDD5] bg-[#F9F7F2] px-2 py-0.5 font-mono text-[10px] text-[#736E66] hover:text-[#1E1D1B] sm:inline-block"
              >
                ESC
              </button>
            </div>

            {/* Grouped Results */}
            <div className="max-h-[60vh] space-y-5 overflow-y-auto p-4 sm:p-5">
              {groupedItems.length === 0 ? (
                <p className="py-8 text-center text-sm text-[#736E66]">
                  No products found matching &ldquo;{query}&rdquo;.
                </p>
              ) : (
                groupedItems.map((group) => (
                  <div key={group.section}>
                    <h4 className="mb-2 px-2 font-mono text-[10px] uppercase tracking-widest text-[#736E66]">
                      {group.section}
                    </h4>
                    <div className="space-y-1">
                      {group.items.map((item) => {
                        const itemIndex = flatItems.findIndex(
                          (f) => f.id === item.id
                        );
                        const isActive = itemIndex === safeActiveIndex;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onMouseEnter={() => setActiveIndex(itemIndex)}
                            onClick={() => handleSelect(item)}
                            className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${isActive
                              ? "bg-[#EFECE6] text-[#1E1D1B]"
                              : "text-[#3B3834] hover:bg-[#EFECE6]/60"
                              }`}
                          >
                            <div className="flex min-w-0 items-center gap-3">
                              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E2DDD5] bg-white">
                                {item.icon}
                              </div>
                              <div className="min-w-0">
                                <div className="truncate text-sm font-medium text-[#1E1D1B]">
                                  {item.title}
                                </div>
                                <div className="truncate text-xs text-[#736E66]">
                                  {item.subtitle}
                                </div>
                              </div>
                            </div>
                            <div className="flex shrink-0 items-center gap-2">
                              {item.price !== undefined && (
                                <span className="font-mono text-xs font-medium tabular-nums text-[#1E1D1B]">
                                  ${item.price}
                                </span>
                              )}
                              <ArrowRight
                                className={`h-3.5 w-3.5 transition-transform ${isActive
                                  ? "translate-x-0.5 text-[#B8502D]"
                                  : "text-[#736E66]/60"
                                  }`}
                              />
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Keyboard Footer */}
            <div className="hidden items-center justify-between border-t border-[#E2DDD5] bg-[#EFECE6]/50 px-5 py-2.5 font-mono text-[10px] text-[#736E66] sm:flex">
              <span>↑↓ Navigate · ↵ Open · ESC Close</span>
              <span>{flatItems.length} results</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
