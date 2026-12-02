"use client";

import React from "react";
import { CardVisual } from "./CardVisual";

export const StorytellingSection: React.FC = () => {
  const principles = [
    {
      num: "01",
      title: "Thoughtful Design",
      desc: "Products presented with attention to form and detail.",
    },
    {
      num: "02",
      title: "Modern Connectivity",
      desc: "Exploring the possibilities of NFC technology.",
    },
    {
      num: "03",
      title: "Everyday Utility",
      desc: "Technology designed to have a practical place in everyday life.",
    },
  ];

  return (
    <section id="story" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        {/* Editorial Heading Block */}
        <div className="mb-12 max-w-2xl md:mb-16">
          <div className="mb-3 inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-nexus-red" />
            <span className="nx-eyebrow">Design</span>
          </div>
          <h2 className="nx-display mb-4 text-3xl font-medium text-nexus-navy sm:text-4xl lg:text-5xl">
            More than just a card.
          </h2>
          <p className="max-w-xl text-base font-normal leading-relaxed text-nexus-navy/75 text-pretty sm:text-lg">
            Thoughtful design meets modern connectivity. Discover products that
            bring together physical identity and digital interaction.
          </p>
        </div>

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-16">
          {/* Left: navy product study with red ring */}
          <div className="relative flex min-h-[420px] items-center justify-center overflow-hidden rounded-[32px] bg-nexus-navy p-6 shadow-nx-md sm:p-10 lg:col-span-7">
            <div className="pointer-events-none absolute h-[300px] w-[300px] rounded-full border-[20px] border-nexus-red sm:h-[440px] sm:w-[440px] sm:border-[24px]" />
            <div className="relative z-10 w-full max-w-[320px] -rotate-1 transform transition-transform duration-700 hover:rotate-0 sm:max-w-[360px]">
              <CardVisual
                finish="Brushed Silver"
                size="hero"
                elevation="high"
              />
            </div>
          </div>

          {/* Right: open principles list */}
          <div className="lg:col-span-5">
            <div className="divide-y divide-nexus-soft">
              {principles.map((item) => (
                <div
                  key={item.num}
                  className="flex gap-5 py-7 first:pt-0 last:pb-0"
                >
                  <span className="font-mono text-sm font-medium tabular-nums text-nexus-red">
                    {item.num}
                  </span>
                  <div>
                    <h3 className="mb-2 text-lg font-medium tracking-tight text-nexus-navy sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-nexus-navy/70">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
