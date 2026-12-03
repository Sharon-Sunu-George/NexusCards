"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { QRCodeSVG } from "qrcode.react";
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  QrCode,
  Smartphone,
  Wifi,
  X,
} from "lucide-react";

type DemoPersonaKey = "founder" | "studio" | "retail";

const DEMO_PERSONAS: Record<
  DemoPersonaKey,
  {
    label: string;
    name: string;
    role: string;
    company: string;
    location: string;
    bio: string;
    primaryAction: string;
    links: { title: string; subtitle: string }[];
    badge: string;
    profileUrl: string;
  }
> = {
  founder: {
    label: "Founder",
    name: "Elena Vance",
    role: "Managing Partner",
    company: "Northline Ventures",
    location: "San Francisco, CA",
    bio: "Seed & Series A hardware, climate, and industrial software.",
    primaryAction: "Save Contact (.vcf)",
    links: [
      { title: "Book 15-min Intro", subtitle: "cal.com/elena-vance" },
      { title: "Investment Thesis", subtitle: "northline.vc/thesis" },
      { title: "LinkedIn", subtitle: "in/elenavance" },
    ],
    badge: "Brushed Steel Card",
    profileUrl: "https://nexuscards.co/elena-vance",
  },
  studio: {
    label: "Studio",
    name: "Kuroda Industrial",
    role: "Product & Brand Design",
    company: "Tokyo / London",
    location: "Shibuya-ku, Tokyo",
    bio: "Physical-digital objects, packaging systems, and spatial identity.",
    primaryAction: "Save Studio Card",
    links: [
      { title: "2026 Selected Works", subtitle: "kuroda.studio/work" },
      { title: "Start a Project", subtitle: "hello@kuroda.studio" },
      { title: "Instagram", subtitle: "@kuroda.industrial" },
    ],
    badge: "Monolith Matte Card",
    profileUrl: "https://nexuscards.co/kuroda",
  },
  retail: {
    label: "Team",
    name: "Atelier Roast",
    role: "Guest Experience",
    company: "Specialty Coffee Bar",
    location: "Portland, OR",
    bio: "Tap for instant guest Wi-Fi, seasonal menu, or studio directory.",
    primaryAction: "Save Contact (.vcf)",
    links: [
      { title: "Seasonal Menu", subtitle: "atelierroast.com/menu" },
      { title: "Order Beans Online", subtitle: "Free local delivery" },
      { title: "Instagram", subtitle: "@atelierroast" },
    ],
    badge: "Studio Smart Disc",
    profileUrl: "https://nexuscards.co/atelier-roast",
  },
};

export const TapDemoSection: React.FC = () => {
  const [activePersona, setActivePersona] = useState<DemoPersonaKey>("founder");
  const [savedFeedback, setSavedFeedback] = useState(false);
  const [showQr, setShowQr] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const persona = DEMO_PERSONAS[activePersona];

  const handlePrimaryClick = () => {
    setSavedFeedback(true);
    setTimeout(() => setSavedFeedback(false), 1800);
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(persona.profileUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section id="story" className="bg-nexus-navy py-20 text-nexus-bg md:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        {/* 2-Column Layout: Story/Steps + Enlarged Live Phone Preview */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          {/* Left 5 cols: Story & 3 Steps */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="mb-2 font-mono text-xs uppercase tracking-widest text-nexus-red">
                02 — How It Works
              </p>
              <h2 className="nx-display text-3xl font-medium tracking-tight text-nexus-bg sm:text-4xl">
                One tap opens your live profile.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-nexus-bg/75">
                Built for native iPhone and Android browsers with a laser-etched
                QR fallback—no app download required.
              </p>
            </div>

            <div className="space-y-4 border-t border-white/15 pt-6">
              <div>
                <div className="font-mono text-xs text-nexus-red">01 / Tap</div>
                <p className="mt-0.5 text-xs leading-relaxed text-nexus-bg/80">
                  Hold the card or tag near the top of an iPhone or back of an
                  Android.
                </p>
              </div>
              <div>
                <div className="font-mono text-xs text-nexus-red">02 / Save</div>
                <p className="mt-0.5 text-xs leading-relaxed text-nexus-bg/80">
                  Recipients save your vCard, portfolio links, or team contact
                  in one click.
                </p>
              </div>
              <div>
                <div className="font-mono text-xs text-nexus-red">03 / Update</div>
                <p className="mt-0.5 text-xs leading-relaxed text-nexus-bg/80">
                  Edit titles or links anytime without reprinting physical
                  cards.
                </p>
              </div>
            </div>
          </div>

          {/* Right 7 cols: Enlarged Interactive Phone Preview */}
          <div className="lg:col-span-7">
            <div className="mx-auto max-w-[440px]">
            <div className="mb-4 flex items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 text-xs font-medium text-nexus-bg">
                <Smartphone className="h-3.5 w-3.5 text-nexus-red" />
                Live Preview
              </span>
              <div className="flex items-center gap-1 rounded-full border border-white/15 bg-white/10 p-1">
                {(Object.keys(DEMO_PERSONAS) as DemoPersonaKey[]).map((key) => {
                  const isSelected = activePersona === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => {
                        setActivePersona(key);
                        setSavedFeedback(false);
                        setCopiedLink(false);
                      }}
                      className={`relative rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
                        isSelected
                          ? "text-white"
                          : "text-nexus-bg/75 hover:text-white"
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="tap-demo-persona-pill"
                          transition={{ type: "spring", stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-nexus-red"
                        />
                      )}
                      <span className="relative z-10">{DEMO_PERSONAS[key].label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-[24px] border-[5px] border-nexus-navy bg-white p-4 shadow-nx-md overflow-hidden">
              <div className="mb-3 flex items-center justify-between gap-2 rounded-nx-sm bg-nexus-bg px-3 py-1.5 text-[11px] text-nexus-navy">
                <span className="flex items-center gap-1.5 font-medium truncate">
                  <Wifi className="h-3 w-3 shrink-0 rotate-90 text-nexus-red" />
                  <span className="truncate">{persona.badge}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setShowQr((prev) => !prev)}
                  aria-expanded={showQr}
                  className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#E2DDD5] bg-white px-2.5 py-0.5 text-[10px] font-mono font-medium text-[#1E1D1B] transition-colors hover:border-[#1E1D1B]"
                >
                  {showQr ? (
                    <>
                      <X className="h-3 w-3 text-[#B8502D]" />
                      <span>Hide QR</span>
                    </>
                  ) : (
                    <>
                      <QrCode className="h-3 w-3 text-[#B8502D]" />
                      <span>Show QR</span>
                    </>
                  )}
                </button>
              </div>

              <AnimatePresence initial={false}>
                {showQr && (
                  <motion.div
                    initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                    animate={{ opacity: 1, height: "auto", marginBottom: 12 }}
                    exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    className="overflow-hidden"
                  >
                    <div className="flex flex-col items-center rounded-nx border border-[#E2DDD5] bg-[#F9F7F2] p-4 text-center">
                      <div className="rounded-lg border border-[#E2DDD5] bg-white p-2.5 shadow-nx-xs">
                        <QRCodeSVG
                          value={persona.profileUrl}
                          size={112}
                          bgColor="#FFFFFF"
                          fgColor="#1E1D1B"
                          level="M"
                        />
                      </div>
                      <p className="mt-2.5 font-mono text-[10px] text-[#736E66] truncate max-w-full">
                        {persona.profileUrl.replace("https://", "")}
                      </p>
                      <button
                        type="button"
                        onClick={handleCopyLink}
                        className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#E2DDD5] bg-white px-3 py-1 text-[11px] font-medium text-[#1E1D1B] transition-colors hover:border-[#1E1D1B]"
                      >
                        {copiedLink ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-700" />
                            <span>Copied ✓</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3 text-[#736E66]" />
                            <span>Copy Link</span>
                          </>
                        )}
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activePersona}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
                >
                  <div className="border-b border-nexus-border pb-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-base font-semibold tracking-tight text-nexus-navy">
                          {persona.name}
                        </h3>
                        <p className="text-xs font-medium text-nexus-red">
                          {persona.role}
                        </p>
                        <p className="mt-0.5 text-[11px] text-nexus-muted">
                          {persona.company} • {persona.location}
                        </p>
                      </div>
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-nexus-navy text-[11px] font-semibold text-white">
                        {persona.name
                          .split(" ")
                          .map((n) => n[0])
                          .slice(0, 2)
                          .join("")}
                      </div>
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-nexus-charcoal/80">
                      {persona.bio}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handlePrimaryClick}
                    className={`mt-3 flex w-full items-center justify-center gap-2 rounded-nx-sm py-2 text-xs font-semibold transition-colors ${
                      savedFeedback
                        ? "bg-emerald-700 text-white"
                        : "bg-nexus-navy text-white hover:bg-nexus-navy-deep"
                    }`}
                  >
                    {savedFeedback ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Contact Ready to Save</span>
                      </>
                    ) : (
                      <>
                        <Download className="h-3.5 w-3.5" />
                        <span>{persona.primaryAction}</span>
                      </>
                    )}
                  </button>

                  <div className="mt-2.5 space-y-1.5">
                    {persona.links.map((link) => (
                      <div
                        key={link.title}
                        className="flex items-center justify-between rounded-nx-sm border border-nexus-border bg-nexus-bg/60 px-3 py-2"
                      >
                        <div>
                          <div className="text-xs font-medium text-nexus-navy">
                            {link.title}
                          </div>
                          <div className="font-mono text-[10px] text-nexus-muted">
                            {link.subtitle}
                          </div>
                        </div>
                        <ExternalLink className="h-3 w-3 text-nexus-muted" />
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
