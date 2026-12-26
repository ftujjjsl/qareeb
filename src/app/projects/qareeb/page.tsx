import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROJECTS } from "@/data/portfolio";
import { ProjectDetailView } from "@/components/portfolio/ProjectDetailView";

export const metadata: Metadata = {
  title: "PROJECT 01 — QAREEB",
  description:
    "QAREEB digital platform project details, background, objective, and technologies used.",
};

export default function QareebProjectPage() {
  const project = PROJECTS.find((p) => p.slug === "qareeb");
  if (!project) notFound();
  return <ProjectDetailView project={project} />;
}
