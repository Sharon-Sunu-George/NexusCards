"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CardVisual } from "./CardVisual";

export const CtaSection: React.FC = () => {
  return (
    <section className="relative bg-nexus-navy text-white py-28 md:py-36 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[radial-gradient(circle_at_center,_rgba(229,57,53,0.08),_transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Statement & Action */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            <div className="inline-flex items-center gap-2 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-nexus-red" />
              <span className="nx-eyebrow text-white/60">
                NexusCards &bull; The New Standard
              </span>
            </div>

            <h2 className="nx-display text-4xl sm:text-5xl lg:text-6xl font-medium text-white leading-[1.05] mb-6">
              Your next connection starts here.
            </h2>

            <p className="text-base sm:text-lg text-white/70 font-normal leading-relaxed max-w-xl mb-10 text-pretty">
              Explore the NexusCards collection.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/cards"
                className="nx-btn nx-btn-inverse px-8 py-4 shadow-nx-sm group"
              >
                <span>Explore Cards</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/nfc"
                className="nx-btn nx-btn-outline-inverse px-8 py-4"
              >
                <span>Explore NFC</span>
              </Link>
            </div>
          </div>

          {/* Right: Premium Card Visual Edge */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div className="relative w-full max-w-[380px] transform rotate-3 hover:rotate-0 transition-transform duration-700">
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-3/4 h-12 bg-nexus-navy/30 blur-2xl rounded-full" />
              <CardVisual finish="Space Black" size="md" elevation="high" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
