"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useStore } from "@/context/StoreContext";
import { Search, ShoppingBag, Menu, X, ArrowUpRight } from "lucide-react";

export const Navbar: React.FC = () => {
  const { cartCount, setIsCartOpen, setIsSearchOpen } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lastScrollY = useRef(0);
  const ticking = useRef(false);
  const pathname = usePathname();
  const hideTopbarSearch = pathname === "/cards" || pathname === "/nfc";

  useEffect(() => {
    const handleScroll = () => {
      if (ticking.current) return;
      ticking.current = true;
      window.requestAnimationFrame(() => {
        const currentY = window.scrollY;
        const delta = currentY - lastScrollY.current;
        setScrolled(currentY > 24);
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

  const headerHidden = hidden && !mobileMenuOpen;

  const navLinks = [
    { label: "Home", href: "/", activeMatch: "/" },
    { label: "Cards", href: "/cards", activeMatch: "/cards" },
    { label: "NFC", href: "/nfc", activeMatch: "/nfc" },
    { label: "How It Works", href: "/#story", activeMatch: null },
  ];

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full bg-nexus-bg/95 supports-[backdrop-filter]:bg-nexus-bg/85 backdrop-blur-md border-b border-nexus-border transition-[transform,opacity] duration-[250ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
          headerHidden ? "-translate-y-full opacity-0" : "translate-y-0 opacity-100"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 h-20 flex items-center justify-between">
          {/* Left: Geometric SVG Logo + NEXUS CARDS */}
          <Link
            href="/"
            aria-label="NexusCards Home"
            className="flex items-center gap-2.5 select-none"
          >
            <svg
              width="24"
              height="18"
              viewBox="0 0 24 18"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <rect
                x="1"
                y="1"
                width="22"
                height="16"
                rx="3"
                stroke="#1E1D1B"
                strokeWidth="1.6"
              />
              <path
                d="M14.5 6.5a3.5 3.5 0 0 1 0 5"
                stroke="#B8502D"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <path
                d="M17 4.5a6.5 6.5 0 0 1 0 9"
                stroke="#B8502D"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <circle cx="7" cy="9" r="1.5" fill="#1E1D1B" />
            </svg>
            <span className="flex items-center">
              <span className="text-base sm:text-lg font-bold tracking-[0.16em] text-[#1E1D1B]">
                NEXUS
              </span>
              <span className="ml-1 text-base sm:text-lg font-light tracking-[0.22em] text-[#736E66]">
                CARDS
              </span>
            </span>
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
            {!hideTopbarSearch && (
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
            )}

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="p-2.5 rounded-full text-nexus-navy hover:bg-nexus-navy/5 transition-colors relative group"
              aria-label="Shopping bag"
            >
              <ShoppingBag className="w-4 h-4 text-nexus-muted group-hover:text-nexus-navy transition-colors" />
              <AnimatePresence mode="popLayout">
                {cartCount > 0 && (
                  <motion.span
                    key={cartCount}
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.6, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 450, damping: 22 }}
                    className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-nexus-red text-white text-[10px] font-mono font-medium tabular-nums flex items-center justify-center border border-nexus-bg shadow-nx-xs"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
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
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.18, ease: [0.2, 0.8, 0.2, 1] }}
            className="md:hidden fixed inset-x-0 top-20 z-40 bg-nexus-bg border-b border-nexus-border shadow-nx-lg p-6"
          >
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
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
