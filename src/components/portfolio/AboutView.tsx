"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { EditorialHeading } from "./EditorialHeading";
import { HeroPortrait } from "./HeroPortrait";
import { TornPaper } from "./TornPaper";

gsap.registerPlugin(ScrollTrigger);

const PILLARS = [
  {
    code: "01 // INTERESTS",
    title: "Technology, AI & Digital Craft",
    body: "Drawn to Artificial Intelligence, software development, computer science fundamentals, and how creative design can make technology feel human and memorable.",
  },
  {
    code: "02 // PHILOSOPHY",
    title: "Learn by Building",
    body: "Every new concept—whether web code, basic Arduino hardware, or AI-assisted workflows—becomes clearer when applied to a real, tangible project.",
  },
  {
    code: "03 // APPROACH",
    title: "Ideas Into Structure",
    body: "Combining experimental visual thinking with structured problem solving so concepts move from rough sketches to working digital experiences.",
  },
  {
    code: "04 // VALUES",
    title: "Curiosity & Perseverance",
    body: "Staying open-minded, communicating clearly, and keeping the patience to iterate until the details feel honest and intentional.",
  },
];

export function AboutView() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // 1-2: ABOUT ME / WHO AM I? heading reveals
      tl.fromTo(
        "[data-about-heading]",
        { opacity: 0, y: 36 },
        { opacity: 1, y: 0, duration: 0.7 }
      )
        // 3: Portrait enters from the right
        .fromTo(
          "[data-about-portrait]",
          { opacity: 0, x: 70 },
          { opacity: 1, x: 0, duration: 0.85, ease: "expo.out" },
          "-=0.4"
        )
        // 4: Paper texture reveals from the bottom
        .fromTo(
          "[data-about-paper]",
          { opacity: 0, y: 50 },
          { opacity: 1, y: 0, duration: 0.75 },
          "-=0.5"
        )
        // 5: Biography appears line by line
        .fromTo(
          "[data-bio-line]",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.55, stagger: 0.12 },
          "-=0.45"
        );

      // 6: Decorative SVG arrows draw themselves
      root.querySelectorAll<SVGPathElement>("[data-draw-arrow]").forEach((path) => {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        tl.to(
          path,
          { strokeDashoffset: 0, duration: 0.8, ease: "power2.inOut" },
          "-=0.5"
        );
      });

      // Scroll-triggered pillars
      gsap.fromTo(
        "[data-about-pillar]",
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: "[data-about-pillars-grid]",
            start: "top 82%",
            once: true,
          },
        }
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="bg-[#080808] pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Heading */}
        <div data-about-heading>
          <EditorialHeading
            eyebrow="01 // ABOUT ME"
            title="WHO AM"
            accentWord="I?"
            annotation="a closer look behind the work"
          />
        </div>

        {/* Main Editorial Collage Grid */}
        <div className="mt-14 grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left: Paper Biography & Handwritten Annotations */}
          <div className="space-y-8 lg:col-span-6">
            <div data-about-paper>
              <TornPaper
                variant="white"
                edge="all"
                withTape
                tapePosition="top-left"
                className="p-1"
              >
                <div className="p-7 sm:p-10">
                  <div className="mb-5 flex items-center justify-between border-b border-[#080808]/15 pb-3 font-mono text-[11px] tracking-[0.2em] text-[#080808]/60 uppercase">
                    <span>BIOGRAPHY // MOROCCO</span>
                    <span className="text-[#E10613] font-bold">VERIFIED</span>
                  </div>

                  <p className="space-y-2 font-editorial text-xl leading-snug font-bold text-[#080808] sm:text-2xl">
                    <span data-bio-line className="block">
                      I&apos;m a young creative developer from Morocco
                    </span>
                    <span data-bio-line className="block">
                      interested in technology, Artificial Intelligence,
                    </span>
                    <span data-bio-line className="block">
                      and building useful digital experiences.
                    </span>
                    <span data-bio-line className="block text-[#E10613]">
                      I enjoy exploring ideas, learning new skills,
                    </span>
                    <span data-bio-line className="block">
                      and turning concepts into projects.
                    </span>
                  </p>
                </div>
              </TornPaper>
            </div>

            {/* Hand-drawn SVG Arrow pointing toward portrait / next */}
            <div className="flex items-center gap-4 pl-2">
              <svg
                width="96"
                height="44"
                viewBox="0 0 96 44"
                fill="none"
                aria-hidden="true"
                className="shrink-0 text-[#E10613]"
              >
                <path
                  data-draw-arrow
                  d="M4 34 C 28 38, 54 12, 88 18"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  data-draw-arrow
                  d="M78 10 L90 18 L79 27"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="font-hand text-2xl text-[#F1EFEA]/85">
                curiosity + code + mixed media
              </span>
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/journey"
                className="group inline-flex items-center gap-3 bg-[#E10613] px-6 py-3.5 font-mono text-xs font-bold tracking-[0.2em] text-white uppercase transition-colors hover:bg-white hover:text-[#080808]"
              >
                <span>READ MY JOURNEY</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/skills"
                className="inline-flex items-center gap-3 border border-white/25 bg-[#151515] px-6 py-3.5 font-mono text-xs font-bold tracking-[0.2em] text-white uppercase transition-colors hover:border-[#E10613] hover:text-[#E10613]"
              >
                <span>VIEW SKILLS</span>
              </Link>
            </div>
          </div>

          {/* Right: Black-and-White Editorial Portrait */}
          <div data-about-portrait className="lg:col-span-6">
            <HeroPortrait
              bw
              priority
              caption="ADAM LOULID // B&W EDITORIAL STUDY"
              frameLabel="ARCHIVE 01"
            />
          </div>
        </div>

        {/* 4 Editorial Pillars: Interests, Philosophy, Approach, Values */}
        <div
          data-about-pillars-grid
          className="mt-24 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {PILLARS.map((pillar) => (
            <div
              key={pillar.code}
              data-about-pillar
              className="dark-paper-surface border border-white/15 p-7 transition-colors duration-300 hover:border-[#E10613]/70 sm:p-9"
            >
              <span className="font-mono text-[11px] tracking-[0.24em] text-[#E10613] uppercase">
                {pillar.code}
              </span>
              <h2 className="font-editorial mt-3 text-2xl font-bold text-white uppercase sm:text-3xl">
                {pillar.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#F1EFEA]/75 sm:text-base">
                {pillar.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
