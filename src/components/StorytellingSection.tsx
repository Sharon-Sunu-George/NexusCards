"use client";

import React from "react";
import { CardVisual } from "./CardVisual";
import { Sparkles, Radio, CheckCircle2 } from "lucide-react";

export const StorytellingSection: React.FC = () => {
  const principles = [
    {
      num: "01",
      title: "Thoughtful Design",
      desc: "Products presented with attention to form and detail.",
      icon: Sparkles,
    },
    {
      num: "02",
      title: "Modern Connectivity",
      desc: "Exploring the possibilities of NFC technology.",
      icon: Radio,
    },
    {
      num: "03",
      title: "Everyday Utility",
      desc: "Technology designed to have a practical place in everyday life.",
      icon: CheckCircle2,
    },
  ];

  return (
    <section id="story" className="py-24 md:py-32 border-b border-[#E5E0D7] bg-[#F7F4ED]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Editorial Heading Block */}
        <div className="max-w-3xl mb-16 md:mb-24">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E53935]" />
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#777777]">
              Design & Architecture
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#182B49] mb-6">
            More than just a card.
          </h2>
          <p className="text-base sm:text-lg text-[#777777] font-normal leading-relaxed">
            Thoughtful design meets modern connectivity. Discover products that bring
            together physical identity and digital interaction.
          </p>
        </div>

        {/* Storytelling Grid: Visual Close-Up & Principles */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Studio Product Macro Anatomy */}
          <div className="lg:col-span-7 bg-[#182B49] border border-[#182B49] rounded-3xl p-8 sm:p-12 relative overflow-hidden flex flex-col items-center justify-center min-h-[420px]">
            {/* Ambient Lighting & Blueprint Lines */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(49,94,251,0.1),_transparent_60%)] pointer-events-none" />
            <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

            {/* Premium Card Macro Render */}
            <div className="relative z-10 w-full max-w-[440px] transform -rotate-1 hover:rotate-0 transition-transform duration-700">
              <CardVisual finish="Brushed Silver" size="hero" elevation="high" />
            </div>

            {/* Design Detail Overlays */}
            <div className="relative z-10 w-full mt-8 grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6 border-t border-white/10 text-zinc-400">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 block">
                  Surface
                </span>
                <span className="text-xs text-zinc-200 font-medium">
                  Matte &amp; Brushed
                </span>
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 block">
                  Interaction
                </span>
                <span className="text-xs text-zinc-200 font-medium">
                  Contactless Tap
                </span>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 block">
                  Purpose
                </span>
                <span className="text-xs text-zinc-200 font-medium">
                  Everyday Identity
                </span>
              </div>
            </div>
          </div>

          {/* Right: Three Brand Principles */}
          <div className="lg:col-span-5 flex flex-col justify-center space-y-8">
            {principles.map((item) => (
              <div
                key={item.num}
                className="group p-6 rounded-2xl bg-white border border-[#E5E0D7] hover:border-[#182B49] transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <span className="text-sm font-mono font-medium text-[#E53935] pt-0.5">
                    {item.num}
                  </span>
                  <div>
                    <h3 className="text-lg font-medium text-[#182B49] mb-2 flex items-center gap-2">
                      <span>{item.title}</span>
                    </h3>
                    <p className="text-sm text-[#777777] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
