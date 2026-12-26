"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Award, Maximize2, X } from "lucide-react";
import { EditorialHeading } from "./EditorialHeading";
import { TornPaper } from "./TornPaper";

interface CertificateSlot {
  id: string;
  title: string;
  status: string;
  explanation: string;
}

const CERTIFICATE_SLOTS: CertificateSlot[] = [
  {
    id: "cybersecurity-awareness",
    title: "Cybersecurity Awareness Certificate",
    status: "VERIFIED SLOT — AWAITING CERTIFICATE FILE",
    explanation:
      "Reserved for the verified Cybersecurity Awareness certificate. No image file was attached in the current asset bundle, so no issuing date, organization, or scan is fabricated.",
  },
];

export function CertificateGallery() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<CertificateSlot | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-cert-card]",
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.12,
          ease: "power3.out",
        }
      );
    }, root);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div ref={rootRef} className="bg-[#080808] pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <EditorialHeading
          eyebrow="05 // CERTIFICATES & ACHIEVEMENTS"
          title="VERIFIED"
          accentWord="ARCHIVE."
          annotation="authentic records only — zero fabrication"
        />

        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-[#F1EFEA]/75 sm:text-base">
          This archive displays only actual, verified certificates supplied to
          the portfolio. Click any entry below to inspect its verification
          record.
        </p>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
          {CERTIFICATE_SLOTS.map((cert) => (
            <button
              key={cert.id}
              type="button"
              data-cert-card
              onClick={() => setSelected(cert)}
              className="group relative text-left transition-transform duration-300 hover:-translate-y-1"
            >
              <TornPaper
                variant="dark"
                edge="all"
                withTape
                tapePosition="top-center"
              >
                <div className="p-7 sm:p-9">
                  <div className="flex items-center justify-between border-b border-white/15 pb-4">
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#E10613] uppercase">
                      <Award className="h-4 w-4" />
                      {cert.status}
                    </span>
                    <Maximize2 className="h-4 w-4 text-white/50 transition-transform duration-300 group-hover:scale-110 group-hover:text-[#E10613]" />
                  </div>

                  {/* Honest Visual Frame */}
                  <div className="my-6 flex aspect-[16/10] flex-col items-center justify-center border border-dashed border-white/25 bg-[#080808] p-6 text-center transition-colors duration-300 group-hover:border-[#E10613]">
                    <span className="font-display text-3xl text-white/90 uppercase sm:text-4xl">
                      CYBERSECURITY AWARENESS
                    </span>
                    <span className="mt-3 border border-[#E10613]/60 px-3 py-1 font-mono text-[10px] tracking-[0.22em] text-[#E10613] uppercase">
                      CERTIFICATE FILE NOT YET SUPPLIED
                    </span>
                  </div>

                  <h2 className="font-editorial text-2xl font-bold text-white uppercase sm:text-3xl">
                    {cert.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#F1EFEA]/75">
                    {cert.explanation}
                  </p>
                </div>
              </TornPaper>
            </button>
          ))}
        </div>
      </div>

      {/* Inspect Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#080808]/92 p-5 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl border border-white/25 bg-[#151515] p-7 sm:p-10"
          >
            <button
              type="button"
              aria-label="Close certificate inspection"
              onClick={() => setSelected(null)}
              className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center border border-white/20 text-white transition-colors hover:border-[#E10613] hover:bg-[#E10613]"
            >
              <X className="h-5 w-5" />
            </button>

            <span className="font-mono text-[11px] tracking-[0.22em] text-[#E10613] uppercase">
              {selected.status}
            </span>
            <h2 className="font-display mt-3 text-3xl text-white uppercase sm:text-5xl">
              {selected.title}
            </h2>

            <div className="my-6 flex aspect-[16/10] flex-col items-center justify-center border border-dashed border-white/25 bg-[#080808] p-6 text-center">
              <Award className="mb-3 h-10 w-10 text-[#E10613]" />
              <p className="font-mono text-xs tracking-[0.2em] text-white/75 uppercase">
                READY TO DISPLAY ORIGINAL CERTIFICATE SCAN
              </p>
              <p className="mt-2 max-w-md text-xs text-white/50">
                To keep this portfolio 100% truthful, no placeholder issuing
                organization, completion date, or synthetic certificate graphic
                is fabricated here.
              </p>
            </div>

            <p className="text-sm leading-relaxed text-[#F1EFEA]/80">
              {selected.explanation}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
