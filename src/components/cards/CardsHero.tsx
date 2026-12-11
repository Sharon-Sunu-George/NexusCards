"use client";

import React from "react";

export const CardsHero: React.FC = () => {
  return (
    <section className="border-b border-[#1E1D1B]/10 bg-[#E8E4DC] py-10">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="mb-2.5 inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B8502D]" />
              <span className="nx-eyebrow text-[#1E1D1B]/55">Collection / 01</span>
            </div>

            <h1 className="nx-display mb-2 text-3xl font-medium text-[#1E1D1B] sm:text-4xl">
              Explore Cards
            </h1>

            <p className="max-w-lg text-sm leading-relaxed text-[#1E1D1B]/70 text-pretty sm:text-base">
              Credit-card-format custom business cards in matte polymer and
              brushed metal finishes, built for lasting studio impressions.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="grid grid-cols-1 divide-y divide-[#1E1D1B]/12 border-t border-[#1E1D1B]/12 pt-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:border-t-0 sm:pt-0">
              <div className="py-2.5 sm:py-0 sm:pr-5">
                <div className="font-mono text-[10px] uppercase tracking-widest text-[#1E1D1B]/50">
                  Materials
                </div>
                <div className="mt-1 text-xs font-medium text-[#1E1D1B]">
                  Polymer, Aluminum, Brass, Titanium
                </div>
              </div>
              <div className="py-2.5 sm:px-5 sm:py-0">
                <div className="font-mono text-[10px] uppercase tracking-widest text-[#1E1D1B]/50">
                  Print &amp; Etch
                </div>
                <div className="mt-1 font-mono text-xs font-medium text-[#1E1D1B]">
                  UV Print · Fiber Laser
                </div>
              </div>
              <div className="py-2.5 sm:py-0 sm:pl-5">
                <div className="font-mono text-[10px] uppercase tracking-widest text-[#1E1D1B]/50">
                  Turnaround
                </div>
                <div className="mt-1 text-xs font-medium text-[#1E1D1B]">
                  Ships in 48 Hours
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
