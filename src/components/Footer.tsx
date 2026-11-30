"use client";

import React from "react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#F7F7F5] border-t border-[#DADADA] text-[#171717] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#DADADA]">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center">
              <span className="text-xl font-bold tracking-[0.16em] text-[#171717]">
                NEXUS
              </span>
              <span className="text-xl font-light tracking-[0.22em] text-[#777777] ml-1">
                CARDS
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#315EFB] ml-2" />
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
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#171717] font-semibold">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm text-[#777777]">
              <li>
                <a
                  href="#cards"
                  className="hover:text-[#171717] transition-colors"
                >
                  Cards
                </a>
              </li>
              <li>
                <a
                  href="#nfc"
                  className="hover:text-[#171717] transition-colors"
                >
                  NFC Technology
                </a>
              </li>
              <li>
                <a
                  href="#featured"
                  className="hover:text-[#171717] transition-colors"
                >
                  Featured Collection
                </a>
              </li>
              <li>
                <a
                  href="#story"
                  className="hover:text-[#171717] transition-colors"
                >
                  About the Brand
                </a>
              </li>
            </ul>
          </div>

          {/* Placeholder Inquiries Column */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#171717] font-semibold">
              Inquiries
            </h4>
            <ul className="space-y-2.5 text-sm text-[#777777]">
              <li>
                <span className="cursor-pointer hover:text-[#171717] transition-colors">
                  Contact
                </span>
              </li>
              <li>
                <span className="cursor-pointer hover:text-[#171717] transition-colors">
                  Client Inquiries
                </span>
              </li>
              <li>
                <span className="cursor-pointer hover:text-[#171717] transition-colors">
                  Press Kit
                </span>
              </li>
            </ul>
          </div>

          {/* Connect Column */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#171717] font-semibold">
              Connect
            </h4>
            <ul className="space-y-2.5 text-sm text-[#777777]">
              <li>
                <span className="cursor-pointer hover:text-[#171717] transition-colors">
                  Instagram
                </span>
              </li>
              <li>
                <span className="cursor-pointer hover:text-[#171717] transition-colors">
                  LinkedIn
                </span>
              </li>
              <li>
                <span className="cursor-pointer hover:text-[#171717] transition-colors">
                  X / Twitter
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#777777] gap-4">
          <div>
            &copy; 2026 NexusCards. All rights reserved.
          </div>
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
