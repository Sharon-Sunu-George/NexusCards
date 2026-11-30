"use client";

import React, { useState } from "react";
import { useStore } from "@/context/StoreContext";
import { Search, ShoppingBag, Menu, X, ArrowUpRight } from "lucide-react";

export const Navbar: React.FC = () => {
  const { cartCount, setIsCartOpen, setIsSearchOpen } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "#hero" },
    { label: "Cards", href: "#cards" },
    { label: "NFC Technology", href: "#nfc" },
    { label: "About", href: "#story" },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#F7F7F5]/90 backdrop-blur-md border-b border-[#DADADA] transition-all">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 h-20 flex items-center justify-between">
          {/* Left: NEXUSCARDS Typographic Wordmark */}
          <a
            href="#hero"
            className="flex items-center group select-none cursor-pointer focus:outline-none"
          >
            <span className="text-lg sm:text-xl font-bold tracking-[0.16em] text-[#171717] group-hover:text-black transition-colors">
              NEXUS
            </span>
            <span className="text-lg sm:text-xl font-light tracking-[0.22em] text-[#777777] ml-1 group-hover:text-[#171717] transition-colors">
              CARDS
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#315EFB] ml-2 inline-block shadow-[0_0_8px_#315EFB]" />
          </a>

          {/* Center: Editorial Nav Links (Desktop) */}
          <nav className="hidden md:flex items-center space-x-9">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-[#777777] hover:text-[#171717] transition-colors relative py-1 hover:after:w-full after:w-0 after:h-[1.5px] after:bg-[#171717] after:absolute after:bottom-0 after:left-0 after:transition-all after:duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: Search & Shopping Bag */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Search Trigger */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-2.5 rounded-full text-[#171717] hover:bg-black/5 transition-colors flex items-center gap-2 group"
              aria-label="Search"
            >
              <Search className="w-4 h-4 text-[#777777] group-hover:text-[#171717] transition-colors" />
              <span className="hidden lg:inline-block text-xs text-[#777777] group-hover:text-[#171717] font-mono">
                Search
              </span>
            </button>

            {/* Shopping Bag Trigger */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="p-2.5 rounded-full text-[#171717] hover:bg-black/5 transition-colors relative group"
              aria-label="Shopping bag"
            >
              <ShoppingBag className="w-4 h-4 text-[#777777] group-hover:text-[#171717] transition-colors" />
              {cartCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-[#171717] text-white text-[10px] font-mono font-medium flex items-center justify-center border border-white">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2.5 rounded-full text-[#171717] hover:bg-black/5 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 text-[#171717]" />
              ) : (
                <Menu className="w-5 h-5 text-[#171717]" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-20 z-30 bg-[#F7F7F5] border-b border-[#DADADA] shadow-xl p-6 animate-in slide-in-from-top duration-200">
          <nav className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-[#171717] py-2 flex items-center justify-between border-b border-[#DADADA]/60"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="w-4 h-4 text-[#777777]" />
              </a>
            ))}
            <div className="pt-2 flex items-center justify-between">
              <span className="text-xs font-mono text-[#777777]">
                NEXUSCARDS CLIENT PROTOTYPE
              </span>
              <span className="w-2 h-2 rounded-full bg-[#315EFB]" />
            </div>
          </nav>
        </div>
      )}
    </>
  );
};
