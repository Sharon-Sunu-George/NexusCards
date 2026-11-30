"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CardVisual } from "./CardVisual";

export const CtaSection: React.FC = () => {
  return (
    <section className="relative bg-[#182B49] text-white py-28 md:py-36 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[radial-gradient(circle_at_center,_rgba(229,57,53,0.08),_transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Statement & Action */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            <div className="inline-flex items-center gap-2 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E53935]" />
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-slate-300">
                NexusCards &bull; The New Standard
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-white leading-[1.08] mb-6">
              Your next connection starts here.
            </h2>

            <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed max-w-xl mb-10">
              Explore the NexusCards collection.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/cards"
                className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-white hover:bg-[#F7F4ED] text-[#182B49] text-xs font-medium tracking-wider uppercase transition-all shadow-lg group"
              >
                <span>Explore Cards</span>
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/nfc"
                className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-transparent hover:bg-white/10 text-white border border-white/25 text-xs font-medium tracking-wider uppercase transition-all"
              >
                <span>Explore NFC</span>
              </Link>
            </div>
          </div>

          {/* Right: Premium Card Visual Edge */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div className="relative w-full max-w-[380px] transform rotate-3 hover:rotate-0 transition-transform duration-700">
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-3/4 h-12 bg-black/25 blur-2xl rounded-full" />
              <CardVisual finish="Space Black" size="md" elevation="high" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
