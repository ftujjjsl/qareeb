"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROJECTS } from "@/data/portfolio";
import { EditorialHeading } from "./EditorialHeading";
import { ProjectCard } from "./ProjectCard";

gsap.registerPlugin(ScrollTrigger);

export function ProjectGallery() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-gallery-title]",
        { opacity: 0, clipPath: "inset(0 0 100% 0)", y: 20 },
        {
          opacity: 1,
          clipPath: "inset(0 0 0% 0)",
          y: 0,
          duration: 0.75,
          ease: "expo.out",
        }
      );

      root.querySelectorAll<HTMLElement>("[data-project-card]").forEach((card) => {
        const num = card.querySelector("[data-project-number]");
        const visual = card.querySelector("[data-project-visual]");
        const line = card.querySelector("[data-project-line]");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: "top 82%",
            once: true,
          },
        });

        if (num) {
          tl.fromTo(
            num,
            { opacity: 0, y: 24 },
            { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }
          );
        }
        if (visual) {
          tl.fromTo(
            visual,
            { opacity: 0, y: 34 },
            { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" },
            "-=0.3"
          );
        }
        if (line) {
          tl.fromTo(
            line,
            { scaleX: 0 },
            { scaleX: 1, duration: 0.5, ease: "power2.out" },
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
        <div data-gallery-title>
          <EditorialHeading
            eyebrow="04 // SELECTED PROJECTS"
            title="SELECTED"
            accentWord="WORK."
            annotation="03 distinct digital &amp; environmental builds"
          />
        </div>

        <div className="mt-12">
          {PROJECTS.map((project, idx) => (
            <ProjectCard
              key={project.slug}
              project={project}
              reversed={idx % 2 === 1}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
