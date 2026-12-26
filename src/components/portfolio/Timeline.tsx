"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { JOURNEY_MILESTONES } from "@/data/portfolio";
import { EditorialHeading } from "./EditorialHeading";
import { TornPaper } from "./TornPaper";

gsap.registerPlugin(ScrollTrigger);

export function Timeline() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      // Progressive timeline vertical line draw
      gsap.fromTo(
        "[data-timeline-line]",
        { scaleY: 0, transformOrigin: "top center" },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-timeline-track]",
            start: "top 75%",
            end: "bottom 80%",
            scrub: 0.6,
          },
        }
      );

      // Each milestone enters individually with staggered text & paper-mask visual
      root.querySelectorAll<HTMLElement>("[data-milestone]").forEach((item) => {
        const textEls = item.querySelectorAll("[data-milestone-text]");
        const visualEl = item.querySelector("[data-milestone-visual]");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: item,
            start: "top 82%",
            once: true,
          },
        });

        tl.fromTo(
          textEls,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.09,
            ease: "power2.out",
          }
        );

        if (visualEl) {
          tl.fromTo(
            visualEl,
            { opacity: 0, clipPath: "inset(0 100% 0 0)" },
            {
              opacity: 1,
              clipPath: "inset(0 0% 0 0)",
              duration: 0.75,
              ease: "expo.out",
            },
            "-=0.4"
          );
        }
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="bg-[#080808] pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <EditorialHeading
          eyebrow="02 // MY JOURNEY"
          title="LEARNING"
          accentWord="TIMELINE."
          annotation="step by step, concept by concept"
        />

        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-[#F1EFEA]/75 sm:text-base">
          An honest record of my learning path—from school foundations and first
          lines of HTML/CSS/JavaScript to basic Arduino prototyping, AI-assisted
          development, and environmental technology ideas.
        </p>

        {/* Vertical Editorial Timeline */}
        <div data-timeline-track className="relative mt-16 pl-7 sm:pl-12">
          {/* Background static rail */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-2 w-[2px] bg-white/10 sm:left-4"
          />
          {/* Animated progressive red line */}
          <div
            data-timeline-line
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-2 w-[2px] bg-[#E10613] sm:left-4"
          />

          <div className="space-y-16">
            {JOURNEY_MILESTONES.map((m, idx) => (
              <article
                key={m.id}
                data-milestone
                className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12"
              >
                {/* Timeline node dot */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] top-2 flex h-4 w-4 items-center justify-center border border-[#E10613] bg-[#080808] sm:-left-[39px]"
                >
                  <span className="h-1.5 w-1.5 bg-[#E10613]" />
                </span>

                {/* Text Column */}
                <div className="space-y-3 lg:col-span-7">
                  <div
                    data-milestone-text
                    className="flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.22em] uppercase"
                  >
                    <span className="bg-[#E10613] px-2.5 py-1 font-bold text-white">
                      {m.period}
                    </span>
                    <span className="border border-white/20 px-2.5 py-1 text-white/70">
                      {m.tag}
                    </span>
                    <span className="text-white/40">0{idx + 1}</span>
                  </div>

                  <h2
                    data-milestone-text
                    className="font-editorial text-3xl font-extrabold text-white uppercase sm:text-4xl"
                  >
                    {m.title}
                  </h2>

                  <p
                    data-milestone-text
                    className="max-w-xl text-sm leading-relaxed text-[#F1EFEA]/80 sm:text-base"
                  >
                    {m.description}
                  </p>
                </div>

                {/* Paper-Mask Visual Column */}
                <div data-milestone-visual className="lg:col-span-5">
                  <TornPaper
                    variant={m.accent}
                    edge="all"
                    withTape
                    tapePosition={idx % 2 === 0 ? "top-right" : "top-left"}
                  >
                    <div className="flex min-h-[150px] flex-col justify-between p-6">
                      <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.22em] uppercase opacity-70">
                        <span>MILESTONE // 0{idx + 1}</span>
                        <span>{m.tag}</span>
                      </div>
                      <p className="font-display mt-6 text-3xl tracking-tight uppercase sm:text-4xl">
                        {m.visualLabel}
                      </p>
                    </div>
                  </TornPaper>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Next Route CTA */}
        <div className="mt-20 flex flex-wrap items-center justify-between gap-6 border-t border-white/15 pt-10">
          <div>
            <p className="font-mono text-xs tracking-[0.22em] text-[#E10613] uppercase">
              NEXT CHAPTER
            </p>
            <p className="font-editorial mt-1 text-2xl font-bold text-white uppercase">
              Skills &amp; Capabilities
            </p>
          </div>
          <Link
            href="/skills"
            className="group inline-flex items-center gap-3 bg-[#E10613] px-6 py-4 font-mono text-xs font-bold tracking-[0.2em] text-white uppercase transition-colors hover:bg-white hover:text-[#080808]"
          >
            <span>EXPLORE SKILLS</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </div>
  );
}
