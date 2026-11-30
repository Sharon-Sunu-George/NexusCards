"use client";

import React from "react";
import Link from "next/link";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#F7F4ED] border-t border-[#E5E0D7] text-[#292929] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#E5E0D7]">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center">
              <span className="text-xl font-bold tracking-[0.16em] text-[#182B49]">
                NEXUS
              </span>
              <span className="text-xl font-light tracking-[0.22em] text-[#777777] ml-1">
                CARDS
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#E53935] ml-2" />
            </div>
            <p className="text-sm text-[#777777] leading-relaxed max-w-sm">
              Thoughtfully designed physical cards and smart NFC technology products,
              crafted for modern personal and professional connection.
            </p>
            <div className="text-xs font-mono text-[#777777] pt-2">
              Make Every Connection Count.
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#182B49] font-semibold">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm text-[#777777]">
              <li>
                <Link
                  href="/cards"
                  className="hover:text-[#182B49] transition-colors"
                >
                  Cards
                </Link>
              </li>
              <li>
                <Link
                  href="/nfc"
                  className="hover:text-[#182B49] transition-colors"
                >
                  NFC Technology
                </Link>
              </li>
              <li>
                <Link
                  href="/#featured"
                  className="hover:text-[#182B49] transition-colors"
                >
                  Featured Collection
                </Link>
              </li>
              <li>
                <Link
                  href="/#story"
                  className="hover:text-[#182B49] transition-colors"
                >
                  About the Brand
                </Link>
              </li>
            </ul>
          </div>

          {/* Placeholder Inquiries Column */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#182B49] font-semibold">
              Inquiries
            </h4>
            <ul className="space-y-2.5 text-sm text-[#777777]">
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
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#182B49] font-semibold">
              Connect
            </h4>
            <ul className="space-y-2.5 text-sm text-[#777777]">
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
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#777777] gap-4">
          <div>&copy; 2026 NexusCards. All rights reserved.</div>
          <div className="flex items-center space-x-6">
            <span>Client Presentation Prototype</span>
            <span>&bull;</span>
            <span>Illustrative Mockups</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
