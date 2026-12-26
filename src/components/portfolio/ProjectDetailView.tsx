"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { PROJECTS, ProjectData } from "@/data/portfolio";
import { ProjectMockup } from "./ProjectMockup";
import { TornPaper } from "./TornPaper";

export function ProjectDetailView({ project }: { project: ProjectData }) {
  const rootRef = useRef<HTMLDivElement>(null);

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject =
    PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-detail-reveal]",
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: "power3.out",
        }
      );
    }, root);

    return () => ctx.revert();
  }, [project.slug]);

  return (
    <div ref={rootRef} className="bg-[#080808] pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Return to Projects */}
        <div data-detail-reveal className="mb-10">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-white/70 uppercase transition-colors hover:text-[#E10613]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>RETURN TO PROJECTS</span>
          </Link>
        </div>

        {/* Dedicated Project Cover */}
        <header data-detail-reveal className="border-b border-white/15 pb-10">
          <div className="flex flex-wrap items-center gap-4">
            <span className="font-display text-5xl text-[#E10613] sm:text-6xl">
              {project.number}
            </span>
            <span className="paper-surface torn-edge-all px-3 py-1 font-mono text-[11px] font-bold tracking-[0.2em] text-[#080808] uppercase">
              {project.category}
            </span>
          </div>

          <h1 className="font-display mt-4 text-5xl leading-[0.9] tracking-tight text-white uppercase sm:text-7xl md:text-8xl">
            {project.title}
          </h1>

          <p className="mt-6 max-w-3xl text-base leading-relaxed text-[#F1EFEA]/85 sm:text-xl">
            {project.summary}
          </p>
        </header>

        {/* Visual Presentation */}
        <section data-detail-reveal className="mt-12">
          <div className="mb-3 flex items-center justify-between font-mono text-[11px] tracking-[0.2em] text-white/55 uppercase">
            <span>VISUAL PRESENTATION // MOCKUP</span>
            <span className="text-[#E10613]">HONEST PREVIEW</span>
          </div>
          <ProjectMockup slug={project.slug} />
          <p className="mt-3 font-mono text-xs text-white/55">
            {project.statusNote}
          </p>

          {project.internalDemoHref && (
            <div className="mt-5">
              <Link
                href={project.internalDemoHref}
                className="inline-flex items-center gap-2 border border-[#E10613] bg-[#E10613]/15 px-5 py-3 font-mono text-xs font-bold tracking-[0.2em] text-white uppercase transition-colors hover:bg-[#E10613]"
              >
                <span>OPEN QAREEB PROTOTYPE ROUTES</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}
        </section>

        {/* Background, Objective, Contribution & Technologies */}
        <section
          data-detail-reveal
          className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-12"
        >
          <div className="space-y-8 lg:col-span-7">
            <div className="dark-paper-surface border border-white/15 p-7 sm:p-9">
              <span className="font-mono text-[11px] tracking-[0.22em] text-[#E10613] uppercase">
                01 // PROJECT BACKGROUND
              </span>
              <p className="mt-3 text-sm leading-relaxed text-[#F1EFEA]/85 sm:text-base">
                {project.background}
              </p>
            </div>

            <div className="dark-paper-surface border border-white/15 p-7 sm:p-9">
              <span className="font-mono text-[11px] tracking-[0.22em] text-[#E10613] uppercase">
                02 // MAIN OBJECTIVE
              </span>
              <p className="mt-3 text-sm leading-relaxed text-[#F1EFEA]/85 sm:text-base">
                {project.objective}
              </p>
            </div>
          </div>

          <div className="space-y-8 lg:col-span-5">
            <TornPaper variant="white" edge="all" withTape tapePosition="top-right">
              <div className="p-7 sm:p-8">
                <span className="font-mono text-[11px] font-bold tracking-[0.22em] text-[#E10613] uppercase">
                  03 // MY CONTRIBUTION
                </span>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#080808]">
                  {project.contribution.map((item, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="font-mono font-bold text-[#E10613]">
                        0{i + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </TornPaper>

            <div className="border border-white/15 bg-[#151515] p-7">
              <span className="font-mono text-[11px] tracking-[0.22em] text-white/60 uppercase">
                04 // TECHNOLOGIES USED
              </span>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="border border-[#E10613]/50 bg-[#080808] px-3 py-1.5 font-mono text-xs tracking-[0.15em] text-white uppercase"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Previous / Next Project Navigation */}
        <nav
          aria-label="Project pagination"
          className="mt-20 grid grid-cols-1 gap-4 border-t border-white/15 pt-10 sm:grid-cols-2"
        >
          <Link
            href={`/projects/${prevProject.slug}`}
            className="group border border-white/15 bg-[#151515] p-6 transition-colors hover:border-[#E10613]"
          >
            <span className="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-white/55 uppercase">
              <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
              PREVIOUS PROJECT
            </span>
            <p className="font-display mt-2 text-2xl text-white uppercase group-hover:text-[#E10613] sm:text-3xl">
              {prevProject.number} — {prevProject.shortTitle}
            </p>
          </Link>

          <Link
            href={`/projects/${nextProject.slug}`}
            className="group border border-white/15 bg-[#151515] p-6 text-left transition-colors hover:border-[#E10613] sm:text-right"
          >
            <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-white/55 uppercase">
              NEXT PROJECT
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </span>
            <p className="font-display mt-2 text-2xl text-white uppercase group-hover:text-[#E10613] sm:text-3xl">
              {nextProject.number} — {nextProject.shortTitle}
            </p>
          </Link>
        </nav>
      </div>
    </div>
  );
}
