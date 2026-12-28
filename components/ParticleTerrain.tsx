"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { Headset, Phone } from "lucide-react";

export function ParticleTerrain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = hostRef.current;
    if (!canvas || !host) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let rafId = 0;
    let time = 0;
    let lastStamp = performance.now();
    const targetPointer = { x: 0, y: 0 };
    const pointer = { x: 0, y: 0 };

    const resize = () => {
      width = host.clientWidth;
      height = host.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(host);
    resize();

    const onPointerMove = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      targetPointer.x = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      targetPointer.y = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
    };
    const onPointerLeave = () => {
      targetPointer.x = 0;
      targetPointer.y = 0;
    };

    host.addEventListener("pointermove", onPointerMove, { passive: true });
    host.addEventListener("pointerleave", onPointerLeave);

    const drawFrame = (stamp: number) => {
      const dt = Math.min((stamp - lastStamp) / 1000, 0.05) || 0.016;
      lastStamp = stamp;

      const isReduced = media.matches || document.hidden;
      if (!isReduced) {
        time += dt;
        pointer.x += (targetPointer.x - pointer.x) * 0.06;
        pointer.y += (targetPointer.y - pointer.y) * 0.06;
      }

      ctx.clearRect(0, 0, width, height);

      // 3D Projected Particle Wave Mesh inspired by the sculptural silver-graphite terrain in the reference screenshots
      const cols = width < 640 ? 48 : 82;
      const rows = width < 640 ? 22 : 34;
      const fov = 560;
      const camY = -105 + pointer.y * 28;
      const camZ = 420;
      const rotY = pointer.x * 0.12;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);

      const waveWidth = Math.max(width * 1.38, 920);
      const waveDepth = 520;
      // Sit the wave a little lower on phones so the stacked cards stay clear of it
      const waveBase = width < 640 ? 0.68 : 0.56;

      // Subtle atmospheric backdrop gradient behind the wave crests
      const grad = ctx.createLinearGradient(0, 0, 0, height);
      grad.addColorStop(0, "rgba(220,220,220,0)");
      grad.addColorStop(0.55, "rgba(25,25,25,0.08)");
      grad.addColorStop(1, "rgba(17,17,17,0.22)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      for (let r = rows - 1; r >= 0; r--) {
        const zNorm = r / (rows - 1);
        const zWorld = (zNorm - 0.45) * waveDepth;

        for (let c = 0; c < cols; c++) {
          const xNorm = c / (cols - 1);
          const xWorld = (xNorm - 0.5) * waveWidth;

          // Multi-harmonic sculptural mountain/wave surface
          const primaryWave =
            Math.sin(xNorm * 6.2 + time * 0.72 + zNorm * 2.1) * 58 +
            Math.cos(xNorm * 3.4 - time * 0.48 + zNorm * 3.2) * 44;
          const secondaryRipple =
            Math.sin((xNorm - 0.5) * 11.5 - time * 0.9 + zNorm * 4.5) * 18;
          const crestBoost = Math.exp(-Math.pow((zNorm - 0.45) * 2.1, 2)) * 1.15;

          const yWorld = (primaryWave + secondaryRipple) * crestBoost;

          // Rotate slightly around Y for interactive parallax
          const rx = xWorld * cosY - zWorld * sinY;
          const rz = xWorld * sinY + zWorld * cosY + camZ;
          const scale = fov / Math.max(120, fov + rz);

          const px = width * 0.5 + rx * scale;
          const py = height * waveBase + (yWorld - camY) * scale;

          if (px < -20 || px > width + 20 || py < -20 || py > height + 20) continue;

          // Height-based luminance + orange accent sparks on peak crests
          const elevation = Math.max(0, Math.min(1, (-yWorld + 95) / 190));
          const depthAlpha = Math.max(0.12, Math.min(0.95, 1 - zNorm * 0.78));
          const dotRadius = Math.max(0.9, (1.25 + elevation * 1.45) * scale);

          const isSignalNode =
            elevation > 0.76 && ((c + r * 3) % 19 === 0);

          if (isSignalNode) {
            ctx.fillStyle = `rgba(255, 99, 32, ${Math.min(1, depthAlpha + 0.15)})`;
            ctx.beginPath();
            ctx.arc(px, py, dotRadius * 1.35, 0, Math.PI * 2);
            ctx.fill();
          } else {
            const shade = Math.round(28 + elevation * 210);
            ctx.fillStyle = `rgba(${shade}, ${shade}, ${shade}, ${
              depthAlpha * (0.35 + elevation * 0.6)
            })`;
            ctx.beginPath();
            ctx.arc(px, py, dotRadius, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      if (!isReduced) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    // Restart the loop when the tab becomes visible again or the motion setting changes
    const restart = () => {
      cancelAnimationFrame(rafId);
      lastStamp = performance.now();
      rafId = requestAnimationFrame(drawFrame);
    };
    document.addEventListener("visibilitychange", restart);
    media.addEventListener("change", restart);

    rafId = requestAnimationFrame(drawFrame);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      host.removeEventListener("pointermove", onPointerMove);
      host.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", restart);
      media.removeEventListener("change", restart);
    };
  }, []);

  return (
    <div
      ref={hostRef}
      className="relative w-full h-[400px] sm:h-[430px] lg:h-[470px] overflow-hidden border-t border-black/10 select-none"
    >
      {/* 3D Particle Wave Terrain */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full"
      />

      {/* 6 Orbital Interactive Chips — Preserving original Hero Scene labels */}
      <Link
        href="/agents/linkedin"
        className="group absolute left-[4%] top-[10%] sm:left-[25%] sm:-translate-x-1/2 sm:top-[9%] lg:left-[27%] lg:top-[12%] z-20 flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-[#111111]/90 text-[#f2f2f2] backdrop-blur-md border border-white/15 shadow-lg hover:border-[#ff6320] hover:-translate-y-1 transition-all duration-300"
      >
        <span className="w-8 h-8 rounded-lg bg-[#ff6320]/15 text-[#ff6320] font-display font-bold text-sm flex items-center justify-center">
          in
        </span>
        <span className="leading-tight">
          <span className="block text-xs font-semibold">Make Pulse</span>
          <span className="block font-mono text-[9px] tracking-[0.15em] text-[#9e9e9e]">
            AGENT
          </span>
        </span>
      </Link>

      <Link
        href="/agents/instagram"
        className="group absolute right-[4%] top-[6%] sm:right-auto sm:left-[75%] sm:-translate-x-1/2 sm:top-[9%] lg:left-[73%] lg:top-[12%] z-20 flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-[#111111]/90 text-[#f2f2f2] backdrop-blur-md border border-white/15 shadow-lg hover:border-[#ff6320] hover:-translate-y-1 transition-all duration-300"
      >
        <span className="w-8 h-8 rounded-lg bg-white/10 text-[#f2f2f2] font-display text-base flex items-center justify-center">
          ◎
        </span>
        <span className="leading-tight">
          <span className="block text-xs font-semibold">Make Spark</span>
          <span className="block font-mono text-[9px] tracking-[0.15em] text-[#9e9e9e]">
            AGENT
          </span>
        </span>
      </Link>

      <Link
        href="/solutions"
        className="group absolute right-[4%] top-[22%] sm:right-auto sm:left-[37%] sm:-translate-x-1/2 sm:top-[23%] lg:left-[42%] lg:top-[25%] z-20 flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-white/90 text-[#111111] backdrop-blur-md border border-black/15 shadow-lg hover:border-[#ff6320] hover:-translate-y-1 transition-all duration-300"
      >
        <span className="w-8 h-8 rounded-lg bg-[#111111] text-[#ff6320] text-base flex items-center justify-center">
          ✳
        </span>
        <span className="leading-tight">
          <span className="block text-xs font-semibold">Your business</span>
          <span className="block font-mono text-[9px] tracking-[0.15em] text-[#555555]">
            CUSTOM AI
          </span>
        </span>
      </Link>

      <Link
        href="/agents/leads"
        className="group absolute left-[4%] top-[26%] sm:left-[63%] sm:-translate-x-1/2 sm:top-[23%] lg:left-[58%] lg:top-[25%] z-20 flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-[#111111]/90 text-[#f2f2f2] backdrop-blur-md border border-white/15 shadow-lg hover:border-[#ff6320] hover:-translate-y-1 transition-all duration-300"
      >
        <span className="w-8 h-8 rounded-lg bg-[#ff6320] text-[#111111] font-display font-bold text-sm flex items-center justify-center">
          P0
        </span>
        <span className="leading-tight">
          <span className="block text-xs font-semibold">Make Signal</span>
          <span className="block font-mono text-[9px] tracking-[0.15em] text-[#9e9e9e]">
            AGENT
          </span>
        </span>
      </Link>

      <Link
        href="/agents/support"
        className="group absolute left-[4%] top-[42%] sm:left-[12%] sm:-translate-x-1/2 sm:top-[34%] lg:left-[11%] lg:top-[36%] z-20 flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-[#111111]/90 text-[#f2f2f2] backdrop-blur-md border border-white/15 shadow-lg hover:border-[#ff6320] hover:-translate-y-1 transition-all duration-300"
      >
        <span className="w-8 h-8 rounded-lg bg-[#ff6320]/15 text-[#ff6320] flex items-center justify-center">
          <Headset aria-hidden="true" className="w-5 h-5" />
        </span>
        <span className="leading-tight">
          <span className="block text-xs font-semibold">Make Assist</span>
          <span className="block font-mono text-[9px] tracking-[0.15em] text-[#9e9e9e]">
            AGENT
          </span>
        </span>
      </Link>

      <Link
        href="/agents/voice"
        className="group absolute right-[4%] top-[38%] sm:right-auto sm:left-[88%] sm:-translate-x-1/2 sm:top-[34%] lg:left-[89%] lg:top-[36%] z-20 flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-[#111111]/90 text-[#f2f2f2] backdrop-blur-md border border-white/15 shadow-lg hover:border-[#ff6320] hover:-translate-y-1 transition-all duration-300"
      >
        <span className="w-8 h-8 rounded-lg bg-white/10 text-[#f2f2f2] flex items-center justify-center">
          <Phone aria-hidden="true" className="w-4 h-4" />
        </span>
        <span className="leading-tight">
          <span className="block text-xs font-semibold">Make Echo</span>
          <span className="block font-mono text-[9px] tracking-[0.15em] text-[#9e9e9e]">
            AGENT
          </span>
        </span>
      </Link>

      {/* Scene Telemetry Bar */}
      <div className="absolute top-3.5 left-5 right-5 flex justify-between items-center pointer-events-none font-mono text-[10px] tracking-[0.16em] text-[#3a3a3a] uppercase">
        <span className="inline-flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#ff6320] animate-pulse" />
          CONNECTED BY DESIGN
        </span>
        <span className="hidden sm:inline">01 / AI AGENTS — MOVE CURSOR</span>
      </div>

      {/* Caption */}
      <div className="absolute bottom-3.5 left-5 right-5 flex items-center z-20 pointer-events-none">
        <span className="font-mono text-[10px] tracking-[0.15em] text-[#222222]/80 bg-[#dcdcdc]/70 backdrop-blur-sm px-2.5 py-1 rounded uppercase">
          ONE IDEA. MANY POSSIBILITIES.
        </span>
      </div>

      <p className="sr-only">
        An interactive three-dimensional AI wave connecting LinkedIn, Instagram,
        lead ranking, customer support, voice calls and custom business workflows. Decorative illustration, not a live agent
        connection.
      </p>
    </div>
  );
}
