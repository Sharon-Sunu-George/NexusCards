"use client";

import React from "react";

export const CardsHero: React.FC = () => {
  return (
    <section className="pt-10 pb-8 md:pt-12 md:pb-10 border-b border-[#E5E0D7] bg-[#F7F4ED]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 mb-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E53935]" />
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#777777]">
                COLLECTION / 01
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-[#182B49] mb-2">
              Explore Cards
            </h1>

            <p className="text-sm sm:text-base text-[#777777] max-w-xl">
              Discover thoughtfully designed cards for modern connections.
            </p>
          </div>

          <div className="text-[11px] font-mono text-[#777777] md:text-right">
            Illustrative Prototype Catalogue
          </div>
        </div>
      </div>
    </section>
  );
};
