"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Layers, Radio } from "lucide-react";
import { CardVisual } from "./CardVisual";
import { NfcTagVisual } from "./NfcTagVisual";

export const CategoriesSection: React.FC = () => {
  return (
    <section id="categories" className="py-20 md:py-28 border-b border-nexus-border">
      {/* Preserve the legacy #featured anchor used by the footer */}
      <span id="featured" aria-hidden="true" className="block h-0" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="max-w-2xl mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-nexus-red" />
            <span className="nx-eyebrow">Shop by Category</span>
          </div>
          <h2 className="nx-display text-3xl sm:text-4xl lg:text-5xl font-medium text-nexus-navy mb-4">
            Two ways to connect.
          </h2>
          <p className="text-base sm:text-lg text-nexus-muted font-normal leading-relaxed text-pretty">
            Choose the format that fits the moment — a card you hand over, or a
            tag you tap.
          </p>
        </div>

        {/* Two Large, Fully Clickable Category Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {/* Category 1: Cards */}
          <Link
            id="cards"
            href="/cards"
            aria-label="Shop Cards — browse the NexusCards card collection"
            className="nx-card nx-card-hover group relative flex flex-col rounded-3xl p-6 sm:p-8 overflow-hidden scroll-mt-24 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-navy focus-visible:ring-offset-2 focus-visible:ring-offset-nexus-bg"
          >
            {/* Visual Showcase Stage */}
            <div className="relative w-full h-64 sm:h-72 bg-nexus-navy rounded-2xl p-6 flex items-center justify-center overflow-hidden mb-8">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent pointer-events-none" />

              <div className="relative w-full max-w-[280px] sm:max-w-[320px]">
                <div className="absolute -top-4 -left-4 w-full opacity-40 transform -rotate-3">
                  <CardVisual finish="Brushed Silver" size="sm" />
                </div>
                <div className="relative z-10 transform group-hover:-translate-y-2 group-hover:rotate-1 transition-transform duration-500">
                  <CardVisual finish="Space Black" size="sm" elevation="high" />
                </div>
              </div>

              <div className="absolute bottom-4 left-4 px-3 py-1 rounded-full bg-nexus-navy/70 backdrop-blur-md border border-white/10 text-[10px] font-mono text-white/80 flex items-center gap-1.5">
                <Layers className="w-3 h-3 text-nexus-red" />
                <span>Premium finishes</span>
              </div>
            </div>

            {/* Editorial Content */}
            <div className="flex flex-col flex-1">
              <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-nexus-navy mb-2">
                Cards
              </h3>
              <p className="text-sm sm:text-base text-nexus-muted leading-relaxed max-w-md mb-6">
                Physical cards, thoughtfully designed to make a lasting first
                impression.
              </p>

              <span className="nx-btn nx-btn-secondary mt-auto self-start px-5 py-2.5 bg-nexus-bg group-hover:bg-nexus-navy group-hover:text-white group-hover:border-nexus-navy">
                <span>Shop Cards</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
          </Link>

          {/* Category 2: NFC */}
          <Link
            id="nfc"
            href="/nfc"
            aria-label="Shop NFC — browse the NexusCards NFC collection"
            className="nx-card nx-card-hover group relative flex flex-col rounded-3xl p-6 sm:p-8 overflow-hidden scroll-mt-24 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-navy focus-visible:ring-offset-2 focus-visible:ring-offset-nexus-bg"
          >
            {/* Visual Showcase Stage */}
            <div className="relative w-full h-64 sm:h-72 bg-nexus-navy rounded-2xl p-6 flex items-center justify-center overflow-hidden mb-8">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(229,57,53,0.10),_transparent_65%)] pointer-events-none" />

              <div className="relative transform group-hover:scale-105 transition-transform duration-500">
                <NfcTagVisual size="md" />
              </div>

              <div className="absolute bottom-4 left-4 px-3 py-1 rounded-full bg-nexus-navy/70 backdrop-blur-md border border-white/10 text-[10px] font-mono text-white/80 flex items-center gap-1.5">
                <Radio className="w-3 h-3 text-nexus-red" />
                <span>Tap to share</span>
              </div>
            </div>

            {/* Editorial Content */}
            <div className="flex flex-col flex-1">
              <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-nexus-navy mb-2">
                NFC
              </h3>
              <p className="text-sm sm:text-base text-nexus-muted leading-relaxed max-w-md mb-6">
                Smart tap-to-connect tags, stands, and wearables for instant
                sharing.
              </p>

              <span className="nx-btn nx-btn-secondary mt-auto self-start px-5 py-2.5 bg-nexus-bg group-hover:bg-nexus-navy group-hover:text-white group-hover:border-nexus-navy">
                <span>Shop NFC</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
};
