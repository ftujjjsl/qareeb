"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ImageOff, Maximize2, X } from "lucide-react";
import { ProjectScreenshot } from "@/data/portfolio";

interface ProjectScreenshotGalleryProps {
  screenshots: ProjectScreenshot[];
  themeAccent?: "red" | "cyan";
}

export function ProjectScreenshotGallery({
  screenshots,
  themeAccent = "red",
}: ProjectScreenshotGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const isCyan = themeAccent === "cyan";
  const accentBorder = isCyan ? "border-[#00E5FF]" : "border-[#E10613]";
  const accentText = isCyan ? "text-[#00E5FF]" : "text-[#E10613]";
  const accentBg = isCyan ? "bg-[#00E5FF]" : "bg-[#E10613]";

  const mainShot = screenshots[0];
  const additionalShots = screenshots.slice(1);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev + 1) % screenshots.length
        );
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null
            ? 0
            : (prev - 1 + screenshots.length) % screenshots.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, screenshots.length]);

  const renderTile = (shot: ProjectScreenshot, index: number, isMain: boolean) => {
    return (
      <button
        key={shot.id}
        type="button"
        onClick={() => setActiveIndex(index)}
        className={`group relative w-full overflow-hidden border border-white/20 bg-[#111111] text-left transition-all duration-300 hover:${accentBorder}`}
      >
        <div
          className={`relative w-full overflow-hidden ${
            isMain ? "aspect-[16/9]" : "aspect-[16/10]"
          }`}
        >
          {shot.kind === "image" && shot.src ? (
            <>
              <Image
                src={shot.src}
                alt={shot.alt || shot.title}
                fill
                priority={isMain}
                sizes={isMain ? "(max-width: 1024px) 100vw, 80vw" : "(max-width: 768px) 100vw, 45vw"}
                className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/80 via-transparent to-transparent opacity-80" />
            </>
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center border border-dashed border-white/15 bg-[#0A0A0A] p-6 text-center">
              <ImageOff className={`mb-3 h-7 w-7 ${accentText}`} />
              <p className="font-mono text-xs font-bold tracking-[0.18em] text-white uppercase">
                {shot.title}
              </p>
              <p className="mt-2 max-w-md text-xs text-white/60">
                {shot.neededNote || shot.caption}
              </p>
            </div>
          )}

          <span
            className={`absolute top-3 left-3 px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.18em] uppercase ${
              shot.kind === "image"
                ? `${accentBg} ${isCyan ? "text-[#080808]" : "text-white"}`
                : "border border-white/25 bg-[#080808]/90 text-white/80"
            }`}
          >
            {shot.kind === "image" ? "ACTUAL ASSET" : "SCREENSHOT NEEDED"}
          </span>

          <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center border border-white/25 bg-[#080808]/80 text-white transition-transform duration-300 group-hover:scale-110">
            <Maximize2 className="h-3.5 w-3.5" />
          </span>
        </div>

        <div className="border-t border-white/10 bg-[#121212] px-4 py-3">
          <p className="font-mono text-xs font-bold tracking-[0.14em] text-white uppercase">
            {shot.title}
          </p>
          <p className="mt-1 text-xs text-white/60">{shot.caption}</p>
        </div>
      </button>
    );
  };

  const activeShot = activeIndex !== null ? screenshots[activeIndex] : null;

  return (
    <div className="space-y-6">
      {/* Main Large Screenshot */}
      {mainShot && renderTile(mainShot, 0, true)}

      {/* Additional Screenshots Grid */}
      {additionalShots.length > 0 && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {additionalShots.map((shot, idx) => renderTile(shot, idx + 1, false))}
        </div>
      )}

      {/* Lightbox Modal */}
      {activeShot && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeShot.title}
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#080808]/95 p-4 backdrop-blur-sm sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl border border-white/20 bg-[#121212]"
          >
            <div className="flex items-center justify-between border-b border-white/15 px-5 py-3.5">
              <span className={`font-mono text-xs font-bold tracking-[0.2em] uppercase ${accentText}`}>
                0{activeIndex + 1} / 0{screenshots.length} — {activeShot.title}
              </span>
              <button
                type="button"
                aria-label="Close lightbox"
                onClick={() => setActiveIndex(null)}
                className="flex h-9 w-9 items-center justify-center border border-white/20 text-white transition-colors hover:border-[#E10613] hover:bg-[#E10613]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative aspect-[16/9] w-full bg-[#080808]">
              {activeShot.kind === "image" && activeShot.src ? (
                <Image
                  src={activeShot.src}
                  alt={activeShot.alt || activeShot.title}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center p-8 text-center">
                  <ImageOff className={`mb-4 h-10 w-10 ${accentText}`} />
                  <p className="font-display text-3xl text-white uppercase">
                    {activeShot.title}
                  </p>
                  <p className="mt-3 max-w-lg text-sm text-white/65">
                    {activeShot.neededNote || activeShot.caption}
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 px-5 py-4">
              <p className="text-xs text-white/75 sm:text-sm">
                {activeShot.caption}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous screenshot"
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + screenshots.length) % screenshots.length
                    )
                  }
                  className="inline-flex items-center gap-1 border border-white/20 px-3 py-2 font-mono text-xs text-white uppercase hover:border-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                  PREV
                </button>
                <button
                  type="button"
                  aria-label="Next screenshot"
                  onClick={() =>
                    setActiveIndex((activeIndex + 1) % screenshots.length)
                  }
                  className="inline-flex items-center gap-1 border border-white/20 px-3 py-2 font-mono text-xs text-white uppercase hover:border-white"
                >
                  NEXT
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
