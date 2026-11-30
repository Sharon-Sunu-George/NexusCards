"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useStore } from "@/context/StoreContext";
import { Search, ShoppingBag, Menu, X, ArrowUpRight } from "lucide-react";

export const Navbar: React.FC = () => {
  const { cartCount, setIsCartOpen, setIsSearchOpen } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { label: "Home", href: "/", activeMatch: "/" },
    { label: "Cards", href: "/cards", activeMatch: "/cards" },
    { label: "NFC", href: "/nfc", activeMatch: "/nfc" },
    { label: "About", href: "/#story", activeMatch: null },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#F7F4ED]/95 backdrop-blur-md border-b border-[#E5E0D7] transition-all">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 h-20 flex items-center justify-between">
          {/* Left: NEXUSCARDS Typographic Wordmark */}
          <Link
            href="/"
            className="flex items-center group select-none cursor-pointer focus:outline-none"
          >
            <span className="text-lg sm:text-xl font-bold tracking-[0.16em] text-[#182B49] group-hover:opacity-90 transition-opacity">
              NEXUS
            </span>
            <span className="text-lg sm:text-xl font-light tracking-[0.22em] text-[#777777] ml-1 group-hover:text-[#182B49] transition-colors">
              CARDS
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#E53935] ml-2 inline-block" />
          </Link>

          {/* Center: Editorial Nav Links (Desktop) */}
          <nav className="hidden md:flex items-center space-x-9">
            {navLinks.map((link) => {
              const isActive =
                link.activeMatch !== null && pathname === link.activeMatch;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`text-sm font-medium transition-colors relative py-1 after:h-[1.5px] after:absolute after:bottom-0 after:left-0 after:transition-all after:duration-200 ${
                    isActive
                      ? "text-[#182B49] after:w-full after:bg-[#E53935]"
                      : "text-[#777777] hover:text-[#182B49] after:w-0 hover:after:w-full after:bg-[#182B49]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Search & Shopping Bag */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              className="p-2.5 rounded-full text-[#182B49] hover:bg-[#182B49]/5 transition-colors flex items-center gap-2 group"
              aria-label="Search"
            >
              <Search className="w-4 h-4 text-[#777777] group-hover:text-[#182B49] transition-colors" />
              <span className="hidden lg:inline-block text-xs text-[#777777] group-hover:text-[#182B49] font-mono">
                Search
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="p-2.5 rounded-full text-[#182B49] hover:bg-[#182B49]/5 transition-colors relative group"
              aria-label="Shopping bag"
            >
              <ShoppingBag className="w-4 h-4 text-[#777777] group-hover:text-[#182B49] transition-colors" />
              {cartCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-[#E53935] text-white text-[10px] font-mono font-medium flex items-center justify-center border border-[#F7F4ED]">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2.5 rounded-full text-[#182B49] hover:bg-[#182B49]/5 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 text-[#182B49]" />
              ) : (
                <Menu className="w-5 h-5 text-[#182B49]" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-20 z-40 bg-[#F7F4ED] border-b border-[#E5E0D7] shadow-xl p-6 animate-in slide-in-from-top duration-200">
          <nav className="flex flex-col space-y-4">
            {navLinks.map((link) => {
              const isActive =
                link.activeMatch !== null && pathname === link.activeMatch;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-base font-medium py-2 flex items-center justify-between border-b border-[#E5E0D7] ${
                    isActive ? "text-[#182B49] font-semibold" : "text-[#292929]"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E53935]" />
                    )}
                    {link.label}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#777777]" />
                </Link>
              );
            })}
            <div className="pt-2 flex items-center justify-between">
              <span className="text-xs font-mono text-[#777777]">
                NEXUSCARDS CLIENT PROTOTYPE
              </span>
              <span className="w-2 h-2 rounded-full bg-[#E53935]" />
            </div>
          </nav>
        </div>
      )}
    </>
  );
};
