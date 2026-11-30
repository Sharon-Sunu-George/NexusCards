"use client";

import React, { useState } from "react";
import { CardVisual } from "./CardVisual";
import { NfcTagVisual } from "./NfcTagVisual";
import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";

export const Hero: React.FC = () => {
  const [activeFinish, setActiveFinish] = useState<string>("Space Black");

  const finishes = [
    { label: "Space Black", color: "#19191B" },
    { label: "Brushed Silver", color: "#7E8287" },
    { label: "Matte Gold", color: "#B89B6A" },
  ];

  return (
    <section
      id="hero"
      className="relative pt-12 pb-24 md:pt-20 md:pb-32 overflow-hidden border-b border-[#DADADA]"
    >
      {/* Subtle Studio Background Vignette */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-[radial-gradient(circle_at_center,_rgba(49,94,251,0.04),_transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Typography & Intent */}
          <div className="lg:col-span-6 flex flex-col justify-center text-left">
            {/* Minimal Brand Identifier Label */}
            <div className="inline-flex items-center gap-2 mb-6">
              <span className="w-2 h-2 rounded-full bg-[#315EFB] animate-pulse" />
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#777777]">
                NexusCards &bull; Cards &amp; NFC
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-[#171717] leading-[1.08] mb-6">
              Make Every Connection Count.
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-[#777777] font-normal leading-relaxed max-w-xl mb-10">
              Discover thoughtfully designed cards and smart NFC technology, built
              for the way we connect today.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-12">
              <a
                href="#cards"
                className="inline-flex items-center justify-center px-7 py-4 rounded-xl bg-[#171717] hover:bg-black text-white text-xs font-medium tracking-wider uppercase transition-all shadow-md group"
              >
                <span>Explore Cards</span>
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#nfc"
                className="inline-flex items-center justify-center px-7 py-4 rounded-xl bg-white hover:bg-white/90 text-[#171717] border border-[#DADADA] text-xs font-medium tracking-wider uppercase transition-all hover:border-[#171717]"
              >
                <span>Discover NFC</span>
              </a>
            </div>

            {/* Micro Details / Design Highlights */}
            <div className="pt-8 border-t border-[#DADADA] flex flex-wrap items-center gap-6 text-xs text-[#777777]">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#315EFB]" />
                <span>Tactile Finishes &amp; Minimalist Form</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#315EFB]" />
                <span>Thoughtful Contactless Design</span>
              </div>
            </div>
          </div>

          {/* Right Column: Studio-Lit Product Hero Composition */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center">
            <div className="relative w-full max-w-lg aspect-[1.15/1] flex items-center justify-center">
              {/* Studio soft shadow base */}
              <div className="absolute -bottom-6 w-3/4 h-12 bg-black/15 blur-2xl rounded-full pointer-events-none" />

              {/* Secondary Element: Floating Companion NFC Smart Puck */}
              <div className="absolute -bottom-4 -left-2 sm:left-4 z-20">
                <div className="transform -rotate-6 hover:rotate-0 transition-transform duration-500">
                  <NfcTagVisual size="sm" />
                </div>
              </div>

              {/* Primary Element: Tangible Nexus Metallic Card in 3D perspective */}
              <div className="relative z-10 w-full max-w-[420px] transition-transform duration-700 transform hover:scale-[1.02]">
                <CardVisual
                  finish={activeFinish}
                  size="hero"
                  elevation="high"
                />
              </div>

              {/* Subtle NFC signal aura */}
              <div className="absolute -top-6 -right-6 w-32 h-32 rounded-full border border-[#315EFB]/20 pointer-events-none" />
              <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full border border-[#315EFB]/10 pointer-events-none" />
            </div>

            {/* Hero Interactive Finish Selector */}
            <div className="mt-8 flex items-center gap-3 bg-white border border-[#DADADA] rounded-full px-4 py-2 shadow-sm">
              <span className="text-[11px] font-mono uppercase text-[#777777] tracking-wider pr-1">
                Concept Finish:
              </span>
              {finishes.map((f) => (
                <button
                  key={f.label}
                  onClick={() => setActiveFinish(f.label)}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium transition-all ${
                    activeFinish === f.label
                      ? "bg-[#171717] text-white"
                      : "text-[#777777] hover:text-[#171717] hover:bg-[#F7F7F5]"
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full border border-black/20"
                    style={{ backgroundColor: f.color }}
                  />
                  <span>{f.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
