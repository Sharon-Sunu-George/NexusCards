"use client";

import React, { useState } from "react";
import { QrCode, RefreshCw, Smartphone, Wifi, Zap } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import CardFlip from "@/components/kokonutui/card-flip";
import TopoBackground from "@/components/kokonutui/topo-background";
import SlideTextButton from "@/components/kokonutui/slide-text-button";

const HEADLINE_WORDS = ["Physical", "cards", "and", "NFC,", "built", "for"];

const MARQUEE_ITEMS = [
  "Space Black",
  "Brushed Silver",
  "Midnight Navy",
  "Obsidian Matte",
  "NFC Discs",
];

export const Hero: React.FC = () => {
  const [sheen, setSheen] = useState({ x: 50, y: 30, active: false });
  const tiltXRaw = useMotionValue(0);
  const tiltYRaw = useMotionValue(0);
  const tiltX = useSpring(tiltXRaw, { stiffness: 220, damping: 24 });
  const tiltY = useSpring(tiltYRaw, { stiffness: 220, damping: 24 });
  const rotateX = useTransform(tiltY, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(tiltX, [-0.5, 0.5], [-8, 8]);

  const handleStageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    tiltXRaw.set(nx - 0.5);
    tiltYRaw.set(ny - 0.5);
    setSheen({
      x: nx * 100,
      y: ny * 100,
      active: true,
    });
  };

  const handleStageLeave = () => {
    tiltXRaw.set(0);
    tiltYRaw.set(0);
    setSheen((s) => ({ ...s, active: false }));
  };

  return (
    <>
      <section
        id="hero"
        className="flex min-h-[calc(100svh-5rem-2.5rem)] flex-col justify-between bg-nexus-bg pt-6 pb-5 sm:pt-8 sm:pb-6 lg:pt-8"
      >
        <div className="mx-auto my-auto w-full max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left 5 cols: Larger Editorial Headline & CTAs */}
            <div className="nx-scroll-headline lg:col-span-5">
              <p className="mb-3 font-mono text-xs uppercase tracking-widest text-nexus-red">
                Business Cards &amp; NFC Hardware
              </p>

              <h1 className="nx-display text-[clamp(2.25rem,4vw,3.75rem)] font-medium leading-[1.04] tracking-[-0.035em] text-nexus-navy">
                {HEADLINE_WORDS.map((word, idx) => (
                  <React.Fragment key={word}>
                    <span
                      className="nx-word-in"
                      style={{ animationDelay: `${idx * 55}ms` }}
                    >
                      {word}
                    </span>{" "}
                  </React.Fragment>
                ))}
                <span className="relative inline-block whitespace-nowrap text-nexus-red">
                  <span
                    className="nx-word-in"
                    style={{ animationDelay: `${HEADLINE_WORDS.length * 55}ms` }}
                  >
                    one-tap sharing.
                  </span>
                  <span
                    aria-hidden="true"
                    className="nx-underline-draw absolute -bottom-1 left-0 h-[2px] w-full bg-nexus-red"
                  />
                </span>
              </h1>

              <div className="nx-fade-up">
                <p className="mt-5 max-w-md text-base leading-relaxed text-nexus-charcoal/80">
                  Hand over brushed metal or matte polymer. One tap opens your
                  contact card, portfolio, or studio links on iOS and Android.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <SlideTextButton
                    href="/cards"
                    text="Shop Business Cards"
                    hoverText="Shop Business Cards →"
                    animateIn={false}
                    className="h-11 rounded-nx bg-[#B8502D] px-6 text-xs font-medium uppercase tracking-[0.08em] text-[#F9F7F2] hover:bg-[#9B4123] md:min-w-0"
                  />
                  <SlideTextButton
                    href="/nfc"
                    text="Explore NFC Chips"
                    hoverText="Explore NFC Chips →"
                    variant="ghost"
                    animateIn={false}
                    className="h-11 rounded-nx border border-[#1E1D1B] bg-transparent px-6 text-xs font-medium uppercase tracking-[0.08em] text-[#1E1D1B] hover:bg-[#1E1D1B] hover:text-[#F9F7F2] md:min-w-0"
                  />
                </div>
              </div>
            </div>

            {/* Right 7 cols: Stone Architectural Stage + CardFlip */}
            <div className="lg:col-span-7 lg:pl-4">
              <div
                onMouseMove={handleStageMove}
                onMouseLeave={handleStageLeave}
                style={{ perspective: 1000 }}
                className="relative ml-auto flex w-full max-w-[560px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-[rgba(30,29,27,0.08)] bg-[#EFECE6] p-6 sm:p-10 lg:p-12"
              >
                <TopoBackground
                  className="pointer-events-none absolute inset-0 opacity-[0.22]"
                  speed={0.12}
                  interval={14}
                  interactive={false}
                >
                  {null}
                </TopoBackground>

                <motion.div
                  style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                  className="relative z-10 w-full max-w-[420px]"
                >
                <CardFlip
                  axis="y"
                  defaultFlipped={false}
                  className="aspect-[1.586/1] w-full max-w-[420px]"
                  front={
                    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-white/15 bg-[#1E1D1B] p-6 text-[#F9F7F2] shadow-sm">
                      {/* Inset hairline border & cursor-reactive matte sheen */}
                      <div className="pointer-events-none absolute inset-[6px] rounded-[9px] border border-white/10" />
                      <div
                        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                        style={{
                          opacity: sheen.active ? 1 : 0.35,
                          background: `radial-gradient(circle at ${sheen.x}% ${sheen.y}%, rgba(255,255,255,0.12), transparent 55%)`,
                        }}
                      />

                      <div className="relative z-10 flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          {/* Brushed metallic hardware chip */}
                          <div className="grid h-7 w-9 grid-cols-2 grid-rows-3 gap-[1px] rounded-[4px] border border-white/25 bg-gradient-to-br from-zinc-300/80 to-zinc-500/80 p-[2px]">
                            <div className="border border-black/20" />
                            <div className="border border-black/20" />
                            <div className="border border-black/20" />
                            <div className="border border-black/20" />
                            <div className="border border-black/20" />
                            <div className="border border-black/20" />
                          </div>
                          <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#F9F7F2]">
                            NEXUS
                          </span>
                        </div>
                        <Wifi className="h-5 w-5 rotate-90 text-[#B8502D]" />
                      </div>

                      <div className="relative z-10 flex items-end justify-between gap-2">
                        <div>
                          <div className="text-xs font-medium tracking-wide text-[#F9F7F2]">
                            Elena Vance
                          </div>
                          <div className="text-[10px] tracking-wider text-[#F9F7F2]/60">
                            Managing Partner
                          </div>
                        </div>
                        <span className="font-mono text-[9px] uppercase tracking-widest text-[#F9F7F2]/45">
                          NTAG216 · STAINLESS / MATTE
                        </span>
                      </div>
                    </div>
                  }
                  back={
                    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-white/15 bg-[#1E1D1B] p-6 text-[#F9F7F2] shadow-sm">
                      <div className="pointer-events-none absolute inset-[6px] rounded-[9px] border border-white/10" />

                      <div className="relative z-10 flex items-center justify-between">
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F9F7F2]/55">
                          TAP OR SCAN TO CONNECT
                        </span>
                        <Wifi className="h-4 w-4 rotate-90 text-[#B8502D]" />
                      </div>

                      <div className="relative z-10 flex items-end justify-between">
                        <span className="font-mono text-xs tracking-wide text-[#F9F7F2]/80">
                          nexuscards.co/elena
                        </span>
                        <div className="rounded-md border border-white/15 bg-white/[0.06] p-2">
                          <QrCode className="h-10 w-10 text-[#F9F7F2]/85" strokeWidth={1.5} />
                        </div>
                      </div>
                    </div>
                  }
                />
                </motion.div>

                <p className="relative z-10 mt-5 text-center font-mono text-[11px] text-[#736E66]">
                  Click or drag card to flip · Physical &amp; Digital Preview
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Readable 3-Column Benefits Strip */}
        <div className="mx-auto mt-6 w-full max-w-7xl border-t border-nexus-border px-6 pt-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-3 text-sm text-nexus-charcoal sm:grid-cols-3 sm:gap-6">
            <div className="flex items-center gap-2">
              <Smartphone className="h-4 w-4 shrink-0 text-nexus-red" />
              <span>Works on iPhone &amp; Android</span>
            </div>
            <div className="flex items-center gap-2 sm:justify-center">
              <Zap className="h-4 w-4 shrink-0 text-nexus-red" />
              <span>No app needed</span>
            </div>
            <div className="flex items-center gap-2 sm:justify-end">
              <RefreshCw className="h-4 w-4 shrink-0 text-nexus-red" />
              <span>Update links anytime</span>
            </div>
          </div>
        </div>
      </section>

      {/* Thin Charcoal Marquee Band */}
      <div className="nx-marquee-wrap overflow-hidden bg-nexus-navy py-2.5 text-nexus-bg">
        <div className="nx-marquee-track">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              aria-hidden={dup === 1}
              className="flex shrink-0 items-center gap-6 pr-6 font-mono text-xs uppercase tracking-widest"
            >
              {MARQUEE_ITEMS.map((item) => (
                <React.Fragment key={`${dup}-${item}`}>
                  <span>{item}</span>
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-nexus-red"
                  />
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
};
