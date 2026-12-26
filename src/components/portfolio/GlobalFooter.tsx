"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";

export function GlobalFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#080808] text-white">
      {/* Red Torn Paper Strip */}
      <div className="red-paper-surface torn-edge-bottom relative py-3">
        <div className="flex overflow-hidden whitespace-nowrap">
          <div className="animate-editorial-marquee flex shrink-0 items-center gap-8 font-mono text-xs font-bold tracking-[0.28em] text-white uppercase">
            <span>ADAM LOULID</span>
            <span>×</span>
            <span>CREATIVE DEVELOPER</span>
            <span>×</span>
            <span>AI ENTHUSIAST</span>
            <span>×</span>
            <span>DIGITAL CREATOR</span>
            <span>×</span>
            <span>MOROCCO</span>
            <span>×</span>
            <span>ADAM LOULID</span>
            <span>×</span>
            <span>CREATIVE DEVELOPER</span>
            <span>×</span>
            <span>AI ENTHUSIAST</span>
            <span>×</span>
            <span>DIGITAL CREATOR</span>
            <span>×</span>
            <span>MOROCCO</span>
            <span>×</span>
          </div>
        </div>
      </div>

      {/* Main Closing Composition */}
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div className="space-y-4">
            <span className="inline-block border border-[#E10613]/60 px-3 py-1 font-mono text-[10px] tracking-[0.25em] text-[#E10613] uppercase">
              END OF ISSUE // PORTFOLIO
            </span>
            <h2 className="font-display text-5xl leading-[0.9] tracking-tight text-white uppercase sm:text-7xl md:text-8xl">
              THANK YOU
              <br />
              <span className="text-[#E10613]">FOR VISITING.</span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-5 md:items-end">
            <button
              type="button"
              onClick={scrollToTop}
              className="group inline-flex items-center gap-3 border border-white/25 bg-[#151515] px-5 py-3 font-mono text-xs tracking-[0.2em] text-white uppercase transition-all duration-300 hover:border-[#E10613] hover:bg-[#E10613]"
            >
              <span>BACK TO TOP</span>
              <ArrowUp className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1" />
            </button>

            <div className="flex flex-wrap gap-5 font-mono text-[11px] tracking-[0.18em] text-white/60 uppercase">
              <Link href="/about" className="hover:text-white transition-colors">
                ABOUT
              </Link>
              <Link href="/projects" className="hover:text-white transition-colors">
                PROJECTS
              </Link>
              <Link href="/contact" className="hover:text-[#E10613] transition-colors">
                CONTACT
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 font-mono text-[11px] tracking-[0.2em] text-white/45 uppercase sm:flex-row sm:items-center">
          <span>IDENTITY // ADAM LOULID — MOROCCO</span>
          <span>RED × BLACK × WHITE MIXED MEDIA</span>
        </div>
      </div>
    </footer>
  );
}
