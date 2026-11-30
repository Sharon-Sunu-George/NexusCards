"use client";

import React from "react";

export const CardsHero: React.FC = () => {
  return (
    <section className="pt-10 pb-8 md:pt-12 md:pb-10 border-b border-nexus-border bg-nexus-bg">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 mb-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-nexus-red" />
              <span className="nx-eyebrow">COLLECTION / 01</span>
            </div>

            <h1 className="nx-display text-3xl sm:text-4xl font-medium text-nexus-navy mb-2">
              Explore Cards
            </h1>

            <p className="text-sm sm:text-base text-nexus-muted max-w-xl text-pretty">
              Discover thoughtfully designed cards for modern connections.
            </p>
          </div>

          <div className="nx-eyebrow md:text-right">
            Illustrative Prototype Catalogue
          </div>
        </div>
      </div>
    </section>
  );
};
