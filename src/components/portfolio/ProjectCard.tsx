import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProjectData } from "@/data/portfolio";
import { ProjectMockup } from "./ProjectMockup";

interface ProjectCardProps {
  project: ProjectData;
  reversed?: boolean;
}

export function ProjectCard({ project, reversed = false }: ProjectCardProps) {
  const isCyan = project.themeAccent === "cyan";

  return (
    <article
      data-project-card
      className="group relative border-t border-white/15 py-14 sm:py-20"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        {/* Visual Frame */}
        <div
          data-project-visual
          className={`relative ${
            reversed ? "lg:order-2 lg:col-span-7" : "lg:order-1 lg:col-span-7"
          }`}
        >
          {/* Accent Shape behind frame */}
          <div
            aria-hidden="true"
            className={`torn-edge-all absolute -z-10 h-28 w-40 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 ${
              isCyan
                ? "bg-[#0088FF]/35 border border-[#00E5FF]/50"
                : "red-paper-surface"
            } ${reversed ? "-bottom-4 -left-4" : "-right-4 -bottom-4"}`}
          />

          <Link
            href={`/projects/${project.slug}`}
            className="relative block overflow-hidden"
          >
            <div className="transition-transform duration-500 ease-out group-hover:scale-[1.02]">
              <ProjectMockup slug={project.slug} compact />
            </div>

            {/* Hover Overlay + VIEW PROJECT reveal */}
            <div
              className={`pointer-events-none absolute inset-0 flex items-end justify-between p-5 transition-colors duration-300 ${
                isCyan
                  ? "bg-[#00E5FF]/0 group-hover:bg-[#00E5FF]/15"
                  : "bg-[#E10613]/0 group-hover:bg-[#E10613]/20"
              }`}
            >
              <span className="translate-y-3 bg-[#080808] px-4 py-2 font-mono text-xs font-bold tracking-[0.2em] text-white uppercase opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                VIEW PROJECT ↗
              </span>
            </div>
          </Link>
        </div>

        {/* Editorial Info Column */}
        <div
          className={`space-y-5 ${
            reversed ? "lg:order-1 lg:col-span-5" : "lg:order-2 lg:col-span-5"
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              data-project-number
              className={`font-display text-6xl leading-none sm:text-7xl ${
                isCyan ? "text-[#00E5FF]" : "text-[#E10613]"
              }`}
            >
              {project.number}
            </span>
            <span className="paper-surface torn-edge-all px-3 py-1 font-mono text-[10px] font-bold tracking-[0.22em] text-[#080808] uppercase">
              {project.statusBadge}
            </span>
          </div>

          <h2 className="font-display text-4xl leading-[0.92] tracking-tight text-white uppercase transition-transform duration-300 group-hover:-translate-y-1 sm:text-5xl">
            <Link href={`/projects/${project.slug}`}>{project.title}</Link>
          </h2>

          <div
            data-project-line
            className={`h-[2px] w-20 origin-left ${
              isCyan ? "bg-[#00E5FF]" : "bg-[#E10613]"
            }`}
          />

          <p className="text-sm leading-relaxed text-[#F1EFEA]/80 sm:text-base">
            {project.summary}
          </p>

          <div className="flex flex-wrap gap-2 pt-1">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="border border-white/20 bg-[#151515] px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] text-white/75 uppercase"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="pt-2">
            <Link
              href={`/projects/${project.slug}`}
              className={`inline-flex items-center gap-2 border border-white/30 bg-[#080808] px-5 py-3 font-mono text-xs font-bold tracking-[0.2em] text-white uppercase transition-all duration-300 ${
                isCyan
                  ? "group-hover:border-[#00E5FF] group-hover:bg-[#00E5FF] group-hover:text-[#080808]"
                  : "group-hover:border-[#E10613] group-hover:bg-[#E10613]"
              }`}
            >
              <span>VIEW PROJECT</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
