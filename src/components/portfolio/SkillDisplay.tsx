"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Plus } from "lucide-react";
import { PERSONAL_SKILLS, TECHNICAL_SKILLS, SkillItem } from "@/data/portfolio";
import { EditorialHeading } from "./EditorialHeading";
import { TornPaper } from "./TornPaper";

gsap.registerPlugin(ScrollTrigger);

function SkillRow({
  skill,
  active,
  onSelect,
}: {
  skill: SkillItem;
  active: boolean;
  onSelect: () => void;
}) {
  return (
    <div
      data-skill-item
      onMouseEnter={onSelect}
      onClick={onSelect}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect();
        }
      }}
      aria-expanded={active}
      className="group relative cursor-pointer border-b border-white/15 py-5 transition-colors duration-300"
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-baseline gap-4 sm:gap-6">
          <span className="font-mono text-xs tracking-[0.2em] text-[#E10613]">
            {skill.code}
          </span>
          <h3
            className={`font-display text-4xl tracking-tight uppercase transition-transform duration-300 sm:text-6xl md:text-7xl ${
              active
                ? "translate-x-2 text-[#E10613]"
                : "text-white group-hover:translate-x-2 group-hover:text-white"
            }`}
          >
            {skill.name}
          </h3>
        </div>

        <Plus
          className={`h-6 w-6 shrink-0 transition-transform duration-300 ${
            active
              ? "rotate-45 text-[#E10613]"
              : "text-white/40 group-hover:rotate-90 group-hover:text-white"
          }`}
        />
      </div>

      {/* Self-drawing red underline */}
      <div className="mt-3 h-[2px] w-full overflow-hidden bg-white/10">
        <div
          data-skill-underline
          className={`h-full origin-left bg-[#E10613] transition-transform duration-300 ${
            active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
          }`}
        />
      </div>

      {/* Hover / Active Description Reveal */}
      <div
        className={`grid transition-all duration-300 ease-out ${
          active
            ? "mt-4 grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="max-w-2xl pl-0 text-sm leading-relaxed text-[#F1EFEA]/85 sm:pl-14 sm:text-base">
            {skill.description}
          </p>
        </div>
      </div>
    </div>
  );
}

export function SkillDisplay() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeCode, setActiveCode] = useState<string>(TECHNICAL_SKILLS[0].code);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-skill-item]",
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: root,
            start: "top 80%",
            once: true,
          },
        }
      );

      gsap.to("[data-rotate-seal]", {
        rotation: 360,
        duration: 24,
        repeat: -1,
        ease: "none",
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="bg-[#080808] pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <EditorialHeading
            eyebrow="03 // SKILLS & TECHNOLOGIES"
            title="CAPABILITIES"
            accentWord="INDEX."
            annotation="hover or tap any line to inspect"
          />

          {/* Subtle rotating editorial seal */}
          <div className="flex items-center gap-4">
            <div
              data-rotate-seal
              aria-hidden="true"
              className="flex h-20 w-20 items-center justify-center rounded-full border border-dashed border-[#E10613] font-mono text-[9px] font-bold tracking-[0.2em] text-white uppercase"
            >
              NO % BARS
            </div>
            <TornPaper variant="white" edge="all">
              <div className="px-6 py-2.5">
                <span className="font-mono text-[11px] font-bold tracking-[0.18em] text-[#080808] uppercase">
                  PRACTICAL &amp; HONEST
                </span>
              </div>
            </TornPaper>
          </div>
        </div>

        {/* Technical Skills Section */}
        <section className="mt-16">
          <div className="mb-6 flex items-center gap-3">
            <span className="bg-[#E10613] px-3 py-1 font-mono text-xs font-bold tracking-[0.22em] text-white uppercase">
              01 // TECHNICAL
            </span>
            <span className="font-hand text-xl text-[#F1EFEA]/75">
              tools &amp; foundations
            </span>
          </div>

          <div className="border-t border-white/15">
            {TECHNICAL_SKILLS.map((skill) => (
              <SkillRow
                key={skill.code}
                skill={skill}
                active={activeCode === skill.code}
                onSelect={() => setActiveCode(skill.code)}
              />
            ))}
          </div>
        </section>

        {/* Personal Skills Section */}
        <section className="mt-20">
          <div className="mb-6 flex items-center gap-3">
            <span className="border border-white/30 bg-[#151515] px-3 py-1 font-mono text-xs font-bold tracking-[0.22em] text-white uppercase">
              02 // PERSONAL
            </span>
            <span className="font-hand text-xl text-[#E10613]">
              mindset &amp; collaboration
            </span>
          </div>

          <div className="border-t border-white/15">
            {PERSONAL_SKILLS.map((skill) => (
              <SkillRow
                key={skill.code}
                skill={skill}
                active={activeCode === skill.code}
                onSelect={() => setActiveCode(skill.code)}
              />
            ))}
          </div>
        </section>

        {/* Next Route CTA */}
        <div className="mt-20 flex flex-wrap items-center justify-between gap-6 border-t border-white/15 pt-10">
          <div>
            <p className="font-mono text-xs tracking-[0.22em] text-[#E10613] uppercase">
              NEXT CHAPTER
            </p>
            <p className="font-editorial mt-1 text-2xl font-bold text-white uppercase">
              Selected Projects
            </p>
          </div>
          <Link
            href="/projects"
            className="group inline-flex items-center gap-3 bg-[#E10613] px-6 py-4 font-mono text-xs font-bold tracking-[0.2em] text-white uppercase transition-colors hover:bg-white hover:text-[#080808]"
          >
            <span>VIEW PROJECTS</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </div>
  );
}
