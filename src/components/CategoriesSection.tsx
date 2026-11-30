"use client";

import React from "react";
import { ArrowRight, Layers, Radio } from "lucide-react";
import { CardVisual } from "./CardVisual";
import { NfcTagVisual } from "./NfcTagVisual";

export const CategoriesSection: React.FC = () => {
  return (
    <section id="categories" className="py-24 md:py-32 border-b border-[#DADADA]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#315EFB]" />
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#777777]">
              Product Spectrum
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#171717] mb-4">
            Explore the possibilities.
          </h2>
          <p className="text-base sm:text-lg text-[#777777] font-normal leading-relaxed">
            Two ways to create more meaningful connections.
          </p>
        </div>

        {/* Two Large Editorial Category Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {/* Category 1: Cards */}
          <div
            id="cards"
            className="group relative bg-white border border-[#DADADA] rounded-3xl p-8 sm:p-12 flex flex-col justify-between overflow-hidden hover:border-[#171717]/40 transition-all duration-300"
          >
            {/* Visual Showcase Stage */}
            <div className="relative w-full h-72 sm:h-80 bg-[#111111] rounded-2xl p-6 flex items-center justify-center overflow-hidden mb-8">
              {/* Studio lighting reflection */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent pointer-events-none" />

              {/* Offset stacked cards mockup */}
              <div className="relative w-full max-w-[280px] sm:max-w-[320px]">
                {/* Background card peek */}
                <div className="absolute -top-4 -left-4 w-full opacity-40 transform -rotate-3">
                  <CardVisual finish="Titanium Silver" size="sm" />
                </div>
                {/* Foreground primary card */}
                <div className="relative z-10 transform group-hover:-translate-y-2 group-hover:rotate-1 transition-transform duration-500">
                  <CardVisual finish="Space Black" size="sm" elevation="high" />
                </div>
              </div>

              {/* Material label pill */}
              <div className="absolute bottom-4 left-4 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[10px] font-mono text-zinc-300 flex items-center gap-1.5">
                <Layers className="w-3 h-3 text-[#315EFB]" />
                <span>Stainless Steel &bull; Titanium Grade 5</span>
              </div>
            </div>

            {/* Editorial Content */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#171717]">
                  Cards
                </h3>
                <span className="text-xs font-mono text-[#777777]">
                  Category 01
                </span>
              </div>
              <p className="text-sm sm:text-base text-[#777777] mb-8 leading-relaxed max-w-md">
                Thoughtfully designed cards that make an impression.
              </p>
              <a
                href="#featured"
                className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#171717] group-hover:text-[#315EFB] transition-colors"
              >
                <span className="border-b border-[#171717] group-hover:border-[#315EFB] pb-0.5 transition-colors">
                  Explore Cards
                </span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>

          {/* Category 2: NFC Technology */}
          <div
            id="nfc"
            className="group relative bg-white border border-[#DADADA] rounded-3xl p-8 sm:p-12 flex flex-col justify-between overflow-hidden hover:border-[#171717]/40 transition-all duration-300"
          >
            {/* Visual Showcase Stage */}
            <div className="relative w-full h-72 sm:h-80 bg-[#111111] rounded-2xl p-6 flex items-center justify-center overflow-hidden mb-8">
              {/* Studio lighting reflection */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(49,94,251,0.08),_transparent_65%)] pointer-events-none" />

              {/* Visual NFC Puck with Contactless Radii */}
              <div className="relative transform group-hover:scale-105 transition-transform duration-500">
                <NfcTagVisual size="md" />
              </div>

              {/* Connectivity badge */}
              <div className="absolute bottom-4 left-4 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[10px] font-mono text-zinc-300 flex items-center gap-1.5">
                <Radio className="w-3 h-3 text-[#315EFB]" />
                <span>Contactless 13.56 MHz Standard</span>
              </div>
            </div>

            {/* Editorial Content */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#171717]">
                  NFC Technology
                </h3>
                <span className="text-xs font-mono text-[#777777]">
                  Category 02
                </span>
              </div>
              <p className="text-sm sm:text-base text-[#777777] mb-8 leading-relaxed max-w-md">
                Explore technology that brings the physical and digital worlds closer.
              </p>
              <a
                href="#featured"
                className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#171717] group-hover:text-[#315EFB] transition-colors"
              >
                <span className="border-b border-[#171717] group-hover:border-[#315EFB] pb-0.5 transition-colors">
                  Discover NFC
                </span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
