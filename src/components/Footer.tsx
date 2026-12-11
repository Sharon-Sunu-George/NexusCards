"use client";

import React from "react";
import Link from "next/link";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-nexus-bg border-t border-nexus-border text-nexus-charcoal pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-nexus-border">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center">
              <span className="text-xl font-bold tracking-[0.16em] text-nexus-navy">
                NEXUS
              </span>
              <span className="text-xl font-light tracking-[0.22em] text-nexus-muted ml-1">
                CARDS
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-nexus-red ml-2" />
            </div>
            <p className="text-sm text-nexus-muted leading-relaxed max-w-sm">
              Thoughtfully designed custom business cards in brushed metal and
              matte polymer, crafted for modern personal and studio
              introductions.
            </p>
            <div className="text-xs font-mono text-nexus-muted pt-2">
              Make Every Connection Count.
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-3">
            <p className="nx-eyebrow text-nexus-navy font-semibold">
              Explore
            </p>
            <ul className="space-y-2.5 text-sm text-nexus-muted">
              <li>
                <Link
                  href="/cards"
                  className="hover:text-nexus-navy transition-colors"
                >
                  Cards
                </Link>
              </li>
              <li>
                <Link
                  href="/products/team-pack-5"
                  className="hover:text-nexus-navy transition-colors"
                >
                  Team Packs
                </Link>
              </li>
              <li>
                <Link
                  href="/#featured"
                  className="hover:text-nexus-navy transition-colors"
                >
                  Featured Collection
                </Link>
              </li>
              <li>
                <Link
                  href="/#story"
                  className="hover:text-nexus-navy transition-colors"
                >
                  About the Brand
                </Link>
              </li>
            </ul>
          </div>

          {/* Placeholder Inquiries Column */}
          <div className="md:col-span-2 space-y-3">
            <p className="nx-eyebrow text-nexus-navy font-semibold">
              Inquiries
            </p>
            <ul className="space-y-2.5 text-sm text-nexus-muted">
              <li>
                <span>Contact</span>
              </li>
              <li>
                <span>Client Inquiries</span>
              </li>
              <li>
                <span>Press Kit</span>
              </li>
            </ul>
          </div>

          {/* Connect Column */}
          <div className="md:col-span-2 space-y-3">
            <p className="nx-eyebrow text-nexus-navy font-semibold">
              Connect
            </p>
            <ul className="space-y-2.5 text-sm text-nexus-muted">
              <li>
                <span>Instagram</span>
              </li>
              <li>
                <span>LinkedIn</span>
              </li>
              <li>
                <span>X / Twitter</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-nexus-muted gap-4">
          <div>&copy; 2026 NexusCards. All rights reserved.</div>
          <div className="flex items-center space-x-6">
            <Link href="/cards" className="hover:text-nexus-navy transition-colors">
              Cards
            </Link>
            <span>&bull;</span>
            <Link href="/products/team-pack-5" className="hover:text-nexus-navy transition-colors">
              Team Packs
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
