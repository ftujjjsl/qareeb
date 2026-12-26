import React from "react";
import Image from "next/image";

interface HeroPortraitProps {
  priority?: boolean;
  bw?: boolean;
  caption?: string;
  className?: string;
  frameLabel?: string;
}

export function HeroPortrait({
  priority = false,
  bw = false,
  caption = "ADAM LOULID // ORIGINAL PORTRAIT",
  className = "",
  frameLabel = "FIG. 01",
}: HeroPortraitProps) {
  return (
    <div className={`relative ${className}`}>
      {/* Layer 1: Offset Red Paper Backing (placed behind/around, never over face) */}
      <div
        aria-hidden="true"
        className="red-paper-surface torn-edge-all absolute -top-3 -right-3 -bottom-3 left-3 -z-10"
      />

      {/* Layer 2: Adhesive Tape Corners (at outer frame edges only) */}
      <span
        aria-hidden="true"
        className="tape-strip pointer-events-none absolute -top-3 left-6 z-20 h-6 w-20 -rotate-6"
      />
      <span
        aria-hidden="true"
        className="tape-strip pointer-events-none absolute -bottom-3 right-8 z-20 h-6 w-20 rotate-3"
      />

      {/* Layer 3: Clean Portrait Frame (no text or stickers over face/eyes) */}
      <div className="relative overflow-hidden border border-white/20 bg-[#080808]">
        <div className="relative aspect-[16/10] w-full sm:aspect-[4/3]">
          <Image
            src="/images/adam-portrait.png"
            alt="Portrait of Adam Loulid wearing a black cap and black hoodie"
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, 50vw"
            className={`object-cover object-center ${bw ? "bw-photo" : ""}`}
          />
        </div>
      </div>

      {/* Layer 4: External Paper Caption Strip Below Frame */}
      <div className="mt-3 flex items-center justify-between border-t border-white/15 pt-2 font-mono text-[10px] tracking-[0.22em] text-white/65 uppercase">
        <span>{caption}</span>
        <span className="text-[#E10613]">{frameLabel}</span>
      </div>
    </div>
  );
}
