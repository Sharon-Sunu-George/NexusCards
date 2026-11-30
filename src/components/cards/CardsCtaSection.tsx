"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const CardsCtaSection: React.FC = () => {
  return (
    <section className="py-14 md:py-20 bg-[#F7F4ED]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#182B49] mb-1.5">
              Explore More Ways to Connect.
            </h2>
            <p className="text-sm text-[#777777]">
              Continue exploring our NFC technology concepts and accessories.
            </p>
          </div>

          <Link
            href="/nfc"
            className="shrink-0 inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-[#182B49] hover:bg-[#112038] text-white text-xs font-medium tracking-wider uppercase transition-colors group"
          >
            <span>Explore NFC Marketplace</span>
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
};
