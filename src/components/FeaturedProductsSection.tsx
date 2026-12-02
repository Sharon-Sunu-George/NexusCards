"use client";

import React, { useEffect, useRef, useState } from "react";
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

          <div className="flex items-center gap-1.5 self-start rounded-full border border-nexus-border bg-white p-1.5 md:self-auto">
            {["All", "Cards", "NFC"].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
                  filter === tab
                    ? "bg-nexus-red text-white shadow-sm"
                    : "text-nexus-muted hover:bg-nexus-navy/5 hover:text-nexus-navy"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product: Product, idx) => (
            <div
              key={product.id}
              style={{ transitionDelay: `${idx * 75}ms` }}
              className={`transition-all duration-500 ease-out ${
                visible ? "translate-y-0 opacity-100" : "translate-y-3.5 opacity-0"
              }`}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
