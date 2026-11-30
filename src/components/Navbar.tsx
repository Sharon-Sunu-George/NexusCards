"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useStore } from "@/context/StoreContext";
import { Search, ShoppingBag, Menu, X, ArrowUpRight } from "lucide-react";

export const Navbar: React.FC = () => {
  const { cartCount, setIsCartOpen, setIsSearchOpen } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      if (ticking.current) return;
      ticking.current = true;
      window.requestAnimationFrame(() => {
        const currentY = window.scrollY;
        const delta = currentY - lastScrollY.current;
        if (currentY <= 80) {
          setHidden(false);
        } else if (delta > 4) {
          setHidden(true);
        } else if (delta < -4) {
          setHidden(false);
        }
        lastScrollY.current = currentY;
        ticking.current = false;
      });
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    lastScrollY.current = window.scrollY;
    const frame = window.requestAnimationFrame(() => setHidden(false));
    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);

  const headerHidden = hidden && !mobileMenuOpen;

  const isHome = pathname === "/";

  const navLinks = [
    { label: "Home", href: "/", activeMatch: "/" },
    { label: "Cards", href: isHome ? "#cards" : "/cards", activeMatch: "/cards" },
    { label: "NFC", href: isHome ? "#nfc" : "/nfc", activeMatch: "/nfc" },
    { label: "About", href: "/#story", activeMatch: null },
  ];

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full bg-nexus-bg/95 supports-[backdrop-filter]:bg-nexus-bg/80 backdrop-blur-md border-b border-nexus-border transition-transform duration-300 ease-in-out ${
          headerHidden ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 h-20 flex items-center justify-between">
          {/* Left: NEXUSCARDS Typographic Wordmark */}
          <Link
            href="/"
            className="flex items-center group select-none cursor-pointer rounded-sm"
          >
            <span className="text-lg sm:text-xl font-bold tracking-[0.16em] text-nexus-navy group-hover:opacity-90 transition-opacity">
              NEXUS
            </span>
            <span className="text-lg sm:text-xl font-light tracking-[0.22em] text-nexus-muted ml-1 group-hover:text-nexus-navy transition-colors">
              CARDS
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-nexus-red ml-2 inline-block" />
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
                  className={`text-sm font-medium transition-colors relative py-1 after:h-0.5 after:rounded-full after:absolute after:bottom-0 after:left-0 after:transition-all after:duration-200 ${
                    isActive
                      ? "text-nexus-navy after:w-full after:bg-nexus-red"
                      : "text-nexus-muted hover:text-nexus-navy after:w-0 hover:after:w-full after:bg-nexus-navy"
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
              className="p-2.5 rounded-full text-nexus-navy hover:bg-nexus-navy/5 transition-colors flex items-center gap-2 group"
              aria-label="Search"
            >
              <Search className="w-4 h-4 text-nexus-muted group-hover:text-nexus-navy transition-colors" />
              <span className="hidden lg:inline-block text-xs text-nexus-muted group-hover:text-nexus-navy font-mono">
                Search
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="p-2.5 rounded-full text-nexus-navy hover:bg-nexus-navy/5 transition-colors relative group"
              aria-label="Shopping bag"
            >
              <ShoppingBag className="w-4 h-4 text-nexus-muted group-hover:text-nexus-navy transition-colors" />
              {cartCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-nexus-red text-white text-[10px] font-mono font-medium tabular-nums flex items-center justify-center border border-nexus-bg shadow-nx-xs">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2.5 rounded-full text-nexus-navy hover:bg-nexus-navy/5 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 text-nexus-navy" />
              ) : (
                <Menu className="w-5 h-5 text-nexus-navy" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-20 z-40 bg-nexus-bg border-b border-nexus-border shadow-nx-lg p-6 animate-in slide-in-from-top duration-200">
          <nav className="flex flex-col space-y-4">
            {navLinks.map((link) => {
              const isActive =
                link.activeMatch !== null && pathname === link.activeMatch;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-base font-medium py-2 flex items-center justify-between border-b border-nexus-border ${
                    isActive ? "text-nexus-navy font-semibold" : "text-nexus-charcoal"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-nexus-red" />
                    )}
                    {link.label}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-nexus-muted" />
                </Link>
              );
            })}
            <div className="pt-2 flex items-center justify-between">
              <span className="text-xs font-mono text-nexus-muted">
                NEXUSCARDS CLIENT PROTOTYPE
              </span>
              <span className="w-2 h-2 rounded-full bg-nexus-red" />
            </div>
          </nav>
        </div>
      )}
    </>
  );
};
