import React from "react";

interface NfcTagVisualProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export const NfcTagVisual: React.FC<NfcTagVisualProps> = ({
  size = "md",
  className = "",
}) => {
  const sizeMap = {
    sm: "w-28 h-28",
    md: "w-40 h-40",
    lg: "w-56 h-56",
  }[size];

  return (
    <div className={`relative flex items-center justify-center select-none ${className}`}>
      {/* Outer subtle wireless radio pulses */}
      <div className="absolute inset-0 rounded-full border border-[#315EFB]/15 animate-ping opacity-30" style={{ animationDuration: "3s" }} />
      <div className="absolute -inset-4 rounded-full border border-black/5" />
      <div className="absolute -inset-8 rounded-full border border-black/[0.03]" />

      {/* Main ceramic puck body */}
      <div
        className={`relative ${sizeMap} rounded-full bg-gradient-to-tr from-[#141517] via-[#212328] to-[#2c2f37] border border-white/20 p-2 shadow-2xl flex items-center justify-center`}
        style={{
          boxShadow: "0 25px 45px -12px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(255, 255, 255, 0.1) inset",
        }}
      >
        {/* Subtle highlight ring */}
        <div className="absolute inset-1 rounded-full border border-white/10 pointer-events-none" />

        {/* Center core */}
        <div className="w-full h-full rounded-full bg-[#18191c] border border-black/40 flex flex-col items-center justify-center text-center p-3 relative overflow-hidden">
          {/* Subtle radial glare */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/15 via-transparent to-transparent pointer-events-none" />

          {/* Contactless symbol icon */}
          <svg
            className="w-6 h-6 text-[#315EFB] mb-1.5"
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

          <div className="text-[10px] tracking-[0.2em] font-semibold text-white uppercase">
            NEXUS
          </div>
          <div className="text-[8px] font-mono tracking-widest text-zinc-400 uppercase mt-0.5">
            SMART TAG
          </div>
        </div>
      </div>
    </div>
  );
};
