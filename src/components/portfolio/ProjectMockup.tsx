import React from "react";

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
        <div className="halftone-red pointer-events-none absolute inset-0" />
        <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-7">
          <div className="flex items-center justify-between border-b border-white/15 pb-3 font-mono text-[10px] tracking-[0.2em] text-white/70 uppercase">
            <span>QAREEB // PLATFORM WIREFRAME</span>
            <span className="bg-[#E10613] px-2 py-0.5 font-bold text-white">
              PROTOTYPE
            </span>
          </div>

          <div className="my-auto grid grid-cols-12 gap-3 py-4">
            <div className="col-span-7 space-y-2.5 border border-white/15 bg-[#080808] p-4">
              <div className="h-2 w-16 bg-[#E10613]" />
              <div className="font-editorial text-lg font-bold text-white uppercase sm:text-2xl">
                PROCEDURES &amp; CHECKLISTS
              </div>
              <div className="space-y-1.5 pt-1">
                <div className="h-2 w-full bg-white/15" />
                <div className="h-2 w-4/5 bg-white/10" />
              </div>
            </div>
            <div className="paper-surface col-span-5 flex flex-col justify-between p-3 text-[#080808]">
              <span className="font-mono text-[9px] font-bold tracking-[0.18em] uppercase">
                GUIDE // 01
              </span>
              <span className="font-display text-2xl leading-none uppercase sm:text-3xl">
                CLARITY
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-white/50 uppercase">
            <span>VISUAL MOCKUP PLACEHOLDER</span>
            <span>NEXT.JS + TS</span>
          </div>
        </div>
      </div>
    );
  }

  if (slug === "education-platform") {
    return (
      <div
        className={`paper-surface relative w-full overflow-hidden border border-[#080808]/20 text-[#080808] ${
          compact ? "aspect-[16/10]" : "aspect-[16/9]"
        }`}
      >
        <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-7">
          <div className="flex items-center justify-between border-b border-[#080808]/20 pb-3 font-mono text-[10px] tracking-[0.2em] uppercase">
            <span>EDU VIDEO // CONCEPT FRAME</span>
            <span className="bg-[#080808] px-2 py-0.5 font-bold text-white">
              CONCEPT UI
            </span>
          </div>

          <div className="my-auto grid grid-cols-12 items-center gap-4 py-4">
            <div className="col-span-8 flex aspect-video items-center justify-center border-2 border-[#080808] bg-[#080808] text-white">
              <div className="flex flex-col items-center gap-2">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E10613]">
                  <span className="ml-0.5 border-y-[7px] border-l-[12px] border-y-transparent border-l-white" />
                </div>
                <span className="font-mono text-[9px] tracking-[0.2em] text-white/75 uppercase">
                  STUDENT PRESENTATION
                </span>
              </div>
            </div>
            <div className="col-span-4 space-y-2">
              <div className="border border-[#080808]/30 bg-white/60 p-2 font-mono text-[9px] uppercase">
                TEACHER REVIEW
              </div>
              <div className="border border-[#E10613] bg-[#E10613] p-2 font-mono text-[9px] font-bold text-white uppercase">
                SHARE LINK
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-[#080808]/60 uppercase">
            <span>CONCEPT MOCKUP PLACEHOLDER</span>
            <span>STUDENT → TEACHER</span>
          </div>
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
          <span>WATER RECYCLING // SYSTEM DIAGRAM</span>
          <span className="border border-[#E10613] px-2 py-0.5 text-[#E10613]">
            CONCEPT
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
          <span>CONCEPTUAL SCHEMATIC PLACEHOLDER</span>
          <span>ARDUINO BASICS</span>
        </div>
      </div>
    </div>
  );
}
