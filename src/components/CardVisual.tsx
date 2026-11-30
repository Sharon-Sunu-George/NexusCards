import React from "react";

interface CardVisualProps {
  finish?: string;
  size?: "sm" | "md" | "lg" | "hero";
  interactive?: boolean;
  elevation?: "subtle" | "high";
  className?: string;
}

export const CardVisual: React.FC<CardVisualProps> = ({
  finish = "Space Black",
  size = "md",
  interactive = false,
  elevation = "subtle",
  className = "",
}) => {
  // Dimension styling based on size
  const sizeClasses = {
    sm: "w-64 h-[162px] text-xs",
    md: "w-80 h-[202px] text-xs",
    lg: "w-96 h-[242px] text-sm",
    hero: "w-full max-w-[460px] aspect-[1.586/1] text-sm",
  }[size];

  // Finish color schemes
  const getFinishStyles = () => {
    switch (finish) {
      case "Brushed Silver":
      case "Raw Titanium":
      case "Titanium Silver":
        return {
          base: "bg-gradient-to-tr from-[#2a2c30] via-[#3a3d43] to-[#4e525a]",
          border: "border-white/20",
          innerGlow: "after:bg-gradient-to-br after:from-white/20 after:via-transparent after:to-black/60",
          text: "text-zinc-200",
          accent: "text-white/90",
          chip: "from-amber-200/80 to-amber-400/80 border-amber-300/40",
          shadowColor: "rgba(0, 0, 0, 0.4)",
        };
      case "Matte Gold":
        return {
          base: "bg-gradient-to-tr from-[#2d2417] via-[#3d3222] to-[#5a4931]",
          border: "border-amber-400/30",
          innerGlow: "after:bg-gradient-to-br after:from-amber-200/20 after:via-transparent after:to-black/70",
          text: "text-amber-100/90",
          accent: "text-amber-200",
          chip: "from-amber-100 to-amber-300 border-amber-400/50",
          shadowColor: "rgba(35, 25, 10, 0.5)",
        };
      case "Midnight Grey":
        return {
          base: "bg-gradient-to-tr from-[#141517] via-[#1e2024] to-[#2b2d33]",
          border: "border-white/10",
          innerGlow: "after:bg-gradient-to-br after:from-white/10 after:via-transparent after:to-black/80",
          text: "text-zinc-300",
          accent: "text-white/90",
          chip: "from-zinc-300/80 to-zinc-400/80 border-zinc-200/40",
          shadowColor: "rgba(0, 0, 0, 0.5)",
        };
      case "Space Black":
      default:
        return {
          base: "bg-gradient-to-tr from-[#0e0e10] via-[#17181c] to-[#25272c]",
          border: "border-white/15",
          innerGlow: "after:bg-gradient-to-br after:from-white/15 after:via-transparent after:to-black/90",
          text: "text-zinc-400",
          accent: "text-zinc-100",
          chip: "from-neutral-200/90 to-neutral-400/90 border-neutral-300/50",
          shadowColor: "rgba(0, 0, 0, 0.45)",
        };
    }
  };

  const current = getFinishStyles();

  return (
    <div
      className={`relative select-none rounded-[16px] overflow-hidden border p-6 flex flex-col justify-between transition-all duration-500 ${current.base} ${current.border} ${sizeClasses} ${className} ${
        interactive
          ? "hover:-translate-y-1 hover:shadow-2xl cursor-pointer"
          : ""
      }`}
      style={{
        boxShadow:
          elevation === "high"
            ? `0 30px 60px -15px ${current.shadowColor}, 0 10px 25px -10px rgba(0, 0, 0, 0.3)`
            : `0 15px 35px -10px ${current.shadowColor}`,
      }}
    >
      {/* Subtle brushed metal sheen overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-40 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/20 via-transparent to-transparent" />
      <div className="absolute inset-0 pointer-events-none opacity-20 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.08)_50%,transparent_75%)] bg-[length:250%_250%]" />

      {/* Top row: NFC Contactless symbol & Brand Chip */}
      <div className="relative z-10 flex items-start justify-between">
        {/* Contactless symbol */}
        <div className="flex items-center space-x-2">
          <svg
            className={`w-5 h-5 ${current.accent}`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          >
            <path d="M8.5 16.5a5 5 0 0 1 0-9" />
            <path d="M12 19a8.5 8.5 0 0 1 0-14" />
            <path d="M15.5 21.5a12 12 0 0 1 0-19" />
          </svg>
          <span className="text-[10px] tracking-[0.2em] font-mono text-zinc-400 uppercase">
            Contactless
          </span>
        </div>

        {/* Microchip graphic */}
        <div
          className={`w-10 h-8 rounded-[5px] bg-gradient-to-br ${current.chip} border p-[2px] shadow-sm relative overflow-hidden`}
        >
          <div className="w-full h-full border border-black/20 rounded-[3px] grid grid-cols-2 grid-rows-3 gap-[1px] bg-black/10 p-[1px]">
            <div className="border border-black/20 rounded-tl-[1px]" />
            <div className="border border-black/20 rounded-tr-[1px]" />
            <div className="border border-black/20" />
            <div className="border border-black/20" />
            <div className="border border-black/20 rounded-bl-[1px]" />
            <div className="border border-black/20 rounded-br-[1px]" />
          </div>
        </div>
      </div>

      {/* Middle: Subtle etched circuit or geometric line */}
      <div className="relative z-10 my-auto py-2">
        <div className="flex items-center space-x-3">
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <span className="text-[9px] font-mono tracking-[0.3em] uppercase text-zinc-400">
            Nexus Authenticated
          </span>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>
      </div>

      {/* Bottom row: NEXUSCARDS wordmark and serial */}
      <div className="relative z-10 flex items-end justify-between pt-2">
        <div>
          <div className="flex items-center tracking-[0.18em]">
            <span className={`font-semibold ${current.accent}`}>NEXUS</span>
            <span className={`font-light ml-1 opacity-70 ${current.text}`}>CARDS</span>
          </div>
          <div className="text-[9px] font-mono text-zinc-400 tracking-wider mt-0.5">
            SECURE LINK 01
          </div>
        </div>

        <div className="text-right">
          <div className="w-2.5 h-2.5 rounded-full bg-[#315EFB]/80 ml-auto shadow-[0_0_8px_#315EFB]" />
          <div className="text-[8px] font-mono text-zinc-400 uppercase tracking-widest mt-1">
            Active Core
          </div>
        </div>
      </div>
    </div>
  );
};
