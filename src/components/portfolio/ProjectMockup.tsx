import React from "react";
import Image from "next/image";

interface ProjectMockupProps {
  slug: string;
  compact?: boolean;
}

export function ProjectMockup({ slug, compact = false }: ProjectMockupProps) {
  if (slug === "qareeb") {
    return (
      <div
        className={`relative w-full overflow-hidden border border-white/20 bg-[#151515] ${
          compact ? "aspect-[16/10]" : "aspect-[16/9]"
        }`}
      >
        <Image
          src="/images/hero-graphic.jpg"
          alt="QAREEB platform visual overview"
          fill
          sizes="(max-width: 1024px) 100vw, 55vw"
          className="object-cover object-center"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/85 via-transparent to-[#080808]/35" />
        <div className="absolute top-3 left-3 bg-[#E10613] px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.2em] text-white uppercase">
          ACTUAL ASSET
        </div>
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-white/80 uppercase">
          <span>QAREEB // DIGITAL PLATFORM</span>
          <span>NEXT.JS + TS</span>
        </div>
      </div>
    );
  }

  if (slug === "jarvis") {
    return (
      <div
        className={`relative w-full overflow-hidden border border-[#00E5FF]/50 bg-[#050A12] ${
          compact ? "aspect-[16/10]" : "aspect-[16/9]"
        }`}
      >
        <Image
          src="/images/jarvis-core.jpg"
          alt="J.A.R.V.I.S. circular futuristic AI interface"
          fill
          sizes="(max-width: 1024px) 100vw, 55vw"
          className="object-cover object-center"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050A12]/90 via-transparent to-[#050A12]/40" />

        <div className="absolute top-3 left-3 flex items-center gap-2">
          <span className="bg-[#00E5FF] px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.18em] text-[#050A12] uppercase">
            CONCEPT / WIP
          </span>
          <span className="border border-[#0088FF]/70 bg-[#050A12]/85 px-2.5 py-1 font-mono text-[10px] tracking-[0.18em] text-[#00E5FF] uppercase">
            AI HUD
          </span>
        </div>

        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-[#00E5FF]/90 uppercase">
          <span>J.A.R.V.I.S. // VOICE &amp; AI INTERFACE</span>
          <span className="flex items-end gap-0.5" aria-hidden="true">
            <span className="h-2 w-1 bg-[#00E5FF]" />
            <span className="h-3.5 w-1 bg-[#0088FF]" />
            <span className="h-2.5 w-1 bg-[#00E5FF]" />
            <span className="h-4 w-1 bg-[#00E5FF]" />
            <span className="h-2 w-1 bg-[#0088FF]" />
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`dark-paper-surface relative w-full overflow-hidden border border-[#E10613]/40 text-white ${
        compact ? "aspect-[16/10]" : "aspect-[16/9]"
      }`}
    >
      <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-7">
        <div className="flex items-center justify-between border-b border-white/15 pb-3 font-mono text-[10px] tracking-[0.2em] text-white/70 uppercase">
          <span>WATER RECYCLING // SYSTEM CONCEPT</span>
          <span className="border border-[#E10613] px-2 py-0.5 text-[#E10613]">
            PHOTOS NEEDED
          </span>
        </div>

        <div className="my-auto flex items-center justify-between gap-2 py-4">
          <div className="flex-1 border border-white/20 bg-[#080808] p-3 text-center">
            <span className="block font-mono text-[9px] text-[#E10613]">
              01
            </span>
            <span className="font-mono text-[10px] uppercase">COLLECTION</span>
          </div>
          <span className="h-[2px] w-5 bg-[#E10613]" />
          <div className="flex-1 border border-[#E10613] bg-[#E10613]/15 p-3 text-center">
            <span className="block font-mono text-[9px] text-[#E10613]">
              02
            </span>
            <span className="font-mono text-[10px] uppercase">
              FILTRATION + ARDUINO
            </span>
          </div>
          <span className="h-[2px] w-5 bg-[#E10613]" />
          <div className="flex-1 border border-white/20 bg-[#080808] p-3 text-center">
            <span className="block font-mono text-[9px] text-[#E10613]">
              03
            </span>
            <span className="font-mono text-[10px] uppercase">REUSE</span>
          </div>
        </div>

        <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-white/50 uppercase">
          <span>PLACEHOLDER — REAL PROTOTYPE PHOTOS NEEDED</span>
          <span>ARDUINO BASICS</span>
        </div>
      </div>
    </div>
  );
}
