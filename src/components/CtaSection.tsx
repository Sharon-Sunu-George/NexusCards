"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const CtaSection: React.FC = () => {
  return (
    <section id="connect" className="bg-nexus-navy py-16 text-nexus-bg md:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="mb-2 font-mono text-xs uppercase tracking-widest text-nexus-bg/70">
              Ready When You Are
            </p>
            <h2 className="nx-display text-3xl font-medium tracking-tight text-nexus-bg sm:text-4xl">
              Explore the full custom card collection.
            </h2>
            <p className="mt-3 text-xs text-nexus-bg/70">
              Ordering for a team of 5+?{" "}
              <Link
                href="/products/team-pack-5"
                className="font-medium text-nexus-bg underline underline-offset-4 hover:text-nexus-red transition-colors"
              >
                Explore Team Packs →
              </Link>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/cards"
              className="nx-btn bg-nexus-bg text-nexus-navy hover:bg-nexus-soft group px-7 py-4 text-xs"
            >
              <span>Customize Your Card</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/products/team-pack-5"
              className="nx-btn border border-nexus-bg/35 bg-transparent text-nexus-bg hover:bg-nexus-bg/10 px-7 py-4 text-xs"
            >
              <span>View Team Packs</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
