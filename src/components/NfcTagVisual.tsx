import React from "react";
import { NfcFormFactor } from "@/data/products";

interface NfcTagVisualProps {
  size?: "sm" | "md" | "lg";
  formFactor?: NfcFormFactor;
  finish?: string;
  className?: string;
}

export const NfcTagVisual: React.FC<NfcTagVisualProps> = ({
  size = "md",
  formFactor = "disc",
  finish = "Obsidian Matte",
  className = "",
}) => {
  const sizeMap = {
    sm: "w-28 h-28",
    md: "w-36 h-36",
    lg: "w-48 h-48",
  }[size];

  const getFinishPalette = () => {
    switch (finish) {
      case "Chalk Ivory":
        return {
          body: "from-[#F7F4ED] via-[#EAE6DD] to-[#D8D3C7]",
          inner: "bg-[#F2EFE8] border-black/10",
          border: "border-black/15",
          text: "text-nexus-navy",
          sub: "text-nexus-muted",
          wave: "text-nexus-red",
        };
      case "Midnight Navy":
        return {
          body: "from-[#122038] via-[#182B49] to-[#233c63]",
          inner: "bg-[#152540] border-white/10",
          border: "border-white/20",
          text: "text-white",
          sub: "text-slate-300",
          wave: "text-nexus-red",
        };
      case "Signal Crimson":
        return {
          body: "from-[#7a1e1c] via-[#a32926] to-[#c43430]",
          inner: "bg-[#8f2421] border-white/10",
          border: "border-white/20",
          text: "text-white",
          sub: "text-red-100",
          wave: "text-white",
        };
      case "Brushed Silver":
        return {
          body: "from-[#63676e] via-[#838891] to-[#a2a7b0]",
          inner: "bg-[#727780] border-white/15",
          border: "border-white/30",
          text: "text-white",
          sub: "text-zinc-200",
          wave: "text-nexus-navy",
        };
      case "Obsidian Matte":
      default:
        return {
          body: "from-[#141517] via-[#212328] to-[#2c2f37]",
          inner: "bg-[#18191c] border-black/40",
          border: "border-white/20",
          text: "text-white",
          sub: "text-zinc-400",
          wave: "text-nexus-red",
        };
    }
  };

  const palette = getFinishPalette();

  const renderWave = (waveClass = "w-5 h-5") => (
    <svg
      className={`${waveClass} ${palette.wave}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <path d="M8.5 16.5a5 5 0 0 1 0-9" />
      <path d="M12 19a8.5 8.5 0 0 1 0-14" />
      <path d="M15.5 21.5a12 12 0 0 1 0-19" />
    </svg>
  );

  if (formFactor === "stand") {
    return (
      <div className={`relative flex flex-col items-center justify-center select-none ${className}`}>
        <div
          className={`relative w-32 h-36 rounded-xl bg-gradient-to-tr ${palette.body} border ${palette.border} p-4 flex flex-col items-center justify-between shadow-xl`}
        >
          <div className="w-2 h-2 rounded-full bg-nexus-red self-end" />
          <div className="flex flex-col items-center text-center">
            {renderWave("w-6 h-6 mb-2")}
            <span className={`text-[10px] tracking-[0.2em] font-semibold uppercase ${palette.text}`}>
              NEXUS
            </span>
            <span className={`text-[8px] font-mono tracking-widest uppercase mt-0.5 ${palette.sub}`}>
              DESK STAND
            </span>
          </div>
          <div className="w-10 h-[2px] bg-current opacity-20 rounded-full" />
        </div>
        <div className="w-36 h-3 rounded-b-lg bg-nexus-charcoal/80 border-t border-white/10 shadow-md" />
      </div>
    );
  }

  if (formFactor === "band") {
    return (
      <div className={`relative flex items-center justify-center select-none ${className}`}>
        <div
          className={`relative w-44 h-16 rounded-full bg-gradient-to-r ${palette.body} border ${palette.border} px-5 flex items-center justify-between shadow-xl`}
        >
          <div className="flex items-center gap-2.5">
            {renderWave("w-5 h-5")}
            <div className="flex flex-col">
              <span className={`text-[10px] tracking-[0.2em] font-semibold uppercase ${palette.text}`}>
                NEXUS
              </span>
              <span className={`text-[8px] font-mono tracking-widest uppercase ${palette.sub}`}>
                WEARABLE
              </span>
            </div>
          </div>
          <span className="w-2 h-2 rounded-full bg-nexus-red" />
        </div>
      </div>
    );
  }

  if (formFactor === "kit") {
    return (
      <div className={`relative flex items-center justify-center select-none ${className}`}>
        <div className="relative flex items-center gap-3">
          <div
            className={`w-24 h-24 rounded-full bg-gradient-to-tr ${palette.body} border ${palette.border} flex flex-col items-center justify-center shadow-lg`}
          >
            {renderWave("w-5 h-5 mb-1")}
            <span className={`text-[9px] font-mono tracking-widest uppercase ${palette.text}`}>
              TAG 01
            </span>
          </div>
          <div
            className={`w-24 h-28 rounded-xl bg-gradient-to-tr ${palette.body} border ${palette.border} flex flex-col items-center justify-center shadow-xl -ml-6`}
          >
            {renderWave("w-5 h-5 mb-1")}
            <span className={`text-[9px] font-mono tracking-widest uppercase ${palette.text}`}>
              STUDIO KIT
            </span>
          </div>
        </div>
      </div>
    );
  }

  // Default: "disc" with preserved concentric radio pulse animation
  return (
    <div className={`relative flex items-center justify-center select-none ${className}`}>
      {/* Outer subtle wireless radio pulses */}
      <div
        className="absolute inset-0 rounded-full border border-nexus-red/20 animate-ping opacity-30"
        style={{ animationDuration: "3s" }}
      />
      <div className="absolute -inset-4 rounded-full border border-[#182B49]/10" />
      <div className="absolute -inset-8 rounded-full border border-[#182B49]/[0.05]" />

      {/* Main puck body */}
      <div
        className={`relative ${sizeMap} rounded-full bg-gradient-to-tr ${palette.body} border ${palette.border} p-2 shadow-xl flex items-center justify-center`}
      >
        <div className="absolute inset-1 rounded-full border border-white/10 pointer-events-none" />

        <div
          className={`w-full h-full rounded-full ${palette.inner} border flex flex-col items-center justify-center text-center p-3 relative overflow-hidden`}
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/15 via-transparent to-transparent pointer-events-none" />
          {renderWave("w-6 h-6 mb-1.5")}
          <div className={`text-[10px] tracking-[0.2em] font-semibold uppercase ${palette.text}`}>
            NEXUS
          </div>
          <div className={`text-[8px] font-mono tracking-widest uppercase mt-0.5 ${palette.sub}`}>
            SMART TAG
          </div>
        </div>
      </div>
    </div>
  );
};
