"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const CardsCtaSection: React.FC = () => {
  return (
    <section className="bg-[#EFECE6] py-14 md:py-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="nx-display text-2xl sm:text-3xl font-medium text-nexus-navy mb-1.5">
              Explore More Ways to Connect.
            </h2>
            <p className="text-sm text-nexus-muted text-pretty">
              Continue exploring our NFC technology concepts and accessories.
            </p>
          </div>

          <Link
            href="/nfc"
            className="nx-btn nx-btn-primary shrink-0 px-6 py-3.5 group"
          >
            <span>Explore NFC Marketplace</span>
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
};
