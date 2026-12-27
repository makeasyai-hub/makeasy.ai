import React from "react";
import { Headset, Phone } from "lucide-react";

const looks: Record<string, { surface: string; glow: string; tile: string }> = {
  linkedin: {
    surface: "bg-[radial-gradient(ellipse_at_50%_65%,#2a2a2a,#121212_78%)]",
    glow: "bg-white/25",
    tile: "bg-gradient-to-br from-[#f2f2f2] to-[#bdbdbd] text-[#111111] border-white shadow-[8px_10px_0_#ff6320,20px_24px_40px_rgba(0,0,0,0.45)]",
  },
  instagram: {
    surface: "bg-[radial-gradient(ellipse_at_50%_65%,#342117,#141414_78%)]",
    glow: "bg-[#ff6320]",
    tile: "bg-gradient-to-br from-[#ff7a40] to-[#d94a0e] text-[#111111] border-[#ff9b6e] shadow-[8px_10px_0_#f2f2f2,20px_24px_40px_rgba(0,0,0,0.45)]",
  },
  support: {
    surface: "bg-[radial-gradient(ellipse_at_50%_65%,#4a2a19,#161616_78%)]",
    glow: "bg-white/25",
    tile: "bg-gradient-to-br from-[#f2f2f2] to-[#c9c9c9] text-[#ff6320] border-white shadow-[8px_10px_0_#8f3912,20px_24px_40px_rgba(0,0,0,0.45)]",
  },
  voice: {
    surface: "bg-[radial-gradient(ellipse_at_50%_65%,#3a2a22,#121212_78%)]",
    glow: "bg-[#ff6320]",
    tile: "bg-gradient-to-br from-[#2b2b2b] to-[#0d0d0d] text-[#f2f2f2] border-white/25 shadow-[8px_10px_0_#ff7a40,20px_24px_40px_rgba(0,0,0,0.45)]",
  },
  leads: {
    surface: "bg-[radial-gradient(ellipse_at_50%_65%,#3a3a3a,#161616_78%)]",
    glow: "bg-[#ff6320]",
    tile: "bg-gradient-to-br from-[#2b2b2b] to-[#0d0d0d] text-[#ff6320] border-white/25 shadow-[8px_10px_0_#ff6320,20px_24px_40px_rgba(0,0,0,0.45)]",
  },
};

// Card labels that differ from "<channel> SYSTEMS".
const cardLabels: Record<string, string> = {
  support: "CUSTOMER SUPPORT SYSTEMS",
  voice: "VOICE AGENT",
};

export function AgentVisual({
  id,
  mark,
  channel,
  index = 0,
  large = false,
}: {
  id: string;
  mark: string;
  channel: string;
  index?: number;
  large?: boolean;
}) {
  const look = looks[id] ?? looks.linkedin;

  return (
    <div
      className={`relative overflow-hidden flex items-center justify-center isolate select-none ${
        large ? "h-[300px] sm:h-[360px] rounded-2xl" : "h-[220px]"
      } ${look.surface}`}
    >
      {/* Perspective Architectural Grid */}
      <div
        aria-hidden="true"
        className="absolute -inset-[25%] opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
          transform: "perspective(520px) rotateX(38deg) rotateZ(-18deg)",
        }}
      />

      {/* Glow */}
      <div
        aria-hidden="true"
        className={`absolute w-44 h-44 rounded-full blur-3xl opacity-30 ${look.glow}`}
      />

      {/* 3D Isometric Emblem Tile */}
      <div
        className={`relative z-10 flex items-center justify-center rounded-2xl border transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-3 ${
          large ? "w-32 h-36 text-6xl" : "w-24 h-24 text-5xl"
        } ${look.tile} font-display font-bold tracking-tight`}
        style={{
          transform: "perspective(450px) rotateY(-16deg) rotateX(8deg) rotateZ(-5deg)",
        }}
      >
        {id === "support" ? (
          <Headset aria-hidden="true" strokeWidth={2.25} className={large ? "w-20 h-20" : "w-14 h-14"} />
        ) : id === "voice" ? (
          <Phone aria-hidden="true" strokeWidth={2.25} className={large ? "w-16 h-16" : "w-11 h-11"} />
        ) : (
          mark
        )}
      </div>

      {/* Telemetry Labels */}
      <span className="absolute left-5 bottom-4 font-mono text-[9px] tracking-[0.18em] uppercase text-[#a6a6a6]">
        MAKEASY / {large ? `${channel} AGENT` : (cardLabels[id] ?? `${channel} SYSTEMS`)}
      </span>
      <span className="absolute right-5 top-4 font-mono text-xs text-[#ff6320]">
        0{index + 1}
      </span>
    </div>
  );
}
