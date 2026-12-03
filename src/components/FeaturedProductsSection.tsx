"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { PRODUCTS, Product } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

export const FeaturedProductsSection: React.FC = () => {
  const [filter, setFilter] = useState<string>("All");
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const visibleProducts = PRODUCTS.filter(
    (p) => p.id !== "contactless-collection"
  );

  const filteredProducts =
    filter === "All"
      ? visibleProducts
      : visibleProducts.filter((p) =>
          filter === "Cards"
            ? p.category === "Cards"
            : filter === "NFC"
            ? p.category === "NFC Technology"
            : p.category === "Ecosystem"
        );

  return (
    <section
      ref={sectionRef}
      id="featured"
      className="border-b border-nexus-border bg-nexus-bg py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-widest text-nexus-red">
              Flagship Lineup
            </p>
            <h2 className="nx-display mb-2 text-3xl font-semibold tracking-tight text-nexus-navy sm:text-4xl">
              Curated essentials.
            </h2>
            <p className="max-w-lg text-sm text-nexus-muted sm:text-base">
              Core business cards and NFC tags ready to configure for your
              finish.
            </p>
          </div>

          <div className="flex items-center gap-1 self-start rounded-full border border-nexus-border bg-white p-1.5 md:self-auto">
            {["All", "Cards", "NFC"].map((tab) => {
              const isActive = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`relative rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                    isActive
                      ? "text-white"
                      : "text-nexus-muted hover:text-nexus-navy"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="featured-filter-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-nexus-red shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product: Product, idx) => (
              <motion.div
                layout
                key={product.id}
                initial={{ opacity: 0, y: 12 }}
                animate={
                  visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }
                }
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.28,
                  delay: visible ? idx * 0.04 : 0,
                  ease: [0.2, 0.8, 0.2, 1],
                }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
