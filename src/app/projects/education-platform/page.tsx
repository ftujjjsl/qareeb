import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROJECTS } from "@/data/portfolio";
import { ProjectDetailView } from "@/components/portfolio/ProjectDetailView";

export const metadata: Metadata = {
  title: "PROJECT 02 — EDUCATIONAL VIDEO PLATFORM",
  description:
    "Educational Video Platform concept designed to help students share presentation videos with teachers.",
};

export default function EducationPlatformPage() {
  const project = PROJECTS.find((p) => p.slug === "education-platform");
  if (!project) notFound();
  return <ProjectDetailView project={project} />;
}
