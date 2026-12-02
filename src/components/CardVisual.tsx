import React from "react";

interface CardVisualProps {
  finish?: string;
  variant?: "signature" | "metal" | "monolith" | "custom";
  size?: "sm" | "md" | "lg" | "hero";
  interactive?: boolean;
  elevation?: "subtle" | "high";
  className?: string;
}

export const CardVisual: React.FC<CardVisualProps> = ({
  finish = "Space Black",
  variant = "signature",
  size = "md",
  interactive = false,
  elevation = "subtle",
  className = "",
}) => {
  const sizeClasses = {
    sm: "w-64 h-[162px] text-xs",
    md: "w-80 h-[202px] text-xs",
    lg: "w-96 h-[242px] text-sm",
    hero: "w-full max-w-[460px] aspect-[1.586/1] text-sm",
  }[size];

  const getFinishStyles = () => {
    switch (finish) {
      case "Midnight Navy":
        return {
          base: "bg-gradient-to-tr from-[#101d33] via-[#182B49] to-[#243d66]",
          border: "border-white/20",
          text: "text-slate-200",
          accent: "text-white",
          chip: "from-zinc-200/90 to-zinc-400/90 border-white/40",
          shadowColor: "rgba(24, 43, 73, 0.35)",
        };
      case "Brushed Silver":
      case "Raw Titanium":
      case "Titanium Silver":
        return {
          base: "bg-gradient-to-tr from-[#3a3d42] via-[#5a5e66] to-[#7c818a]",
          border: "border-white/30",
          text: "text-zinc-100",
          accent: "text-white",
          chip: "from-zinc-100/90 to-zinc-300/90 border-white/50",
          shadowColor: "rgba(0, 0, 0, 0.28)",
        };
      case "Matte Gold":
        return {
          base: "bg-gradient-to-tr from-[#2d2417] via-[#463925] to-[#695538]",
          border: "border-amber-300/35",
          text: "text-amber-100/90",
          accent: "text-amber-100",
          chip: "from-amber-100 to-amber-300 border-amber-200/60",
          shadowColor: "rgba(35, 25, 10, 0.35)",
        };
      case "Midnight Grey":
        return {
          base: "bg-gradient-to-tr from-[#141517] via-[#1f2126] to-[#2c2f36]",
          border: "border-white/15",
          text: "text-zinc-300",
          accent: "text-white",
          chip: "from-zinc-300/80 to-zinc-400/80 border-zinc-200/40",
          shadowColor: "rgba(0, 0, 0, 0.35)",
        };
      case "Space Black":
      default:
        return {
          base: "bg-gradient-to-tr from-[#0d0d0f] via-[#16171b] to-[#22242a]",
          border: "border-white/15",
          text: "text-zinc-400",
          accent: "text-zinc-100",
          chip: "from-neutral-200/90 to-neutral-400/90 border-neutral-300/50",
          shadowColor: "rgba(0, 0, 0, 0.32)",
        };
    }
  };

  const current = getFinishStyles();

  const renderChip = () => (
    <div
      className={`w-9 h-7 rounded-[4px] bg-gradient-to-br ${current.chip} border p-[2px] shadow-sm relative overflow-hidden`}
    >
      <div className="w-full h-full border border-black/20 rounded-[2px] grid grid-cols-2 grid-rows-3 gap-[1px] bg-black/10 p-[1px]">
        <div className="border border-black/20" />
        <div className="border border-black/20" />
        <div className="border border-black/20" />
        <div className="border border-black/20" />
        <div className="border border-black/20" />
        <div className="border border-black/20" />
      </div>
    </div>
  );

  const renderWaveIcon = () => (
    <svg
      className={`${size === "hero" ? "w-5 h-5" : "w-4 h-4"} ${current.accent} opacity-80`}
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
  );

  return (
    <div
      className={`relative select-none rounded-[14px] overflow-hidden border p-5 flex flex-col justify-between transition-all duration-500 ${current.base} ${current.border} ${sizeClasses} ${className} ${
        interactive ? "hover:-translate-y-1 cursor-pointer" : ""
      }`}
      style={{
        boxShadow:
          elevation === "high"
            ? `0 24px 48px -14px ${current.shadowColor}, 0 8px 20px -8px rgba(0, 0, 0, 0.2)`
            : `0 12px 28px -10px ${current.shadowColor}`,
      }}
    >
      {/* Subtle surface lighting & slow diagonal sheen */}
      <div className="absolute inset-0 pointer-events-none opacity-35 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/25 via-transparent to-transparent" />
      <div className="nx-sheen pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/15 to-transparent" />

      {/* VARIANT 1: SIGNATURE — Minimal dark card with clean corner typography */}
      {variant === "signature" && (
        <>
          <div className="relative z-10 flex items-start justify-between">
            {renderWaveIcon()}
            {renderChip()}
          </div>
          {size === "hero" && (
            <div className="relative z-10 my-auto">
              <div className={`text-xs font-medium tracking-wide ${current.accent}`}>
                Elena Vance
              </div>
              <div className={`text-[10px] tracking-wider opacity-70 ${current.text}`}>
                Managing Partner
              </div>
            </div>
          )}
          <div className="relative z-10 flex items-end justify-between pt-2">
            <div className="flex items-center tracking-[0.18em]">
              <span className={`font-semibold ${current.accent}`}>NEXUS</span>
              <span className={`font-light ml-1 opacity-70 ${current.text}`}>
                CARDS
              </span>
            </div>
            <div className="w-2 h-2 rounded-full bg-nexus-red" />
          </div>
        </>
      )}

      {/* VARIANT 2: METAL — Brushed metallic satin band & top-left mark */}
      {variant === "metal" && (
        <>
          <div className="absolute inset-0 pointer-events-none opacity-30 bg-[linear-gradient(125deg,transparent_30%,rgba(255,255,255,0.22)_48%,transparent_66%)]" />
          <div className="absolute inset-[5px] rounded-[10px] border border-white/10 pointer-events-none" />
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center tracking-[0.22em] text-[11px]">
              <span className={`font-semibold ${current.accent}`}>NEXUS</span>
            </div>
            {renderWaveIcon()}
          </div>
          <div className="relative z-10 flex items-end justify-between">
            {renderChip()}
            <span className={`text-[10px] font-mono tracking-[0.2em] uppercase opacity-75 ${current.text}`}>
              EDITION
            </span>
          </div>
        </>
      )}

      {/* VARIANT 3: MONOLITH — Geometric split-plane dark card with dot matrix */}
      {variant === "monolith" && (
        <>
          {/* Architectural vertical split */}
          <div className="absolute inset-y-0 left-0 w-[38%] bg-black/25 border-r border-white/10 pointer-events-none" />
          <div className="relative z-10 flex items-start justify-between">
            {/* Minimal 3x3 dot matrix */}
            <div className="grid grid-cols-3 gap-1 opacity-70">
              {Array.from({ length: 9 }).map((_, idx) => (
                <span
                  key={idx}
                  className={`w-1 h-1 rounded-full ${
                    idx === 4 ? "bg-nexus-red" : "bg-white/60"
                  }`}
                />
              ))}
            </div>
            {renderWaveIcon()}
          </div>
          <div className="relative z-10 flex items-end justify-between">
            <div className="h-[1px] w-10 bg-white/25 mb-1.5" />
            <div className="flex items-center tracking-[0.2em]">
              <span className={`font-semibold ${current.accent}`}>NEXUS</span>
            </div>
          </div>
        </>
      )}

      {/* VARIANT 4: CUSTOM — Tailored studio presentation with alignment guides */}
      {variant === "custom" && (
        <>
          {/* Subtle corner crop marks */}
          <div className="relative z-10 flex items-center justify-between">
            <span className={`text-[9px] font-mono tracking-[0.22em] uppercase opacity-70 ${current.text}`}>
              STUDIO
            </span>
            <div className="w-2 h-2 rounded-full bg-nexus-red" />
          </div>

          {/* Center custom monogram frame */}
          <div className="relative z-10 my-auto flex items-center justify-center">
            <div className="px-4 py-2 border border-dashed border-white/25 rounded-[6px] text-center">
              <span className={`text-[10px] font-mono tracking-[0.25em] uppercase ${current.accent}`}>
                YOUR MARK
              </span>
            </div>
          </div>

          <div className="relative z-10 flex items-end justify-between">
            <div className="flex items-center tracking-[0.18em] text-[11px]">
              <span className={`font-semibold ${current.accent}`}>NEXUS</span>
              <span className={`font-light ml-1 opacity-70 ${current.text}`}>
                CARDS
              </span>
            </div>
            {renderWaveIcon()}
          </div>
        </>
      )}
    </div>
  );
};
