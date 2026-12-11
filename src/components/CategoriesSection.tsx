"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const CategoriesSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="categories"
      className="bg-nexus-soft py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col justify-between gap-4 md:mb-16 md:flex-row md:items-end">
          <div>
            <p className="mb-2 font-mono text-xs uppercase tracking-widest text-nexus-red">
              01 — Collections
            </p>
            <h2 className="nx-display text-3xl font-medium tracking-tight text-nexus-navy sm:text-4xl">
              Two formats, one studio standard.
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-nexus-muted">
            Choose between individual custom cards or personalized team packs.
          </p>
        </div>

        {/* Aligned 2-Column Editorial Showcase */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12">
          {/* 01: Business Cards */}
          <Link
            id="cards"
            href="/cards"
            className={`group block scroll-mt-24 transition-all duration-500 ease-out ${
              visible ? "translate-y-0 opacity-100" : "translate-y-3.5 opacity-0"
            }`}
          >
            <div className="overflow-hidden rounded-nx bg-nexus-bg">
              <img
                src="/images/cards-metal-studio.jpg"
                alt="Brushed stainless steel and deep navy matte custom business cards"
                className="aspect-[16/10] w-full object-cover transition-transform duration-500 ease-[var(--nx-ease)] group-hover:scale-[1.03]"
              />
            </div>

            <div className="mt-5 flex items-baseline justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-medium text-nexus-red">01</span>
                  <span className="font-mono text-xs uppercase tracking-widest text-nexus-muted">
                    FROM ₹39 · FOR FOUNDERS &amp; TEAMS
                  </span>
                </div>
                <h3 className="mt-1 text-2xl font-medium tracking-tight text-nexus-navy transition-colors group-hover:text-nexus-red">
                  Business Cards
                </h3>
                <p className="mt-1.5 max-w-md text-[15px] leading-relaxed text-nexus-muted">
                  Brushed metal and matte polymer cards in standard wallet
                  proportions.
                </p>
              </div>
              <span className="nx-link shrink-0 text-xs font-medium uppercase tracking-wider text-nexus-navy group-hover:text-nexus-red">
                <span>Browse Cards</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>

          {/* 02: Team & Bulk Packs */}
          <Link
            id="packs"
            href="/products/team-pack-5"
            style={{ transitionDelay: "90ms" }}
            className={`group block scroll-mt-24 transition-all duration-500 ease-out ${
              visible ? "translate-y-0 opacity-100" : "translate-y-3.5 opacity-0"
            }`}
          >
            <div className="overflow-hidden rounded-nx bg-nexus-bg">
              <img
                src="/images/nfc-hardware-set.jpg"
                alt="Custom printed business card studio packs and finishes"
                className="aspect-[16/10] w-full object-cover transition-transform duration-500 ease-[var(--nx-ease)] group-hover:scale-[1.03]"
              />
            </div>

            <div className="mt-5 flex items-baseline justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-medium text-nexus-red">02</span>
                  <span className="font-mono text-xs uppercase tracking-widest text-nexus-muted">
                    FROM ₹165 · FOR STUDIOS &amp; TEAMS
                  </span>
                </div>
                <h3 className="mt-1 text-2xl font-medium tracking-tight text-nexus-navy transition-colors group-hover:text-nexus-red">
                  Team &amp; Bulk Packs
                </h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-nexus-muted">
                  Individually personalized card sets for studios, founders, and
                  growing teams.
                </p>
              </div>
              <span className="nx-link shrink-0 text-xs font-medium uppercase tracking-wider text-nexus-navy group-hover:text-nexus-red">
                <span>Browse Packs</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
};
