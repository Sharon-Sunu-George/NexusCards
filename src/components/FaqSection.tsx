"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";

const FAQ_ITEMS = [
  {
    id: "subscription",
    question: "Is there any recurring or hidden fee?",
    answer:
      "No—every NexusCard is a one-time custom print or metal engraving purchase with zero ongoing fees.",
  },
  {
    id: "materials",
    question: "What materials and finishes do you offer?",
    answer:
      "We craft cards in 0.84mm matte recycled polymer, 304 brushed stainless steel, anodized aluminum, solid brass, and Grade-5 titanium.",
  },
  {
    id: "customization",
    question: "Can I customize names and roles for my whole team?",
    answer:
      "Yes—with our Studio Team Pack, each card is individually personalized with each team member's name, title, and contact details.",
  },
  {
    id: "shipping",
    question: "How quickly does my order ship?",
    answer:
      "Custom-engraved and standard printed cards ship within 48 hours with tracked delivery.",
  },
];

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>("subscription");

  return (
    <section className="border-b border-nexus-border bg-nexus-bg py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-6 sm:px-8 lg:px-12">
        <div className="mb-10">
          <p className="mb-2 font-mono text-xs uppercase tracking-widest text-nexus-red">
            04 — Questions
          </p>
          <h2 className="nx-display text-3xl font-medium tracking-tight text-nexus-navy sm:text-4xl">
            Everything you need to know.
          </h2>
        </div>

        <div className="divide-y divide-[#1E1D1B]/10 border-y border-[#1E1D1B]/10">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-nexus-red">
                      0{idx + 1}
                    </span>
                    <span className="text-[15px] font-medium text-[#1E1D1B] sm:text-base">
                      {item.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#736E66] transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[#B8502D]" : ""
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 pl-7 text-[15px] leading-relaxed text-[#736E66]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
