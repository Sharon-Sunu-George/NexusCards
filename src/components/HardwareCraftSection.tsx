"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { QrCode, Wifi } from "lucide-react";

interface CraftChapter {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  spec: string;
}

const CHAPTERS: CraftChapter[] = [
  {
    id: "exterior",
    eyebrow: "01 / PRECISION EXTERIOR",
    title: "Brushed metal & matte polymer.",
    description:
      "Machined to ISO/IEC 7810 ID-1 pocket proportions with chamfered edges and a fingerprint-resistant satin finish.",
    spec: "85.6 × 54.0 mm · Chamfered Edge",
  },
  {
    id: "core",
    eyebrow: "02 / NTAG216 13.56MHZ CORE",
    title: "Tuned copper induction coil.",
    description:
      "An internal 13.56MHz antenna paired with anti-metal ferrite shielding delivers instant sub-second reads on iPhone and Android.",
    spec: "888 Bytes · Anti-Metal Shielding",
  },
  {
    id: "fallback",
    eyebrow: "03 / LASER-ETCHED QR FALLBACK",
    title: "Permanent optical backup.",
    description:
      "Every card carries a high-contrast laser-etched QR code on the reverse face—zero ink wear, zero app required.",
    spec: "Optical Backup · iOS & Android",
  },
];

export const HardwareCraftSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeChapter, setActiveChapter] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest < 0.36) {
      setActiveChapter(0);
    } else if (latest < 0.72) {
      setActiveChapter(1);
    } else {
      setActiveChapter(2);
    }
  });

  const isExploded = activeChapter === 1;
  const isBackView = activeChapter === 2;

  return (
    <section
      ref={containerRef}
      className="border-b border-nexus-border bg-nexus-bg py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mb-12 max-w-2xl md:mb-16">
          <p className="mb-2 font-mono text-xs uppercase tracking-widest text-nexus-red">
            01B — Hardware Architecture
          </p>
          <h2 className="nx-display text-3xl font-medium tracking-tight text-nexus-navy sm:text-4xl">
            Three layers engineered for one tap.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-12">
          {/* Left Column: 3 Editorial Chapters */}
          <div className="space-y-8 md:col-span-5 md:space-y-24 md:py-8">
            {CHAPTERS.map((chapter, index) => {
              const isActive = activeChapter === index;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => setActiveChapter(index)}
                  className={`block w-full border-l-2 pl-5 text-left transition-all duration-300 ${
                    isActive
                      ? "border-[#B8502D] opacity-100"
                      : "border-[#1E1D1B]/12 opacity-60 hover:opacity-90"
                  }`}
                >
                  <p className="font-mono text-xs uppercase tracking-widest text-[#B8502D]">
                    {chapter.eyebrow}
                  </p>
                  <h3 className="mt-2 text-xl font-medium tracking-tight text-[#1E1D1B] sm:text-2xl">
                    {chapter.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#3B3834]/85">
                    {chapter.description}
                  </p>
                  <p className="mt-3 font-mono text-[11px] text-[#736E66]">
                    {chapter.spec}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right Column: Sticky Stone Studio Stage */}
          <div className="md:col-span-7">
            <div className="md:sticky md:top-28">
              <div className="relative flex min-h-[300px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#1E1D1B]/10 bg-[#EFECE6] p-6 sm:min-h-[420px] sm:p-10">
                {/* Full-proportion horizontal card container */}
                <div
                  className="relative w-full max-w-[380px] aspect-[1.586/1]"
                  style={{ perspective: 1200 }}
                >
                  {/* Layer 3: Laser-Etched QR Backplate */}
                  <motion.div
                    animate={{
                      y: isExploded ? 26 : isBackView ? 0 : 8,
                      scale: isExploded ? 0.94 : isBackView ? 1 : 0.96,
                      opacity: isExploded ? 0.95 : isBackView ? 1 : 0.45,
                      zIndex: isBackView ? 30 : 10,
                    }}
                    transition={{ type: "spring", stiffness: 240, damping: 24 }}
                    className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-xl border border-white/15 bg-[#1E1D1B] p-5 text-[#F9F7F2] shadow-nx-md"
                  >
                    <div className="pointer-events-none absolute inset-[6px] rounded-[9px] border border-white/10" />
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F9F7F2]/60">
                        LASER-ETCHED QR FALLBACK
                      </span>
                      <Wifi className="h-4 w-4 rotate-90 text-[#B8502D]" />
                    </div>
                    <div className="relative z-10 flex items-end justify-between">
                      <span className="font-mono text-xs text-[#F9F7F2]/80">
                        nexuscards.co/profile
                      </span>
                      <div className="rounded-md border border-white/15 bg-white/[0.06] p-2">
                        <QrCode className="h-9 w-9 text-[#F9F7F2]" strokeWidth={1.5} />
                      </div>
                    </div>
                  </motion.div>

                  {/* Layer 2: Copper Induction Coil & NTAG216 Core */}
                  <motion.div
                    animate={{
                      y: isExploded ? 0 : 4,
                      scale: isExploded ? 0.98 : 0.96,
                      opacity: isExploded ? 1 : 0,
                      zIndex: 20,
                    }}
                    transition={{ type: "spring", stiffness: 240, damping: 24 }}
                    className="pointer-events-none absolute inset-0 flex items-center justify-between overflow-hidden rounded-xl border border-[#B8502D]/50 bg-[#2E2A27]/95 p-5 text-[#F9F7F2] shadow-nx-md"
                  >
                    <div className="pointer-events-none absolute inset-3 rounded-lg border-2 border-dashed border-[#B8502D]/60" />
                    <div className="relative z-10 flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#B8502D]/60 bg-[#B8502D]/15">
                        <Wifi className="h-5 w-5 rotate-90 text-[#B8502D]" />
                      </div>
                      <div>
                        <div className="font-mono text-[11px] uppercase tracking-widest text-[#F9F7F2]">
                          NTAG216 Core
                        </div>
                        <div className="font-mono text-[10px] text-[#F9F7F2]/65">
                          13.56MHz · Ferrite Shield
                        </div>
                      </div>
                    </div>
                    <span className="relative z-10 rounded-full border border-[#B8502D]/40 bg-[#B8502D]/15 px-2.5 py-0.5 font-mono text-[10px] text-[#F9F7F2]">
                      888B
                    </span>
                  </motion.div>

                  {/* Layer 1: Brushed Metal / Matte Faceplate */}
                  <motion.div
                    animate={{
                      y: isExploded ? -28 : 0,
                      scale: isExploded ? 0.96 : 1,
                      opacity: isBackView ? 0 : 1,
                      zIndex: isBackView ? 5 : 30,
                    }}
                    transition={{ type: "spring", stiffness: 240, damping: 24 }}
                    className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-xl border border-white/20 bg-gradient-to-tr from-[#141517] via-[#1E1D1B] to-[#2C2F36] p-5 text-[#F9F7F2] shadow-nx-lg"
                  >
                    <div className="pointer-events-none absolute inset-[6px] rounded-[9px] border border-white/10" />
                    <div className="relative z-10 flex items-start justify-between">
                      <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#F9F7F2]">
                        NEXUS
                      </span>
                      <Wifi className="h-4 w-4 rotate-90 text-[#B8502D]" />
                    </div>
                    <div className="relative z-10 flex items-end justify-between">
                      <div>
                        <div className="text-xs font-medium text-[#F9F7F2]">
                          Precision Exterior
                        </div>
                        <div className="font-mono text-[10px] text-[#F9F7F2]/55">
                          Brushed Metal / Matte Polymer
                        </div>
                      </div>
                      <span className="h-2 w-2 rounded-full bg-[#B8502D]" />
                    </div>
                  </motion.div>
                </div>

                {/* Stage Caption */}
                <div className="mt-8 flex w-full max-w-[380px] items-center justify-between font-mono text-[11px] text-[#736E66]">
                  <span>{CHAPTERS[activeChapter].eyebrow}</span>
                  <span>{activeChapter + 1} / 3</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
